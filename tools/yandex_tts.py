#!/usr/bin/env python3
"""Yandex SpeechKit TTS для Hermes (custom command provider).

Использует IAM-токен пользователя (через yc CLI) + SpeechKit v1 REST.
Вызов: python yandex_tts.py --text-file <путь> --output <путь.mp3> [--voice jane] [--format mp3]

IAM-токен кэшируется ~11 часов в %LOCALAPPDATA%/hermes/cache/ya_iam_cache.json.
Длинный текст бьётся на предложения (лимит v1 ~5000 символов на запрос),
mp3-чанки конкатенируются побайтово.
"""
import argparse
import io
import json
import os
import re
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

YC_CANDIDATES = [
    r"C:\Users\Olga\bin\yc.exe",
    os.path.expandvars(r"%USERPROFILE%\bin\yc.exe"),
    "yc",
]
FOLDER_ID = "b1g1qbhn554aaq67brms"
CLOUD_ID = "b1g9o9f79rhfbdrfkcmn"
TTS_URL = "https://tts.api.cloud.yandex.net/speech/v1/tts:synthesize"
CACHE_DIR = os.path.join(os.environ.get("LOCALAPPDATA", os.path.expanduser("~")), "hermes", "cache")
CACHE_FILE = os.path.join(CACHE_DIR, "ya_iam_cache.json")
TOKEN_TTL = 11 * 3600  # IAM живёт 12ч, берём с запасом


def find_yc():
    for c in YC_CANDIDATES:
        try:
            r = subprocess.run([c, "version"], capture_output=True, timeout=15)
            if r.returncode == 0:
                return c
        except (OSError, subprocess.TimeoutExpired):
            continue
    raise RuntimeError("yc CLI не найден (ожидался в C:\\Users\\Olga\\bin\\yc.exe)")


def get_iam_token():
    """IAM-токен с кэшем на диске."""
    try:
        with io.open(CACHE_FILE, encoding="utf-8") as f:
            c = json.load(f)
        if c.get("expires_at", 0) > time.time() + 60 and c.get("token"):
            return c["token"]
    except (OSError, ValueError):
        pass
    yc = find_yc()
    r = subprocess.run([yc, "iam", "create-token"], capture_output=True, text=True, timeout=60)
    if r.returncode != 0 or not r.stdout.strip():
        raise RuntimeError(f"yc iam create-token не удался: {r.stderr.strip()[:200]}")
    tok = r.stdout.strip()
    try:
        os.makedirs(CACHE_DIR, exist_ok=True)
        with io.open(CACHE_FILE, "w", encoding="utf-8") as f:
            json.dump({"token": tok, "expires_at": time.time() + TOKEN_TTL}, f)
    except OSError:
        pass  # кэш не критичен
    return tok


def split_chunks(text, limit=4000):
    """Режем текст на чанки по границам предложений."""
    text = re.sub(r"\s+", " ", text).strip()
    if len(text) <= limit:
        return [text]
    parts = re.split(r"(?<=[.!?…])\s+", text)
    chunks, cur = [], ""
    for p in parts:
        if len(cur) + len(p) + 1 <= limit:
            cur = (cur + " " + p).strip()
        else:
            if cur:
                chunks.append(cur)
            if len(p) > limit:  # одно огромное предложение — режем жёстко
                for i in range(0, len(p), limit):
                    chunks.append(p[i:i + limit])
                cur = ""
            else:
                cur = p
    if cur:
        chunks.append(cur)
    return chunks


def synth_chunk(token, text, voice, fmt):
    q = urllib.parse.urlencode({"text": text, "voice": voice, "format": fmt, "folderId": FOLDER_ID})
    req = urllib.request.Request(f"{TTS_URL}?{q}", data=b"", headers={"Authorization": f"Bearer {token}"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--text-file", required=True)
    ap.add_argument("--output", required=True)
    ap.add_argument("--voice", default="jane")
    ap.add_argument("--format", default="mp3")
    a = ap.parse_args()

    with io.open(a.text_file, encoding="utf-8") as f:
        text = f.read().strip()
    if not text:
        # пустой текст — пишем тишину нулевой длины, чтобы вызывающая сторона не упала на missing file
        open(a.output, "wb").write(b"")
        return

    token = get_iam_token()
    fmt = a.format if a.format in ("mp3", "wav", "oggopus") else "mp3"
    chunks = split_chunks(text)
    audio = b""
    last_err = None
    for ch in chunks:
        for attempt in range(2):
            try:
                audio += synth_chunk(token, ch, a.voice or "jane", fmt)
                last_err = None
                break
            except urllib.error.HTTPError as e:
                body = e.read(200).decode("utf-8", "replace")
                if e.code == 401 and attempt == 0:  # токен протух — обновим и повторим
                    try:
                        os.remove(CACHE_FILE)
                    except OSError:
                        pass
                    token = get_iam_token()
                    continue
                last_err = RuntimeError(f"SpeechKit HTTP {e.code}: {body}")
                break
            except Exception as e:  # сеть и пр.
                last_err = e
                time.sleep(1)
        if last_err:
            raise last_err

    if not audio:
        raise RuntimeError("SpeechKit вернул пустое аудио")
    with open(a.output, "wb") as f:
        f.write(audio)


if __name__ == "__main__":
    try:
        main()
    except Exception as e:
        print(f"yandex_tts: {e}", file=sys.stderr)
        sys.exit(1)
