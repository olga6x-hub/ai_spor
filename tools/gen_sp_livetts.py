"""Озвучка курса ai-spor через Яндекс LiveTTS (speech-realtime-max-tts-live, ГОСТ §15).

Запускается интерпретатором Python 3.10 (в нём установлен aiohttp):
  "C:/Users/Olga/AppData/Local/Programs/Python/Python310/python.exe" -X utf8 tools/gen_sp_livetts.py courses/ai-spor
  ... --only 01-kak-rabotat-s-kursom --limit 4     # проба 4 реплик без записи timings.json
  ... --workers 4                                  # число параллельных WebSocket-сессий

Голоса (одобрены Ольгой 10.12.2026): A = vera (Вера), B = denis (Максим), role = casual, speed = 1.0.
Паузы (ГОСТ §15.6): 0,18 с внутри длинной реплики (>250 знаков), 0,35 с между репликами,
1,00 с между сценами. Края ответов модели подрезаются (30 мс до и 60 мс после речи),
чтобы не удваивать паузы. Кэш: lessons/<slug>/_tts_parts/NNN_A|B[_chunk].mp3.
"""
import argparse
import asyncio
import base64
import concurrent.futures as cf
import json
import os
import re
import subprocess
import sys
import tempfile
import wave
from pathlib import Path

import aiohttp
import async_timeout

sys.path.insert(0, r"C:/Users/Olga/hermes-tools")
import yandex_tts as yt  # noqa: E402

FFMPEG = Path(r"C:/Users/Olga/AppData/Local/hermes/tools/ffmpeg-9.0.1-win32-x64/bin/ffmpeg.exe")
FFPROBE = FFMPEG.parent / "ffprobe.exe"
VOICES = {"A": "vera", "B": "denis"}
ROLE = "casual"
SPEED = 1.0
SAMPLE_RATE = 24000
PAUSE_IN_REPLY = 0.18
PAUSE_REPLY = 0.35
PAUSE_SCENE = 1.00
LONG_REPLY = 250
RATE_MIN, RATE_MAX = 105.0, 155.0
WS_URL = f"wss://ai.api.cloud.yandex.net/v1/realtime?model=gpt%3A%2F%2F{yt.FOLDER_ID}%2Fspeech-realtime-max-tts-live%2Flatest"
INSTRUCTIONS = (
    "Ты — техническая функция озвучки текста, а не собеседник. "
    "Пользователь присылает реплику из сценария в кавычках «...». "
    "Твоя задача — произнести вслух РОВНО слова внутри кавычек, слово в слово, "
    "в спокойном размеренном темпе, и сразу закончить. "
    "Категорически запрещено отвечать на вопросы, рассуждать, добавлять слова от себя "
    "или продолжать фразу. Прочитал текст в кавычках — замолчи."
)

REPLACEMENTS = [
    (r"\bChatGPT\b", "Чат Джи Пи Ти"),
    (r"\bGPT\b", "Джи Пи Ти"),
    (r"\bИИ-чат", "ии-чат"),
    (r"\bИИ\b", "ии"),
    (r"\bтест", "тэст"),
]


def normalize_speech(text: str) -> str:
    for pat, rep in REPLACEMENTS:
        text = re.sub(pat, rep, text)
    return text


def parse_script(path: Path):
    items = []
    pending_scene = False
    for raw in path.read_text(encoding="utf-8").splitlines():
        s = raw.strip()
        if re.match(r"^@scene\s+", s):
            pending_scene = True
            continue
        m = re.match(r"^([AB]):\s*(.+)$", s)
        if m:
            items.append((m.group(1), m.group(2).strip(), pending_scene and bool(items)))
            pending_scene = False
    return items


def split_sentences(text: str, limit: int = LONG_REPLY):
    if len(text) <= limit:
        return [text]
    parts = re.split(r"(?<=[.!?…])\s+", text)
    chunks, cur = [], ""
    for p in parts:
        if not cur:
            cur = p
        elif len(cur) + 1 + len(p) <= limit:
            cur = cur + " " + p
        else:
            chunks.append(cur)
            cur = p
    if cur:
        chunks.append(cur)
    return chunks


def duration(path: Path) -> float:
    r = subprocess.run([str(FFPROBE), "-v", "error", "-show_entries", "format=duration",
                        "-of", "default=nw=1:nk=1", str(path)], capture_output=True, text=True)
    return float(r.stdout.strip())


def make_silence(path: Path, sec: float):
    if not path.exists():
        subprocess.run([str(FFMPEG), "-y", "-loglevel", "error", "-f", "lavfi",
                        "-i", f"anullsrc=r={SAMPLE_RATE}:cl=mono", "-t", str(sec),
                        "-c:a", "libmp3lame", "-q:a", "4", str(path)], check=True)


def pcm_to_mp3(pcm: bytes, out_mp3: Path):
    """Подрезает края тишины (RMS > 120 за 20 мс; 30 мс до и 60 мс после) и пишет mp3."""
    n = (len(pcm) // 2) * 2
    samples = list(int.from_bytes(pcm[i:i + 2], "little", signed=True) for i in range(0, n, 2))
    win = int(0.020 * SAMPLE_RATE)
    first, last = None, None
    for i in range(0, len(samples) - win, win):
        seg = samples[i:i + win]
        rms = (sum(s * s for s in seg) / win) ** 0.5
        if rms > 120:
            if first is None:
                first = i
            last = i + win
    if first is not None:
        start = max(0, first - int(0.030 * SAMPLE_RATE))
        end = min(len(samples), last + int(0.060 * SAMPLE_RATE))
        pcm = pcm[start * 2:end * 2]
    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as f:
        wav_path = Path(f.name)
    try:
        with wave.open(str(wav_path), "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(SAMPLE_RATE)
            w.writeframes(pcm)
        subprocess.run([str(FFMPEG), "-y", "-loglevel", "error", "-i", str(wav_path),
                        "-c:a", "libmp3lame", "-q:a", "4", str(out_mp3)], check=True)
    finally:
        wav_path.unlink(missing_ok=True)


def concat(parts, out_mp3: Path):
    with tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False, encoding="utf-8") as f:
        for p in parts:
            f.write(f"file '{Path(p).resolve().as_posix()}'\n")
        lst = Path(f.name)
    try:
        subprocess.run([str(FFMPEG), "-y", "-loglevel", "error", "-f", "concat", "-safe", "0",
                        "-i", str(lst), "-c:a", "libmp3lame", "-q:a", "4",
                        str(out_mp3.resolve())], check=True)
    finally:
        lst.unlink(missing_ok=True)


def invalidate_changed(tmp: Path, entries):
    tl = tmp.parent / "timings.json"
    if not tl.exists():
        return 0
    try:
        old = {e.get("i"): e.get("src", e.get("text", ""))
               for e in json.loads(tl.read_text(encoding="utf-8"))}
    except ValueError:
        return 0
    removed = 0
    for e in entries:
        if old.get(e["i"]) != e["src"]:
            for p in tmp.glob(f"{e['i']:03d}_*.mp3"):
                p.unlink()
                removed += 1
    return removed


class RealtimeTTS:
    def __init__(self):
        self.token = yt.get_iam_token()

    async def synth(self, ws, text: str, voice: str) -> bytes:
        pcm = bytearray()
        await ws.send_json({"type": "conversation.item.create", "item": {
            "type": "message", "role": "user",
            "content": [{"type": "input_text", "text": f"Озвучь реплику: «{text}»"}],
        }})
        await ws.send_json({"type": "response.create", "response": {
            "modalities": ["audio"],
            "instructions": "Произнеси только текст внутри кавычек, слово в слово.",
        }})
        async with async_timeout.timeout(90):
            async for msg in ws:
                if msg.type != aiohttp.WSMsgType.TEXT:
                    raise RuntimeError(f"WS закрыт: {msg.type}")
                d = json.loads(msg.data)
                t = d.get("type")
                if t == "response.output_audio.delta":
                    pcm.extend(base64.b64decode(d["delta"]))
                elif t == "response.done":
                    r = d.get("response", {})
                    if r.get("status") != "completed":
                        raise RuntimeError(f"response status={r.get('status')}: {r.get('status_details')}")
                    break
        if len(pcm) < 4800:
            raise RuntimeError(f"слишком короткий ответ ({len(pcm)} байт)")
        return bytes(pcm)

    async def session(self, voice: str):
        s = aiohttp.ClientSession()
        ws = await s.ws_connect(WS_URL, headers={
            "Authorization": "Bearer " + self.token,
            "OpenAI-Project": yt.CLOUD_ID,
        })
        await ws.receive()  # session.created
        await ws.send_json({"type": "session.update", "session": {
            "output_modalities": ["audio"],
            "instructions": INSTRUCTIONS,
            "audio": {"output": {"voice": voice, "role": ROLE, "speed": SPEED,
                                  "format": {"type": "audio/pcm", "rate": SAMPLE_RATE}}},
        }})
        async with async_timeout.timeout(15):
            while True:
                d = json.loads((await ws.receive()).data)
                out = d.get("session", {}).get("audio", {}).get("output", {})
                if d.get("type") == "session.updated" and out.get("voice") == voice:
                    break
        return s, ws

    async def synth_chunk(self, who: str, text: str, out: Path, state: dict):
        voice = VOICES[who]
        n_words = len(text.split())
        # Нормальный темп русской речи ~0,35–0,45 с/слово + паузы; выше 0,55 с/слово — вероятная импровизация модели
        max_ok = max(3.2, n_words * 0.55 + 1.8)
        for attempt in range(5):
            try:
                ws = state.get("ws")
                if ws is None or state.get("voice") != voice or ws.closed:
                    if state.get("session") is not None:
                        await state["session"].close()
                    state["session"], state["ws"] = await self.session(voice)
                    state["voice"] = voice
                pcm = await self.synth(state["ws"], text, voice)
                dur = len(pcm) / 48000.0
                if dur > max_ok:
                    print(f"    {voice}: импровизация {dur:.1f} с на {n_words} слов — пересинтез", flush=True)
                    out.unlink(missing_ok=True)
                    # Новая сессия сбрасывает контекст диалога, чтобы модель не уходила в беседу
                    await state["session"].close()
                    state["session"], state["ws"] = await self.session(voice)
                    await asyncio.sleep(1.5)
                    continue
                pcm_to_mp3(pcm, out)
                return True
            except Exception as e:  # noqa: BLE001
                print(f"    ошибка ({voice}, попытка {attempt + 1}): {e}", flush=True)
                out.unlink(missing_ok=True)
                if state.get("session") is not None:
                    await state["session"].close()
                state["session"] = state["ws"] = state["voice"] = None
                self.token = yt.get_iam_token()
                await asyncio.sleep(2 * (attempt + 1))
        return False

    async def close(self, state: dict):
        if state.get("session") is not None:
            await state["session"].close()


def build_plan(lesson_dir: Path, limit: int = 0):
    items = parse_script(lesson_dir / "script.txt")
    if limit:
        items = items[:limit]
    entries, plan = [], []
    for i, (who, text, scene_start) in enumerate(items):
        chunks = split_sentences(normalize_speech(text))
        entries.append({"i": i, "who": who, "src": text, "text": text.replace("+", ""),
                        "scene_start": scene_start})
        for ci, ch in enumerate(chunks):
            part = lesson_dir / "_tts_parts" / (f"{i:03d}_{who}.mp3" if len(chunks) == 1 else f"{i:03d}_{who}_{ci}.mp3")
            plan.append((i, ci, who, ch, part))
    return entries, plan


async def synth_lesson_async(lesson_dir: Path, entries, plan, tts: RealtimeTTS):
    tmp = lesson_dir / "_tts_parts"
    tmp.mkdir(exist_ok=True)
    changed = invalidate_changed(tmp, entries)
    if changed:
        print(f"  {lesson_dir.name}: обновлено {changed} файлов кэша", flush=True)
    sils = {}
    for key, sec in [("in", PAUSE_IN_REPLY), ("rep", PAUSE_REPLY), ("sc", PAUSE_SCENE)]:
        p = tmp / f"sil_{sec:.2f}.mp3"
        make_silence(p, sec)
        sils[key] = p

    todo = [task for task in plan if not (task[4].exists() and task[4].stat().st_size > 500)]
    state = {}
    if todo:
        print(f"{lesson_dir.name}: синтезирую {len(todo)} из {len(plan)} чанков...", flush=True)
        try:
            for k, (i, ci, who, ch, part) in enumerate(todo, 1):
                if not await tts.synth_chunk(who, ch, part, state):
                    raise RuntimeError(f"не озвучивается {lesson_dir.name} {i:03d}_{who}_{ci}")
                if k % 15 == 0 or k == len(todo):
                    print(f"  {lesson_dir.name}: {k}/{len(todo)}", flush=True)
        finally:
            await tts.close(state)

    durs = {(i, ci): duration(part) for i, ci, _, _, part in plan}
    concat_parts, t, timings, rate_warns = [], 0.0, [], []
    for idx, e in enumerate(entries):
        i, who, text, scene_start = e["i"], e["who"], e["src"], e["scene_start"]
        chunks = [c for c in plan if c[0] == i]
        if idx > 0:
            t += PAUSE_SCENE if scene_start else PAUSE_REPLY
            concat_parts.append(sils["sc" if scene_start else "rep"])
        reply_start = t
        for k, (_, ci, _, _, part) in enumerate(chunks):
            if k > 0:
                t += PAUSE_IN_REPLY
                concat_parts.append(sils["in"])
            concat_parts.append(part)
            t += durs[(i, ci)]
        reply_end = t
        words = len(text.split())
        rate = words / max(reply_end - reply_start, 0.01) * 60.0
        if not (RATE_MIN <= rate <= RATE_MAX):
            rate_warns.append(f"    {i:03d} {who}: {rate:.0f} слов/мин ({words} слов за {reply_end-reply_start:.1f} с)")
        timings.append({"i": i, "who": who, "src": text, "text": text.replace("+", ""),
                        "start": round(reply_start, 3), "end": round(reply_end, 3)})

    limit = len(entries) < len(parse_script(lesson_dir / "script.txt"))
    out = (tmp / "sample.mp3") if limit else (lesson_dir / f"{lesson_dir.name}.mp3")
    if not limit:
        (lesson_dir / "timings.json").write_text(
            json.dumps(timings, ensure_ascii=False, indent=1), encoding="utf-8")
    concat(concat_parts, out)
    total_words = sum(len(x["text"].split()) for x in timings)
    print(f"{lesson_dir.name}: {len(entries)} реплик, {total_words} слов -> {out.name}, {int(t)//60}:{int(t)%60:02d}", flush=True)
    if rate_warns:
        print(f"  темп вне {RATE_MIN:.0f}–{RATE_MAX:.0f} слов/мин ({len(rate_warns)} реплик):", flush=True)
        for w in rate_warns[:12]:
            print(w, flush=True)
    return {"lesson": lesson_dir.name, "sec": round(t, 2), "words": total_words, "replies": len(entries)}


def run_lesson(lesson_dir: Path, limit: int = 0):
    entries, plan = build_plan(lesson_dir, limit)
    tts = RealtimeTTS()
    return asyncio.run(synth_lesson_async(lesson_dir, entries, plan, tts))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("target")
    ap.add_argument("--limit", type=int, default=0)
    ap.add_argument("--workers", type=int, default=4)
    args = ap.parse_args()
    p = Path(args.target)
    lessons = [p] if (p / "script.txt").exists() else sorted(d for d in (p / "lessons").iterdir() if (d / "script.txt").exists())
    with cf.ThreadPoolExecutor(max_workers=args.workers) as ex:
        results = list(ex.map(lambda d: run_lesson(d, limit=args.limit), lessons))
    if results and not args.limit:
        tot = sum(r["sec"] for r in results)
        print(f"\nИТОГО: {len(results)} уроков, {int(tot)//60} мин {int(tot)%60} с чистого звука")
        for r in results:
            print(f"  {r['lesson']}: {int(r['sec'])//60}:{int(r['sec'])%60:02d}")


if __name__ == "__main__":
    main()
