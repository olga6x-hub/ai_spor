// Урок 16 «Спор с шумными соседями»: шестнадцать сцен.
// Ведущие: Вера (эксперт, ink) и Максим (вопрошатель, ink). Герой — Павел (ink).
// ИИ — оранжевый робот (только в сцене про промпт). Все герои вымышленные.
// Load after stick.js: <stick-scene scene="as16-intro" play="view"></stick-scene>
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, fig, inkFill, rr, ln, text, seg, breathe, pulse, bubble, tickBadge, sparks } = R;

  const ORG = '#d97757', ORG_FAR = '#e8b7a3';      // робот-ИИ (единственный цветной персонаж)
  const INK = C.ink, INK_FAR = C.far;              // Вера, Максим, Павел — чернильные
  const AMBER = C.amber || '#b45309';

  // бейдж с именем ведущего (единый стандарт курса)
  function nameBadge(g, x, name, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x - 17, -11, 34, 11, 3); inkFill(g, C.paper, 1.2);
    text(g, name, x, -2.8, 6, C.ink);
    g.restore();
  }

  // плашка-подпись
  function tag(g, cx, cy, w, s, k, size) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, cx - w / 2, cy - 9, w, 18, 4); inkFill(g, C.paper, 1.4);
    text(g, s, cx, cy + (size || 7) * 0.35, size || 7, C.ink);
    g.restore();
  }

  // окно-браузер
  function browserWin(g, x, y, w, h, title, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 5); inkFill(g, C.paper, 1.5);
    g.fillStyle = '#efe7df';
    g.fillRect(x + 1.5, y + 1.5, w - 3, 12);
    g.strokeStyle = C.ink; g.lineWidth = 1.1;
    g.strokeRect(x + 1.5, y + 1.5, w - 3, 12);
    for (let i = 0; i < 3; i++) {
      g.beginPath(); g.arc(x + 8 + i * 7, y + 7.5, 2, 0, Math.PI * 2);
      g.fillStyle = i === 0 ? ORG : '#c9c9c9'; g.fill();
    }
    text(g, title, x + w / 2 + 8, y + 10.5, 6.5, C.soft);
    g.restore();
  }

  // дрель (перфоратор) — вид сбоку; drillK амплитуда вибрации
  function drill(g, x, y, k, vib) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    const dx = vib > 0 ? Math.sin(vib * 40) * 2 : 0;
    // корпус
    rr(g, x + dx, y + 6, 34, 22, 5); inkFill(g, C.paper, 1.5);
    // патрон и сверло
    rr(g, x + 34 + dx, y + 10, 10, 14, 2); inkFill(g, '#c9c9c9', 1.2);
    ln(g, x + 44 + dx, y + 17, x + 66 + dx, y + 17, 2.4, C.ink);
    // ручка
    ln(g, x + 10 + dx, y + 28, x + 12 + dx, y + 40, 2, C.ink);
    g.restore();
  }

  // стена (кирпичи)
  function wall(g, x, y, w, h, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 2); inkFill(g, '#efe7df', 1.2);
    g.strokeStyle = C.soft; g.lineWidth = 1;
    for (let row = 0; row < 3; row++) {
      const yy = y + 10 + row * 22;
      ln(g, x, yy, x + w, yy, 1);
      const off = row % 2 ? 12 : 0;
      for (let cx = x + off; cx < x + w; cx += 24) { ln(g, cx, yy, cx, yy + 22, 1); }
    }
    g.restore();
  }

  // ноты (музыка)
  function note(g, x, y, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    g.beginPath(); g.arc(x, y, 3.5, 0, Math.PI * 2); g.fillStyle = C.ink; g.fill();
    ln(g, x + 3, y, x + 3, y - 16, 1.6, C.ink);
    g.beginPath(); g.moveTo(x + 3, y - 16); g.lineTo(x + 10, y - 13); g.lineTo(x + 10, y - 29); g.stroke();
    g.strokeStyle = C.ink; g.lineWidth = 1.2; g.stroke();
    g.restore();
  }

  // часы со стрелками (без цифр)
  function clock(g, x, y, k, hh) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    g.beginPath(); g.arc(x, y, 24, 0, Math.PI * 2); inkFill(g, C.paper, 1.6);
    // часовые отметки
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      ln(g, x + Math.cos(a) * 19, y + Math.sin(a) * 19, x + Math.cos(a) * 22, y + Math.sin(a) * 22, 1.2);
    }
    const ang = -Math.PI / 2 + (hh * 0.5 * Math.PI / 180) * 0 + (hh || 23) * Math.PI / 12;
    ln(g, x, y, x + Math.cos(ang) * 11, y + Math.sin(ang) * 11, 1.6);
    ln(g, x, y, x + Math.cos(ang + Math.PI) * 7, y + Math.sin(ang + Math.PI) * 7, 1.2);
    g.restore();
  }

  // записка-стикер
  function sticky(g, x, y, k, lines) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    g.translate(x, y); g.rotate(-0.1);
    rr(g, -22, -20, 44, 40, 3); inkFill(g, C.butter, 1.4);
    for (let i = 0; i < lines; i++) ln(g, -16, -10 + i * 9, 8 + (i % 2) * 6, -10 + i * 9, 1.1);
    g.restore();
  }

  // дневник нарушений
  function diary(g, x, y, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, 48, 58, 3); inkFill(g, C.paper, 1.5);
    ln(g, x + 24, y, x + 24, y + 58, 1.1);
    for (let i = 0; i < 4; i++) ln(g, x + 8, y + 14 + i * 12, x + 20, y + 14 + i * 12, 1.1);
    for (let i = 0; i < 4; i++) ln(g, x + 30, y + 14 + i * 12, x + 42, y + 14 + i * 12, 1.1);
    g.restore();
  }

  // смартфон
  function phone(g, x, y, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, 34, 58, 6); inkFill(g, C.paper, 1.5);
    rr(g, x + 3, y + 7, 28, 44, 3); inkFill(g, '#f4f4f4', 1.1);
    g.restore();
  }

  // позы
  function veraPose() { return breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), 0); }
  function maxPose() { return breathe(P({ hF: [10, -58], hB: [-4, -50], head: [-3, -114] }), 0); }
  function pavelPose() { return breathe(P({ hF: [10, -58], hB: [-4, -50], head: [2, -114] }), 0); }

  // ---------- сцены ----------

  SC['as16-intro'] = {
    dur: 7,
    width: 380,
    label: 'Вера и Максим представляют Павла; тема — шумные соседи, дрель за стеной.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116, MX = 116;
      let vera = breathe(veraPose(), t);
      let max = breathe(maxPose(), t);
      let sayK = 0;
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        const fade = 1 - seg(T, this.dur - 0.45, this.dur);
        sayK = E.back(seg(T, 2.2, 2.5)) * (1 - seg(T, 4.8, 5.1)) * fade;
        const talk = seg(T, 0.3, 0.6) * (1 - seg(T, 1.8, 2.1));
        const m = Math.abs(Math.sin(T * 10)) * 1.4 * talk;
        vera = Object.assign({}, vera, { head: [vera.head[0] + m * 0.4, vera.head[1] - m] });
      }
      wall(g, -40, -116, 40, 78, T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * (1 - seg(T, this.dur - 0.45, this.dur)));
      drill(g, -34, -96, T < 0 ? 0.9 : E.back(seg(T, 0.8, 1.2)) * (1 - seg(T, this.dur - 0.45, this.dur)),
        T < 0 ? 0 : seg(T, 1.2, 4.0) * (1 - seg(T, 4.4, 4.8)));
      text(g, 'шумные соседи', 0, -122, 9, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      fig(g, max, MX, 0, { sx: -1, ink: INK, far: INK_FAR });
      bubble(g, -30, -114, 'дрель ровно перед сном', sayK, { tail: -30, size: 8 });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : 1 - seg(T, this.dur - 0.45, this.dur));
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : 1 - seg(T, this.dur - 0.45, this.dur));
    },
  };

  SC['as16-istoriya'] = {
    dur: 8,
    width: 380,
    label: 'История Павла: три недели ремонта и ночных вечеринок; разговор кончился хлопком двери.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const PX = -116;
      let pavel = breathe(pavelPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      wall(g, -60, -120, 34, 84, T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade);
      const dK = T < 0 ? 0.9 : E.back(seg(T, 0.7, 1.1)) * fade;
      drill(g, -34, -100, dK, T < 0 ? 0 : seg(T, 1.2, 3.2) * (1 - seg(T, 3.6, 4.0)));
      // ноты вечеринки
      const nK = T < 0 ? 0.9 : E.back(seg(T, 3.6, 4.0)) * fade;
      note(g, 20, -90, nK);
      note(g, 40, -106, nK);
      note(g, 28, -118, nK);
      let sayK = 0;
      if (T >= 0) {
        sayK = E.back(seg(T, 4.4, 4.7)) * (1 - seg(T, 6.2, 6.5)) * fade;
        pavel = mix(pavel, P({ hF: [22, -96], head: [5, -113] }, pavel),
          E.soft(seg(T, 4.0, 4.4)) * (1 - E.soft(seg(T, 6.0, 6.4))));
      }
      text(g, 'ремонт и вечеринки по ночам', 40, -40, 7, C.muted);
      fig(g, pavel, PX, 0, { sx: 1, ink: INK, far: INK_FAR });
      bubble(g, -10, -114, 'хлопок двери — и всё', sayK, { tail: -26, size: 8 });
      nameBadge(g, PX, 'Павел', T < 0 ? 0.9 : fade);
    },
  };

  SC['as16-oshibka'] = {
    dur: 7.5,
    width: 380,
    label: 'Ошибка: гневный пост в домовой чат — эмоции вместо документов.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const PX = -116;
      let pavel = breathe(pavelPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      phone(g, -16, -112, T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade);
      // гневный пузырь-пост в чате
      const postK = T < 0 ? 0.9 : E.back(seg(T, 1.0, 1.4)) * fade;
      if (postK > 0) {
        g.save(); g.globalAlpha = Math.min(1, postK);
        rr(g, -34, -66, 70, 18, 4); inkFill(g, '#f4f4f4', 1.2);
        text(g, 'это безобразие!', 1, -53, 7, C.ink);
        g.restore();
      }
      // перечёркивание поста
      const crossK = T < 0 ? 0 : seg(T, 2.4, 2.9) * fade;
      if (crossK > 0) {
        g.save(); g.globalAlpha = Math.min(1, crossK);
        ln(g, -38, -66, 40, -50, 2.4, '#b91c1c');
        ln(g, 40, -66, -38, -50, 2.4, '#b91c1c');
        g.restore();
      }
      if (T >= 0) {
        pavel = mix(pavel, P({ hF: [24, -96], head: [5, -113] }, pavel),
          E.soft(seg(T, 1.2, 1.6)) * (1 - E.soft(seg(T, 3.8, 4.2))));
      }
      text(g, 'пост в чате — не доказательство', 0, -40, 7, C.muted);
      fig(g, pavel, PX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, PX, 'Павел', T < 0 ? 0.9 : fade);
      sparks(g, 1, -56, seg(T, 2.4, 3.0), 10, 5);
    },
  };

  SC['as16-zakon'] = {
    dur: 7.5,
    width: 380,
    label: 'Региональный закон о тишине: ночные часы в каждом регионе свои.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      clock(g, -60, -88, T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade, 23);
      const moonK = T < 0 ? 0.9 : E.back(seg(T, 1.0, 1.4)) * fade;
      if (moonK > 0) {
        g.save(); g.globalAlpha = Math.min(1, moonK);
        g.beginPath(); g.arc(-60, -116, 12, 0, Math.PI * 2); g.fillStyle = C.butter; g.fill();
        g.beginPath(); g.arc(-66, -120, 10, 0, Math.PI * 2); g.fillStyle = C.paper; g.fill();
        g.restore();
      }
      const tK = T < 0 ? 0.9 : E.back(seg(T, 1.8, 2.2)) * fade;
      tag(g, 50, -110, 110, 'часы тишины — свои', tK, 7);
      const t2K = T < 0 ? 0.9 : E.back(seg(T, 2.6, 3.0)) * fade;
      tag(g, 50, -84, 110, 'узнай свой регион', t2K, 7);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.6, 2.0)) * (1 - E.soft(seg(T, 4.2, 4.6))));
      }
      text(g, 'единого закона о тишине нет', 0, -40, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as16-sovety'] = {
    dur: 7.5,
    width: 380,
    label: 'Мирные способы: спокойный разговор и записка под дверь.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const PX = -116;
      let pavel = breathe(pavelPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      // дверь + записка под ней
      const dK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      if (dK > 0) {
        g.save(); g.globalAlpha = Math.min(1, dK);
        rr(g, 4, -118, 44, 76, 3); inkFill(g, C.paper, 1.5);
        rr(g, 10, -110, 32, 34, 2); inkFill(g, '#f4f4f4', 1);
        ln(g, 2, -42, 50, -42, 1.6);
        g.restore();
      }
      const sK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      sticky(g, -6, -60, sK, 3);
      if (T >= 0) {
        pavel = mix(pavel, P({ hF: [24, -96], head: [5, -113] }, pavel),
          E.soft(seg(T, 1.8, 2.2)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      text(g, 'записка вежливая, по делу', 0, -40, 7, C.muted);
      fig(g, pavel, PX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, PX, 'Павел', T < 0 ? 0.9 : fade);
    },
  };

  SC['as16-algoritm'] = {
    dur: 8,
    width: 380,
    label: 'Четыре шага: узнать часы, зафиксировать, вызвать полицию, написать жалобу.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -120;
      let vera = breathe(veraPose(), t);
      const steps = ['часы', 'фиксация', 'полиция', 'жалоба'];
      const xs = [-84, -28, 28, 84];
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      for (let i = 0; i < 4; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.4 + i * 0.55, 0.75 + i * 0.55)) * fade;
        if (k <= 0) { continue; }
        g.save(); g.globalAlpha = Math.min(1, k);
        rr(g, xs[i] - 24, -86, 48, 24, 5); inkFill(g, C.paper, 1.4);
        text(g, steps[i], xs[i], -70, 7, C.ink);
        g.restore();
      }
      if (T >= 0) {
        const at = [0.4, 1.15, 1.9, 2.65];
        let lift = 0;
        for (let i = 0; i < 4; i++) {
          const p = (T - at[i]) / 0.6;
          if (p > 0 && p < 1) { lift = Math.max(lift, Math.sin(Math.PI * p)); }
        }
        vera = mix(vera, P({ hF: [24, -110], head: [6, -115] }, vera), lift * 0.85);
      }
      const doneK = T < 0 ? 0 : seg(T, 5.4, 5.8) * fade;
      tickBadge(g, 84, -100, doneK, 9);
      text(g, 'от простого к сложному', 0, -38, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 84, -106, seg(T, 5.4, 6.0), 12, 5);
    },
  };

  SC['as16-fiksaciya'] = {
    dur: 7.5,
    width: 380,
    label: 'Дневник нарушений и акт о шуме: дата, время, свидетели.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      diary(g, -84, -116, T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade);
      // акт
      const actK = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      if (actK > 0) {
        g.save(); g.globalAlpha = Math.min(1, actK);
        rr(g, 8, -112, 52, 40, 3); inkFill(g, C.paper, 1.4);
        text(g, 'акт', 34, -100, 7, C.ink);
        for (let i = 0; i < 3; i++) ln(g, 14, -90 + i * 8, 54, -90 + i * 8, 1.1);
        g.restore();
      }
      const doneK = T < 0 ? 0.9 : seg(T, 3.0, 3.4) * fade;
      tickBadge(g, 60, -84, doneK, 8);
      text(g, 'дата, время, свидетели', -84, -40, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as16-kogda-vyzyvat'] = {
    dur: 7.5,
    width: 380,
    label: 'Два сценария: шум сейчас — звонить, шум был — писать заявление.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const PX = -116;
      let pavel = breathe(pavelPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      phone(g, -40, -112, T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade);
      // две плашки-сценария
      const s1K = T < 0 ? 0.9 : E.back(seg(T, 1.2, 1.6)) * fade;
      tag(g, 54, -108, 96, 'шум сейчас — звони', s1K, 7);
      const s2K = T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade;
      tag(g, 54, -80, 104, 'шум был — заявление', s2K, 7);
      if (T >= 0) {
        pavel = mix(pavel, P({ hF: [14, -88], head: [4, -113] }, pavel),
          E.soft(seg(T, 1.4, 1.8)) * (1 - E.soft(seg(T, 3.6, 4.0))));
      }
      text(g, 'по горячему следу — наряд', 0, -40, 7, C.muted);
      fig(g, pavel, PX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, PX, 'Павел', T < 0 ? 0.9 : fade);
    },
  };

  SC['as16-uchastkovyy'] = {
    dur: 7.5,
    width: 380,
    label: 'Участковый составляет протокол: документ превращает жалобу в факт.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const PX = -108, UX = 96;
      let pavel = breathe(pavelPose(), t);
      let uch = breathe(P({ hF: [20, -88], hB: [-4, -50], head: [-3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      // протокол в руке участкового
      const pK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      if (pK > 0) {
        g.save(); g.globalAlpha = Math.min(1, pK);
        rr(g, -8, -100, 40, 30, 3); inkFill(g, C.paper, 1.4);
        text(g, 'протокол', 12, -88, 6, C.ink);
        for (let i = 0; i < 2; i++) ln(g, -2, -80 + i * 8, 26, -80 + i * 8, 1);
        g.restore();
      }
      const doneK = T < 0 ? 0.9 : seg(T, 2.2, 2.6) * fade;
      tickBadge(g, 12, -68, doneK, 8);
      if (T >= 0) {
        pavel = mix(pavel, P({ head: [6, -113] }, pavel), E.soft(seg(T, 0.6, 1.0)) * (1 - E.soft(seg(T, 2.8, 3.2))));
      }
      text(g, 'протокол — это документ', 0, -40, 7, C.muted);
      fig(g, pavel, PX, 0, { sx: 1, ink: INK, far: INK_FAR });
      fig(g, uch, UX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, PX, 'Павел', T < 0 ? 0.9 : fade);
      nameBadge(g, UX, 'участковый', T < 0 ? 0.9 : fade);
      sparks(g, 12, -74, seg(T, 2.2, 2.8), 10, 5);
    },
  };

  SC['as16-prompt'] = {
    dur: 8,
    width: 380,
    label: 'Робот составляет заявление участковому о нарушении тишины по промпту.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118, RX = 70;
      let vera = breathe(veraPose(), t);
      let bot = breathe(P({ hF: [8, -56], hB: [-4, -50], head: [2, -116] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const wK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      browserWin(g, -60, -112, 104, 84, 'ИИ-чат', wK);
      if (wK > 0) {
        g.save(); g.globalAlpha = Math.min(1, wK) * 0.9;
        rr(g, -52, -94, 88, 40, 4); inkFill(g, C.butterSoft || '#fdf0e7', 1.1);
        text(g, 'заявление', -8, -84, 6, C.ink);
        text(g, 'участковому', -8, -74, 6, C.ink);
        text(g, 'часы тишины вписать', -8, -64, 6, C.soft);
        g.restore();
      }
      let docK = 0, doneK = 0;
      if (T >= 0) {
        bot = mix(bot, P({ head: [-4, -112], chest: [-1, -90] }, bot),
          E.soft(seg(T, 1.6, 2.0)) * (1 - E.soft(seg(T, 3.2, 3.6))));
        docK = seg(T, 3.3, 3.9) * fade;
        doneK = seg(T, 4.5, 4.9) * fade;
      } else {
        docK = 0.9; doneK = 0.9;
      }
      // лист заявления
      if (docK > 0) {
        g.save(); g.globalAlpha = Math.min(1, docK);
        rr(g, 88, -112, 40, 52, 3); inkFill(g, C.paper, 1.5);
        for (let i = 0; i < 4; i++) ln(g, 94, -100 + i * 10, 122, -100 + i * 10, 1.1);
        g.restore();
        tickBadge(g, 120, -118, doneK, 7);
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      fig(g, bot, RX, 0, { sx: -1, ink: ORG, far: ORG_FAR, bot: { glow: doneK, blink: true, happy: doneK > 0.3 } });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 108, -118, seg(T, 4.5, 5.1), 10, 5);
    },
  };

  SC['as16-kollektiv'] = {
    dur: 7.5,
    width: 380,
    label: 'Коллективная жалоба: несколько подписей под общим заявлением весят больше.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      // общее заявление
      const docK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      if (docK > 0) {
        g.save(); g.globalAlpha = Math.min(1, docK);
        rr(g, -8, -118, 72, 58, 3); inkFill(g, C.paper, 1.5);
        text(g, 'мы, жильцы…', 28, -104, 6.5, C.ink);
        for (let i = 0; i < 2; i++) ln(g, -2, -92 + i * 8, 58, -92 + i * 8, 1.1);
        // строки подписей
        for (let i = 0; i < 3; i++) { ln(g, -2, -76 + i * 10, 40, -76 + i * 10, 1.1); }
        g.restore();
      }
      // подписи-галочки
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : seg(T, 1.4 + i * 0.5, 1.7 + i * 0.5) * fade;
        tickBadge(g, 56, -78 + i * 10, k, 6);
      }
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.6, 2.0)) * (1 - E.soft(seg(T, 4.0, 4.4))));
      }
      text(g, 'сила — в единстве', 0, -40, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as16-dnem'] = {
    dur: 7.5,
    width: 380,
    label: 'Дневной ремонт: рамки есть и днём — тихий час и лимиты на шумные работы.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      // солнце
      const sunK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      if (sunK > 0) {
        g.save(); g.globalAlpha = Math.min(1, sunK);
        g.beginPath(); g.arc(-60, -104, 14, 0, Math.PI * 2); g.fillStyle = C.butter; g.fill();
        g.strokeStyle = C.ink; g.lineWidth = 1.3; g.stroke();
        for (let i = 0; i < 8; i++) {
          const a = i * Math.PI / 4;
          ln(g, -60 + Math.cos(a) * 18, -104 + Math.sin(a) * 18, -60 + Math.cos(a) * 23, -104 + Math.sin(a) * 23, 1.2);
        }
        g.restore();
      }
      const dK = T < 0 ? 0.9 : E.back(seg(T, 1.0, 1.4)) * fade;
      drill(g, -34, -80, dK, 0);
      const tK = T < 0 ? 0.9 : E.back(seg(T, 1.8, 2.2)) * fade;
      tag(g, 54, -108, 108, 'днём — тоже рамки', tK, 7);
      const t2K = T < 0 ? 0.9 : E.back(seg(T, 2.6, 3.0)) * fade;
      tag(g, 54, -82, 108, 'тихий час, лимиты', t2K, 7);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.6, 2.0)) * (1 - E.soft(seg(T, 4.2, 4.6))));
      }
      text(g, 'днём всё можно — не всегда', 0, -40, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as16-uk-zhilinspekciya'] = {
    dur: 7.5,
    width: 380,
    label: 'Дальше — жалоба в жилищную инспекцию, если участковый не помог.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      // здание инспекции
      const bK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      if (bK > 0) {
        g.save(); g.globalAlpha = Math.min(1, bK);
        rr(g, -72, -112, 56, 58, 3); inkFill(g, C.paper, 1.5);
        for (let i = 0; i < 3; i++) ln(g, -64 + i * 20, -100, -64 + i * 20, -74, 1.4);
        rr(g, -58, -68, 28, 12, 3); inkFill(g, C.butter, 1);
        text(g, 'жилинспекция', -44, -60, 6, C.ink);
        g.restore();
      }
      const docK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      if (docK > 0) {
        g.save(); g.globalAlpha = Math.min(1, docK);
        rr(g, 20, -112, 40, 36, 3); inkFill(g, C.paper, 1.4);
        for (let i = 0; i < 3; i++) ln(g, 26, -100 + i * 8, 54, -100 + i * 8, 1.1);
        g.restore();
      }
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.8, 2.2)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      text(g, 'те же тридцать дней', 0, -40, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as16-rezultat'] = {
    dur: 7.5,
    width: 380,
    label: 'Тишина: Павел добился своего без суда — протокол и спокойный сон.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const PX = -116;
      let pavel = breathe(pavelPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      wall(g, -60, -118, 34, 82, T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade);
      // дрель с крестом — больше не шумит
      const dK = T < 0 ? 0.9 : E.back(seg(T, 0.7, 1.1)) * fade;
      drill(g, -34, -100, dK, 0);
      const crossK = T < 0 ? 0.9 : seg(T, 1.6, 2.1) * fade;
      if (crossK > 0) {
        g.save(); g.globalAlpha = Math.min(1, crossK);
        ln(g, -6, -88, 34, -72, 2.2, '#b91c1c');
        ln(g, 34, -88, -6, -72, 2.2, '#b91c1c');
        g.restore();
      }
      const doneK = T < 0 ? 0.9 : seg(T, 2.4, 2.8) * fade;
      tickBadge(g, 30, -112, doneK, 9);
      let sayK = 0;
      if (T >= 0) {
        sayK = E.back(seg(T, 3.0, 3.3)) * (1 - seg(T, 5.6, 5.9)) * fade;
        pavel = mix(pavel, P({ head: [6, -113] }, pavel), E.soft(seg(T, 2.4, 2.8)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      text(g, 'тишина без скандалов', 0, -40, 7, C.muted);
      fig(g, pavel, PX, 0, { sx: 1, ink: INK, far: INK_FAR });
      bubble(g, -14, -114, 'сработало без суда', sayK, { tail: -24, size: 8 });
      nameBadge(g, PX, 'Павел', T < 0 ? 0.9 : fade);
      sparks(g, 30, -118, seg(T, 2.4, 3.0), 12, 5);
    },
  };

  SC['as16-praktika'] = {
    dur: 6.5,
    width: 380,
    label: 'Задание ученику: узнать часы тишины своего региона и составить заявление.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      clock(g, -40, -92, T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade, 23);
      // лист заявления
      const docK = T < 0 ? 0.9 : E.back(seg(T, 1.2, 1.6)) * fade;
      if (docK > 0) {
        g.save(); g.globalAlpha = Math.min(1, docK);
        rr(g, 8, -112, 40, 54, 3); inkFill(g, C.paper, 1.4);
        for (let i = 0; i < 4; i++) ln(g, 14, -100 + i * 10, 42, -100 + i * 10, 1.1);
        g.restore();
      }
      const tK = T < 0 ? 0.9 : E.back(seg(T, 2.0, 2.4)) * fade;
      tag(g, 74, -108, 96, 'твоё заявление', tK, 7.5);
      text(g, 'сверь часы с законом', 0, -42, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 74, -120, seg(T, 2.0, 2.6), 10, 5);
    },
  };

  SC['as16-mostik'] = {
    dur: 7,
    width: 380,
    label: 'Переход к последнему уроку: трудовая книжка и невыплаченный расчёт у Ксении.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      // трудовая книжка
      const bkK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      if (bkK > 0) {
        g.save(); g.globalAlpha = Math.min(1, bkK);
        rr(g, -40, -112, 40, 52, 3); inkFill(g, C.paper, 1.5);
        text(g, 'трудовая', -20, -92, 6.5, C.ink);
        text(g, 'книжка', -20, -82, 6.5, C.ink);
        ln(g, -34, -72, -6, -72, 1.1);
        g.restore();
      }
      const arK = T < 0 ? 0.9 : E.back(seg(T, 1.8, 2.2)) * fade;
      if (arK > 0) {
        g.save(); g.globalAlpha = Math.min(1, arK);
        g.setLineDash([4, 4]);
        ln(g, 12, -90, 90, -90, 1.6);
        g.setLineDash([]);
        g.beginPath(); g.moveTo(90, -90); g.lineTo(80, -95); g.moveTo(90, -90); g.lineTo(80, -85);
        g.strokeStyle = C.ink; g.lineWidth = 1.6; g.stroke();
        g.restore();
        text(g, 'работодатель', 90, -94, 8, C.umber);
      }
      text(g, 'дальше — спор с работодателем', 0, -40, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };
})();
