#!/usr/bin/env python3
"""Сборка SCORM 1.2 пакетов курса «ai-spor» (17 уроков + 2 бонусные библиотеки).

Отличия от ai-excel:
- имя пакета = `NN-slug.zip` (по `package` из `course.json`);
- статус `completed` и `passed` выставляется при 60 % прослушанного звука (ГОСТ §6.1 п. 5, Q9);
- позиция прослушивания сохраняется в `cmi.core.lesson_location` и восстанавливается при повторном входе;
- для бонусных библиотек (без аудио) — `window.spScormDone()` по кнопке или 60 % прокрутки.

Запуск: python tools/build_sp_scorm_packages.py
"""
import html, json, re, shutil, sys, zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
COURSE = ROOT / "courses" / "ai-spor"
FONT_DIR = ROOT / "tools" / "stick-scene" / "fonts"
FONT_RANGES = {
    "latin": "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",
    "cyr": "U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116",
}
_FONT_CACHE = None

def local_font_style():
    global _FONT_CACHE
    if _FONT_CACHE is not None:
        return _FONT_CACHE
    import base64
    parts = ['<style id="stick-balsamiq-local">']
    for sub, rng in FONT_RANGES.items():
        for w in (400, 700):
            fp = FONT_DIR / f"balsamiq-{sub}-{w}.woff2"
            if not fp.exists():
                continue
            b64 = base64.b64encode(fp.read_bytes()).decode("ascii")
            parts.append(
                f"@font-face{{font-family:'Balsamiq Sans';font-style:normal;font-weight:{w};"
                f"font-display:swap;src:url('data:font/woff2;base64,{b64}') format('woff2');"
                f"unicode-range:{rng};}}"
            )
    parts.append("</style>")
    _FONT_CACHE = "\n".join(parts) if len(parts) > 2 else ""
    return _FONT_CACHE

SCORM_JS = r"""/* SCORM 1.2: инициализация, completed/passed на 60% звука, сохранение места. */
(function () {
  var api = null, initialized = false, finished = false, completed = false;
  function scan(win) {
    var depth = 0;
    while (win && depth < 10) {
      try { if (win.API) return win.API; } catch (e) { return null; }
      if (win.parent && win.parent !== win) { win = win.parent; depth += 1; }
      else break;
    }
    return null;
  }
  function findAPI() {
    var a = scan(window);
    if (!a && window.opener) a = scan(window.opener);
    return a;
  }
  function call(fn) {
    if (!api || typeof api[fn] !== 'function') return null;
    try { return api[fn].apply(api, Array.prototype.slice.call(arguments, 1)); }
    catch (e) { return null; }
  }
  function hhmmss(sec) {
    sec = Math.max(0, Math.round(sec || 0));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    function p(x) { return (x < 10 ? '0' : '') + x; }
    return p(h) + ':' + p(m) + ':' + p(s);
  }
  function init() {
    api = findAPI();
    if (!api) return false;
    var ok = call('LMSInitialize', '');
    if (ok === 'true' || ok === true) {
      initialized = true;
      var st = call('LMSGetValue', 'cmi.core.lesson_status');
      if (!st || st === 'not attempted' || st === '') {
        call('LMSSetValue', 'cmi.core.lesson_status', 'incomplete');
      }
      var loc = parseFloat(call('LMSGetValue', 'cmi.core.lesson_location'));
      var a = document.getElementById('vo');
      if (a && loc > 0 && isFinite(loc)) {
        a.addEventListener('loadedmetadata', function () {
          if (loc < a.duration - 2) a.currentTime = loc;
        });
      }
      call('LMSCommit', '');
      return true;
    }
    return false;
  }
  window.spScormDone = function () {
    if (!initialized || completed) return;
    completed = true;
    var a = document.getElementById('vo');
    if (a && a.currentTime) call('LMSSetValue', 'cmi.core.session_time', hhmmss(a.currentTime));
    call('LMSSetValue', 'cmi.core.lesson_status', 'completed');
    call('LMSSetValue', 'cmi.core.lesson_status', 'passed');
    call('LMSCommit', '');
  };
  function wire() {
    init();
    var a = document.getElementById('vo');
    var lastSave = 0;
    if (a) {
      a.addEventListener('timeupdate', function () {
        if (a.duration && a.currentTime / a.duration >= 0.60) window.spScormDone();
        if (a.currentTime - lastSave > 5) {
          lastSave = a.currentTime;
          if (initialized) {
            call('LMSSetValue', 'cmi.core.lesson_location', String(Math.round(a.currentTime)));
            call('LMSCommit', '');
          }
        }
      });
      a.addEventListener('ended', window.spScormDone);
    } else {
      var sent = false;
      window.addEventListener('scroll', function () {
        if (sent) return;
        var max = document.documentElement.scrollHeight - window.innerHeight;
        if (max > 0 && window.scrollY / max >= 0.60) {
          sent = true; window.spScormDone();
        }
      });
    }
    function finish() {
      if (!initialized || finished) return;
      finished = true;
      call('LMSCommit', '');
      call('LMSFinish', '');
    }
    window.addEventListener('beforeunload', finish);
    window.addEventListener('pagehide', finish);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wire);
  } else { wire(); }
})();
"""

MANIFEST = """<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="{mid}" version="1.2"
          xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
          xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"
          xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
          xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd http://www.imsglobal.org/xsd/imsmd_rootv1p2p1 imsmd_rootv1p2p1.xsd http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
  <metadata>
    <schema>ADL SCORM</schema>
    <schemaversion>1.2</schemaversion>
  </metadata>
  <organizations default="AI-SPOR-ORG">
    <organization identifier="AI-SPOR-ORG">
      <title>{course_title}</title>
      <item identifier="ITEM-{num:02d}" identifierref="RES-{num:02d}" isvisible="true">
        <title>{title}</title>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="RES-{num:02d}" type="webcontent" adlcp:scormtype="sco" href="index.html">
{files}    </resource>
  </resources>
</manifest>
"""

def local_refs(html_text):
    refs = set()
    for m in re.finditer(r"\b(?:src|href)\s*=\s*[\"']([^\"']+)[\"']", html_text, re.IGNORECASE):
        u = m.group(1).strip()
        if (not u or u.startswith(("data:", "http://", "https://", "//", "#", "mailto:")) or u.startswith("{{")):
            continue
        u = u.split("#")[0].split("?")[0]
        if u: refs.add(u)
    return refs

def pack(num, title, html_path, pkg_name, out_dir, course_title):
    pkg = out_dir / "_build" / pkg_name.replace(".zip", "")
    if pkg.exists(): shutil.rmtree(pkg)
    pkg.mkdir(parents=True)
    text = html_path.read_text(encoding="utf-8")
    fstyle = local_font_style()
    if 'id="stick-balsamiq-local"' not in text and fstyle:
        hidx = text.lower().rfind("</head>")
        text = text[:hidx] + fstyle + text[hidx:] if hidx != -1 else fstyle + text
    refs = sorted(local_refs(text))
    files = ["index.html", "scorm12.js"]
    tag = '<script src="scorm12.js"></script>\n</body>'
    idx = text.rfind("</body>")
    html_out = text[:idx] + tag + text[idx + len("</body>"):] if idx != -1 else text + tag
    (pkg / "index.html").write_text(html_out, encoding="utf-8")
    (pkg / "scorm12.js").write_text(SCORM_JS, encoding="utf-8")
    for ref in refs:
        src = html_path.parent / ref
        if not src.exists():
            print(f"  ⚠️ {pkg_name}: локальная ссылка не найдена: {ref}")
            continue
        dst = pkg / ref
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, dst)
        files.append(ref)
    (pkg / "imsmanifest.xml").write_text(MANIFEST.format(
        mid=f"AI-SPOR-{num:02d}", num=num, course_title=html.escape(course_title),
        title=html.escape(title),
        files="".join('      <file href="%s"/>\n' % html.escape(f) for f in files),
    ), encoding="utf-8")
    zpath = out_dir / pkg_name
    with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED) as zf:
        for p in sorted(pkg.rglob("*")):
            if p.is_file(): zf.write(p, p.relative_to(pkg).as_posix())
    shutil.rmtree(pkg.parent)
    return zpath.stat().st_size

def main():
    cj = json.loads((COURSE / "course.json").read_text(encoding="utf-8"))
    out_dir = COURSE / "scorm"
    out_dir.mkdir(parents=True, exist_ok=True)
    total = 0
    for s in cj["sections"]:
        for it in s["items"]:
            if it["type"] != "scorm": continue
            num = int(it["number"])
            pkg_name = Path(it["package"]).name
            if num <= 17:
                slug = Path(it["package"]).stem.split("-", 1)[1]
                html_path = COURSE / "lessons" / f"{num:02d}-{slug}" / "preview.html"
            else:
                slug = Path(it["package"]).stem.split("-", 1)[1]
                html_path = COURSE / "bonus" / f"{num:02d}-{slug}.html"
            if not html_path.exists():
                sys.exit(f"Нет исходника: {html_path}")
            sz = pack(num, it["title"], html_path, pkg_name, out_dir, cj["short_title"])
            total += sz
            print(f"  {pkg_name}: {sz/1024:.0f} КБ")
    print(f"Собрано {len(list(out_dir.glob('*.zip')))} пакетов, итого {total/1e6:.2f} МБ")

if __name__ == "__main__":
    main()
