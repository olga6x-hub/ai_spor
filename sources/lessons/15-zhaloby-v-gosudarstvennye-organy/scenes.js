// Урок 15 «Жалобы в государственные органы»: шестнадцать сцен.
// Ведущие: Вера (эксперт, ink) и Максим (вопрошатель, ink). Гостья — Ирина (ink).
// ИИ — оранжевый робот (только в сцене про промпт). Все герои вымышленные.
// Load after stick.js: <stick-scene scene="as15-intro" play="view"></stick-scene>
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, fig, inkFill, rr, ln, text, seg, breathe, pulse, bubble, tickBadge, sparks } = R;

  const ORG = '#d97757', ORG_FAR = '#e8b7a3';      // робот-ИИ (единственный цветной персонаж)
  const INK = C.ink, INK_FAR = C.far;              // Вера, Максим, Ирина — чернильные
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

  // лист претензии: шапка, строки, круглая печать, галочка
  function claimDoc(g, x, y, k, stampK, doneK) {
    if (k <= 0) { return; }
    const w = 56, h = 72;
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 3); inkFill(g, C.paper, 1.5);
    rr(g, x + 8, y + 7, w - 16, 7, 2); inkFill(g, '#efe7df', 1);
    for (let i = 0; i < 5; i++) ln(g, x + 7, y + 22 + i * 9, x + w - 7 - (i % 2) * 8, y + 22 + i * 9, 1.1);
    if (stampK > 0) {
      g.globalAlpha = Math.min(1, k) * 0.75 * Math.min(1, stampK);
      g.strokeStyle = AMBER; g.lineWidth = 1.6;
      g.beginPath(); g.arc(x + w - 14, y + h - 14, 9, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.arc(x + w - 14, y + h - 14, 5.5, 0, Math.PI * 2); g.stroke();
      g.globalAlpha = Math.min(1, k);
    }
    g.restore();
    tickBadge(g, x + w - 2, y + 6, doneK, 8);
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

  // посудомоечная машина (вид сбоку): корпус, дверца, ручка
  function washer(g, x, y, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, 60, 78, 4); inkFill(g, C.paper, 1.6);
    rr(g, x + 5, y + 5, 50, 40, 3); inkFill(g, '#f4f4f4', 1.1);   // дверца
    ln(g, x + 30, y + 46, x + 30, y + 62, 1.4);                    // ручка
    ln(g, x + 12, y + 68, x + 48, y + 68, 1.1);                    // цоколь
    // волна-вода перечёркнута: «не набирает воду»
    g.strokeStyle = '#b91c1c'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(x + 10, y + 22); g.quadraticCurveTo(x + 30, y + 30, x + 50, y + 22); g.stroke();
    g.restore();
  }

  // конверт с письмом
  function envelope(g, x, y, w, h, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 3); inkFill(g, C.paper, 1.5);
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + w / 2, y + h * 0.55); g.lineTo(x + w, y); g.stroke();
    g.strokeStyle = C.ink; g.lineWidth = 1.1; g.stroke();
    g.restore();
  }

  // здание суда: колонны и табличка
  function court(g, x, y, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, 76, 74, 3); inkFill(g, C.paper, 1.5);
    // фронтон
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + 38, y - 14); g.lineTo(x + 76, y); g.closePath();
    g.strokeStyle = C.ink; g.lineWidth = 1.4; g.stroke();
    // колонны
    for (let i = 0; i < 4; i++) { ln(g, x + 10 + i * 19, y + 4, x + 10 + i * 19, y + 40, 1.6); }
    ln(g, x + 2, y + 44, x + 74, y + 44, 1.4);
    rr(g, x + 20, y + 50, 36, 14, 3); inkFill(g, C.butter, 1.1);
    text(g, 'суд', x + 38, y + 60.5, 7, C.ink);
    g.restore();
  }

  // соседская дверь
  function door(g, x, y, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, 46, 82, 3); inkFill(g, C.paper, 1.5);
    rr(g, x + 6, y + 8, 34, 36, 2); inkFill(g, '#f4f4f4', 1);
    g.beginPath(); g.arc(x + 36, y + 40, 2.4, 0, Math.PI * 2); g.fillStyle = C.ink; g.fill();
    ln(g, x + 2, y + 82, x + 44, y + 82, 1.6);   // порог
    g.restore();
  }

  // позы
  function veraPose() { return breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), 0); }
  function maxPose() { return breathe(P({ hF: [10, -58], hB: [-4, -50], head: [-3, -114] }), 0); }
  function irinaPose() { return breathe(P({ hF: [10, -58], hB: [-4, -50], head: [2, -114] }), 0); }

  // ---------- сцены ----------

  SC['as15-intro'] = {
    dur: 7,
    width: 380,
    label: 'Вера и Максим представляют Ирину; тема — жалобы в государственные органы, последний рубеж защиты.',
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
        sayK = E.back(seg(T, 2.0, 2.3)) * (1 - seg(T, 4.6, 4.9)) * fade;
        const talk = seg(T, 0.3, 0.6) * (1 - seg(T, 1.8, 2.1));
        const m = Math.abs(Math.sin(T * 10)) * 1.4 * talk;
        vera = Object.assign({}, vera, { head: [vera.head[0] + m * 0.4, vera.head[1] - m] });
      }
      // мини-лестница из трёх ступеней в центре-вверху
      const stepK = T < 0 ? 0.9 : E.back(seg(T, 0.5, 0.9)) * (1 - seg(T, this.dur - 0.45, this.dur));
      if (stepK > 0) {
        g.save(); g.globalAlpha = Math.min(1, stepK);
        const ys = [-72, -86, -100];
        for (let i = 0; i < 3; i++) {
          rr(g, -34 + i * 14, ys[i], 40, 14, 3); inkFill(g, C.paper, 1.3);
        }
        g.restore();
      }
      text(g, 'жалобы в госорганы', 0, -122, 9, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      fig(g, max, MX, 0, { sx: -1, ink: INK, far: INK_FAR });
      bubble(g, -30, -114, 'последний рубеж — государство', sayK, { tail: -30, size: 8 });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : 1 - seg(T, this.dur - 0.45, this.dur));
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : 1 - seg(T, this.dur - 0.45, this.dur));
    },
  };

  SC['as15-istoriya'] = {
    dur: 8,
    width: 380,
    label: 'Посудомоечная машина Ирины перестала набирать воду; магазин молчит, претензия без ответа.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const IX = -116;
      let irina = breathe(irinaPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const wK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      const docK = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      washer(g, -40, -118, wK);
      claimDoc(g, 40, -118, docK, 0, 0);
      let sayK = 0;
      if (T >= 0) {
        sayK = E.back(seg(T, 2.2, 2.5)) * (1 - seg(T, 5.6, 5.9)) * fade;
        irina = mix(irina, P({ hF: [22, -96], head: [5, -113] }, irina),
          E.soft(seg(T, 0.9, 1.3)) * (1 - E.soft(seg(T, 3.4, 3.8))));
      }
      if (docK > 0) text(g, 'претензия без ответа', 68, -40, 6.5, C.muted);
      text(g, 'гарантия есть', -68, -30, 6.5, C.muted);
      fig(g, irina, IX, 0, { sx: 1, ink: INK, far: INK_FAR });
      bubble(g, -10, -114, 'две недели — ни ответа', sayK, { tail: -26, size: 8 });
      nameBadge(g, IX, 'Ирина', T < 0 ? 0.9 : fade);
    },
  };

  SC['as15-oshibka'] = {
    dur: 7.5,
    width: 380,
    label: 'Ошибка: одна и та же жалоба — во все органы сразу; письмо летит не туда.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      claimDoc(g, -96, -118, T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade, 0, 0);
      // три ящика-адресата; письмо летит в неверный (перечёркнутый)
      const boxes = ['прокуратура', 'президент', 'орган?'];
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.5 + i * 0.45, 0.85 + i * 0.45)) * fade;
        if (k <= 0) { continue; }
        const bx = 16 + i * 40, by = -112;
        g.save(); g.globalAlpha = Math.min(1, k);
        rr(g, bx, by, 34, 22, 3); inkFill(g, C.paper, 1.3);
        text(g, boxes[i], bx + 17, by + 13, 6, C.soft);
        g.restore();
      }
      // перечёркивание центрального ящика
      const crossK = T < 0 ? 0 : seg(T, 2.4, 2.9) * fade;
      if (crossK > 0) {
        g.save(); g.globalAlpha = Math.min(1, crossK);
        g.strokeStyle = '#b91c1c'; g.lineWidth = 2.2;
        ln(g, 14, -114, 120, -88, 2.2, '#b91c1c');
        ln(g, 120, -114, 14, -88, 2.2, '#b91c1c');
        g.restore();
      }
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [-8, -96], head: [-6, -113] }, vera),
          E.soft(seg(T, 0.8, 1.2)) * (1 - E.soft(seg(T, 2.2, 2.6))));
      }
      text(g, 'жалоба не туда — потерянное время', 0, -38, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 76, -100, seg(T, 2.4, 3.0), 10, 5);
    },
  };

  SC['as15-chem-otlichaetsya'] = {
    dur: 7.5,
    width: 380,
    label: 'Два документа рядом: претензия продавцу и жалоба в надзорный орган.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const d1K = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      const d2K = T < 0 ? 0.9 : E.back(seg(T, 1.3, 1.7)) * fade;
      claimDoc(g, -96, -112, d1K, 0, 0);
      claimDoc(g, 8, -112, d2K, T < 0 ? 0.9 : seg(T, 2.6, 3.0) * fade, 0);
      text(g, 'претензия', -68, -34, 7, C.muted);
      text(g, 'жалоба', 36, -34, 7, C.muted);
      text(g, 'продавцу', -68, -26, 6, C.soft);
      text(g, 'надзорному органу', 40, -26, 6, C.soft);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.6, 2.0)) * (1 - E.soft(seg(T, 4.0, 4.4))));
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 36, -118, seg(T, 2.6, 3.2), 10, 5);
    },
  };

  SC['as15-kto-za-chto'] = {
    dur: 8,
    width: 380,
    label: 'Логика ведомств: у каждой сферы свой надзорный орган — торговля, жильё, финансы, медицина.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const rows = [
        ['торговля', 'Роспотребнадзор'],
        ['жильё', 'жилинспекция'],
        ['финансы', 'Банк России'],
        ['медицина', 'Росздравнадзор'],
      ];
      for (let i = 0; i < 4; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.4 + i * 0.5, 0.75 + i * 0.5)) * fade;
        if (k <= 0) { continue; }
        const cy = -108 + i * 22;
        g.save(); g.globalAlpha = Math.min(1, k);
        rr(g, -30, cy - 9, 62, 18, 4); inkFill(g, C.paper, 1.3);
        text(g, rows[i][0], 1, cy + 3, 6.5, C.ink);
        g.restore();
        g.save(); g.globalAlpha = Math.min(1, k);
        rr(g, 40, cy - 9, 96, 18, 4); inkFill(g, C.butterSoft || '#fdf0e7', 1.3);
        text(g, rows[i][1], 88, cy + 3, 6.5, C.ink);
        g.restore();
        ln(g, 34, cy, 38, cy, 1.2);
      }
      if (T >= 0) {
        vera = mix(vera, P({ hF: [26, -108], head: [6, -115] }, vera),
          E.soft(seg(T, 1.4, 1.8)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      text(g, 'у каждой сферы — свой орган', 0, -40, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as15-lestnitsa'] = {
    dur: 7.5,
    width: 380,
    label: 'Лестница эскалации: претензия, жалоба в надзорный орган, обжалование в суд.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const MX = 116;
      let max = breathe(maxPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const labels = ['претензия', 'жалоба', 'суд'];
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.5 + i * 0.55, 0.85 + i * 0.55)) * fade;
        if (k <= 0) { continue; }
        const x0 = -70 + i * 46, y = -66 + i * 20;
        g.save(); g.globalAlpha = Math.min(1, k);
        rr(g, x0, y, 56, 16, 4); inkFill(g, i === 2 ? C.butter : C.paper, 1.4);
        text(g, labels[i], x0 + 28, y + 11.5, 7.5, C.ink);
        if (i < 2) { ln(g, x0 + 40, y + 16, x0 + 46, y + 20, 1.4); ln(g, x0 + 46, y + 16, x0 + 52, y + 20, 1.4); }
        g.restore();
      }
      const doneK = T < 0 ? 0 : seg(T, 5.4, 5.8) * fade;
      tickBadge(g, -28, -110, doneK, 9);
      text(g, 'не перепрыгивай ступени', 0, -38, 7, C.muted);
      fig(g, max, MX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : fade);
      sparks(g, -28, -116, seg(T, 5.4, 6.0), 12, 5);
    },
  };

  SC['as15-algoritm'] = {
    dur: 8,
    width: 380,
    label: 'Четыре шага: претензия, определить орган, подать жалобу, обжаловать бездействие в суд.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -120;
      let vera = breathe(veraPose(), t);
      const steps = ['претензия', 'орган', 'жалоба', 'суд'];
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
      text(g, 'четыре документа на одну историю', 0, -38, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 84, -106, seg(T, 5.4, 6.0), 12, 5);
    },
  };

  SC['as15-59fz'] = {
    dur: 7.5,
    width: 380,
    label: 'Закон об обращениях граждан: ответ в течение тридцати дней со дня регистрации.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      // календарь
      const calK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      if (calK > 0) {
        g.save(); g.globalAlpha = Math.min(1, calK);
        rr(g, -28, -116, 58, 58, 4); inkFill(g, C.paper, 1.5);
        rr(g, -28, -116, 58, 14, 4); inkFill(g, '#efe7df', 1);
        for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
          g.beginPath(); g.arc(-16 + c * 11, -88 + r * 9, 1.4, 0, Math.PI * 2); g.fillStyle = C.soft; g.fill();
        }
        // выделенный круг — тридцатый день
        g.beginPath(); g.arc(6, -52, 6, 0, Math.PI * 2);
        g.fillStyle = C.butter; g.fill();
        g.strokeStyle = C.ink; g.lineWidth = 1.3; g.stroke();
        g.restore();
      }
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      tag(g, 52, -112, 100, 'ответ — тридцать дней', tagK, 7);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.8, 2.2)) * (1 - E.soft(seg(T, 4.2, 4.6))));
      }
      text(g, 'срок — со дня регистрации', 0, -40, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 6, -52, seg(T, 2.0, 2.6), 10, 5);
    },
  };

  SC['as15-kuda'] = {
    dur: 7.5,
    width: 380,
    label: 'Ирина подаёт жалобу через интернет-приёмную: смартфон с формой и копии документов.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const IX = -116;
      let irina = breathe(irinaPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      // смартфон с формой
      const phK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      if (phK > 0) {
        g.save(); g.globalAlpha = Math.min(1, phK);
        rr(g, -20, -118, 40, 66, 6); inkFill(g, C.paper, 1.6);
        rr(g, -16, -110, 32, 50, 3); inkFill(g, '#f4f4f4', 1.1);
        // поля формы
        for (let i = 0; i < 4; i++) ln(g, -12, -98 + i * 9, 12, -98 + i * 9, 1);
        rr(g, -10, -66, 20, 8, 3); inkFill(g, C.butter, 1);
        g.restore();
      }
      // пачка документов
      const packK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      if (packK > 0) {
        g.save(); g.globalAlpha = Math.min(1, packK);
        for (let i = 0; i < 3; i++) { rr(g, 60 - i * 3, -100 + i * 3, 40, 30, 3); inkFill(g, C.paper, 1.2); }
        ln(g, 68, -88, 96, -88, 1); ln(g, 68, -80, 92, -80, 1);
        g.restore();
      }
      if (T >= 0) {
        irina = mix(irina, P({ hF: [24, -96], head: [5, -113] }, irina),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.6, 4.0))));
      }
      text(g, 'чек и договор — в приложении', 48, -42, 6.5, C.muted);
      fig(g, irina, IX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, IX, 'Ирина', T < 0 ? 0.9 : fade);
    },
  };

  SC['as15-prompt'] = {
    dur: 8,
    width: 380,
    label: 'Робот составляет жалобу в Роспотребнадзор по готовому промпту в окне ИИ-чата.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118, RX = 70;
      let vera = breathe(veraPose(), t);
      let bot = breathe(P({ hF: [8, -56], hB: [-4, -50], head: [2, -116] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const wK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      browserWin(g, -60, -112, 104, 84, 'ИИ-чат', wK);
      // промпт в окне
      if (wK > 0) {
        g.save(); g.globalAlpha = Math.min(1, wK) * 0.9;
        rr(g, -52, -94, 88, 40, 4); inkFill(g, C.butterSoft || '#fdf0e7', 1.1);
        text(g, 'жалоба в', -8, -84, 6, C.ink);
        text(g, 'Роспотребнадзор', -8, -74, 6, C.ink);
        text(g, 'структура и тон', -8, -64, 6, C.soft);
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
      // готовый лист жалобы
      if (docK > 0) {
        g.save(); g.globalAlpha = Math.min(1, docK);
        rr(g, 88, -112, 40, 52, 3); inkFill(g, C.paper, 1.5);
        rr(g, 92, -106, 32, 6, 2); inkFill(g, '#efe7df', 1);
        for (let i = 0; i < 3; i++) ln(g, 92, -94 + i * 10, 124, -94 + i * 10, 1.1);
        g.restore();
        tickBadge(g, 120, -118, doneK, 7);
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      fig(g, bot, RX, 0, { sx: -1, ink: ORG, far: ORG_FAR, bot: { glow: doneK, blink: true, happy: doneK > 0.3 } });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 108, -118, seg(T, 4.5, 5.1), 10, 5);
    },
  };

  SC['as15-proverka'] = {
    dur: 7.5,
    width: 380,
    label: 'Чек-лист из трёх проверок: адресат, статьи и сроки, реквизиты.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const checks = ['адресат верный', 'статьи и сроки', 'реквизиты'];
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.5 + i * 0.7, 0.85 + i * 0.7)) * fade;
        if (k <= 0) { continue; }
        const cy = -106 + i * 26;
        g.save(); g.globalAlpha = Math.min(1, k);
        rr(g, -20, cy - 10, 120, 20, 4); inkFill(g, C.paper, 1.4);
        text(g, (i + 1) + '. ' + checks[i], 38, cy + 3, 7, C.ink);
        g.restore();
        tickBadge(g, 100, cy - 10, T < 0 ? 0.9 : seg(T, 0.8 + i * 0.7, 1.1 + i * 0.7) * fade, 7);
      }
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.2, 1.6)) * (1 - E.soft(seg(T, 3.8, 4.2))));
      }
      text(g, 'проверяем ответ нейросети', 0, -40, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as15-otvet'] = {
    dur: 7.5,
    width: 380,
    label: 'Письмо-ответ из ведомства: проверка подтвердила нарушение, магазин вернул деньги.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const IX = -116;
      let irina = breathe(irinaPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const envK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      envelope(g, -80, -112, 52, 36, envK);
      const doneK = T < 0 ? 0.9 : seg(T, 1.8, 2.3) * fade;
      tickBadge(g, -40, -96, doneK, 9);
      let sayK = 0;
      if (T >= 0) {
        sayK = E.back(seg(T, 2.4, 2.7)) * (1 - seg(T, 5.0, 5.3)) * fade;
        irina = mix(irina, P({ head: [6, -113] }, irina), E.soft(seg(T, 1.8, 2.2)) * (1 - E.soft(seg(T, 4.0, 4.4))));
      }
      tag(g, 60, -108, 100, 'деньги вернули', T < 0 ? 0.9 : E.back(seg(T, 2.0, 2.4)) * fade, 7);
      text(g, 'спор закрыт на второй ступени', 0, -40, 7, C.muted);
      fig(g, irina, IX, 0, { sx: 1, ink: INK, far: INK_FAR });
      bubble(g, -20, -114, 'даже до суда не дошло', sayK, { tail: -24, size: 8 });
      nameBadge(g, IX, 'Ирина', T < 0 ? 0.9 : fade);
      sparks(g, 60, -120, seg(T, 2.0, 2.6), 12, 5);
    },
  };

  SC['as15-bezdeystvie'] = {
    dur: 7.5,
    width: 380,
    label: 'Обжалование бездействия госоргана: здание суда и административный иск.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      court(g, -60, -118, T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade);
      const docK = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      claimDoc(g, 44, -112, docK, 0, 0);
      text(g, 'административный иск', 72, -34, 6.5, C.muted);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.6, 2.0)) * (1 - E.soft(seg(T, 4.2, 4.6))));
      }
      text(g, 'обжаловать бездействие — можно', 0, -40, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as15-chastye-oshibki'] = {
    dur: 7.5,
    width: 380,
    label: 'Четыре типичные ошибки в жалобах, перечёркнутые: эмоции, без конкретики, не туда, анонимно.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const items = ['эмоции вместо фактов', 'нет конкретики', 'жалоба не туда', 'анонимно'];
      const xs = [-78, 78];
      const ys = [-104, -76];
      for (let i = 0; i < 4; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.4 + i * 0.5, 0.75 + i * 0.5)) * fade;
        if (k <= 0) { continue; }
        const cx = xs[i % 2], cy = ys[Math.floor(i / 2)];
        g.save(); g.globalAlpha = Math.min(1, k);
        rr(g, cx - 62, cy - 10, 124, 20, 4); inkFill(g, C.paper, 1.3);
        text(g, items[i], cx, cy + 3, 6.5, C.ink);
        g.restore();
        // перечёркивание
        const ck = T < 0 ? 0.8 : seg(T, 0.75 + i * 0.5, 1.05 + i * 0.5) * fade;
        if (ck > 0) {
          g.save(); g.globalAlpha = Math.min(1, ck) * 0.85;
          g.strokeStyle = '#b91c1c'; g.lineWidth = 2;
          ln(g, cx - 56, cy - 8, cx + 56, cy + 8, 2, '#b91c1c');
          g.restore();
        }
      }
      text(g, 'хороший промпт — половина дела', 0, -40, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as15-praktika'] = {
    dur: 6.5,
    width: 380,
    label: 'Задание ученику: взять свою ситуацию, найти орган и составить жалобу по промпту.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      // рука с ручкой + лист
      const sheetK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      claimDoc(g, -40, -112, sheetK, 0, 0);
      // ручка
      const penK = T < 0 ? 0.9 : E.back(seg(T, 1.2, 1.6)) * fade;
      if (penK > 0) {
        g.save(); g.globalAlpha = Math.min(1, penK);
        ln(g, 14, -80, 30, -96, 2, C.ink);
        g.beginPath(); g.moveTo(30, -96); g.lineTo(32, -101); g.lineTo(35, -97); g.closePath();
        g.fillStyle = C.ink; g.fill();
        g.restore();
      }
      const tK = T < 0 ? 0.9 : E.back(seg(T, 1.8, 2.2)) * fade;
      tag(g, 70, -108, 104, 'ваша жалоба', tK, 7.5);
      text(g, 'потренируйся на своём случае', 0, -42, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 70, -120, seg(T, 1.8, 2.4), 10, 5);
    },
  };

  SC['as15-mostik'] = {
    dur: 7,
    width: 380,
    label: 'Переход к следующему уроку: дверь соседской квартиры и шумные соседи.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      door(g, -20, -118, T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade);
      // волнистые линии-звук из-за двери
      const sndK = T < 0 ? 0 : seg(T, 1.4, 1.9) * fade;
      if (sndK > 0) {
        g.save(); g.globalAlpha = Math.min(1, sndK);
        for (let i = 0; i < 3; i++) {
          g.beginPath(); g.arc(24 + i * 8, -76, 5 + i * 2, -0.6, 0.6);
          g.strokeStyle = C.ink; g.lineWidth = 1.2; g.stroke();
        }
        g.restore();
      }
      const arK = T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade;
      if (arK > 0) {
        g.save(); g.globalAlpha = Math.min(1, arK);
        g.setLineDash([4, 4]);
        ln(g, 30, -70, 96, -70, 1.6);
        g.setLineDash([]);
        g.beginPath(); g.moveTo(96, -70); g.lineTo(86, -75); g.moveTo(96, -70); g.lineTo(86, -65);
        g.strokeStyle = C.ink; g.lineWidth = 1.6; g.stroke();
        g.restore();
        text(g, 'шумные соседи', 100, -74, 8, C.umber);
      }
      text(g, 'дальше — Павел за стеной', 0, -40, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };
})();
