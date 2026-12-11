// Урок 2 «Возврат бракованного товара»: шестнадцать сцен.
// Героиня Марина (ink), продавец (ink), Вера (эксперт, ink). Робот-ИИ (оранжевый) — только в сценах про промпт и ИИ-чат.
// Load after stick.js: <stick-scene scene="as2-intro" play="view"></stick-scene>
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, fig, inkFill, rr, ln, text, seg, breathe, pulse, bubble, tickBadge, sparks } = R;

  const ORG = '#d97757', ORG_FAR = '#e8b7a3';            // робот-ИИ (единственный цветной персонаж)
  const INK = C.ink, INK_FAR = C.far;                    // люди
  const AMBER = C.amber || '#b45309';

  // ---------- общие пропы ----------

  // бейдж с именем у ног фигуры (единый стандарт курса)
  function nameBadge(g, x, name, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x - 17, -11, 34, 11, 3); inkFill(g, C.paper, 1.2);
    text(g, name, x, -2.8, 6, C.ink);
    g.restore();
  }

  // лист претензии: шапка-полоса, строки текста; stampK — печать, doneK — галочка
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

  // маленькая плашка с текстом
  function tag(g, cx, cy, w, s, k, size) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, cx - w / 2, cy - 9, w, 18, 4); inkFill(g, C.paper, 1.4);
    text(g, s, cx, cy + (size || 7) * 0.35, size || 7, C.ink);
    g.restore();
  }

  // смартфон с трещиной на экране; crackK — прорисовка трещины 0..1
  function phoneCrack(g, x, y, k, crackK) {
    if (k <= 0) { return; }
    const w = 40, h = 68;
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 7); inkFill(g, C.paper, 1.6);
    rr(g, x + 4, y + 8, w - 8, h - 18, 3); inkFill(g, '#f4f4f4', 1.1);
    if (crackK > 0) {
      const cx = x + w / 2, cy = y + h / 2 - 4;
      const rays = [[-13, -14], [12, -10], [-9, 12], [14, 9], [1, -18]];
      g.strokeStyle = C.ink; g.lineWidth = 1.2;
      for (let i = 0; i < rays.length; i++) {
        const kk = Math.max(0, Math.min(1, crackK * rays.length - i));
        if (kk <= 0) { continue; }
        g.beginPath();
        g.moveTo(cx, cy);
        g.lineTo(cx + rays[i][0] * kk, cy + rays[i][1] * kk);
        g.stroke();
      }
    }
    g.restore();
  }

  // запечатанная коробка с лентой-пломбой
  function box(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 44, h = 34;
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 3); inkFill(g, C.paper, 1.5);
    rr(g, x + w / 2 - 3, y, 6, h, 0); inkFill(g, C.butterSoft || '#fef3c7', 1);
    g.strokeStyle = C.ink; g.lineWidth = 1;
    rr(g, x + 9, y + 9, 12, 17, 2); g.stroke();
    g.restore();
  }

  // чек (квитанция) с полосками текста
  function receipt(g, x, y, k, w) {
    if (k <= 0) { return; }
    const ww = w || 26, h = 40;
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, ww, h, 2); inkFill(g, C.paper, 1.4);
    for (let i = 0; i < 5; i++) ln(g, x + 3, y + 7 + i * 7, x + ww - 3 - (i % 2) * 5, y + 7 + i * 7, 1);
    g.restore();
  }

  // фотоаппарат (для фиксации недостатка)
  function camera(g, x, y, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, 26, 18, 3); inkFill(g, C.paper, 1.5);
    rr(g, x + 7, y - 5, 10, 5, 2); inkFill(g, C.paper, 1.3);
    g.beginPath(); g.arc(x + 13, y + 9, 5.5, 0, Math.PI * 2); g.strokeStyle = C.ink; g.lineWidth = 1.2; g.stroke();
    g.restore();
  }

  // ---------- сцены ----------

  SC['as2-intro'] = {
    dur: 7,
    width: 380,
    label: 'Марина радуется новому смартфону: запечатанная коробка и чек на руках.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const MX = -105;
      let marina = breathe(P({ hF: [12, -60], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const bxK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const rcK = T < 0 ? 0.9 : E.back(seg(T, 1.3, 1.7)) * fade;
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade;
      if (T < 0) {
        marina = mix(marina, P({ head: [6, -113] }, marina), pulse(t, 6, 2, 2));
      } else {
        // лёгкое ликование
        marina = mix(marina, P({ hF: [18, -96], head: [6, -115] }, marina),
          E.soft(seg(T, 0.6, 1.0)) * (1 - E.soft(seg(T, 2.6, 3.0))));
      }
      box(g, 30, -104, bxK);
      receipt(g, 96, -112, rcK, 26);
      tag(g, 30, -60, 74, 'смартфон', tagK, 7.5);
      text(g, 'три дня на радость', -40, -128, 8, C.muted);
      fig(g, marina, MX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, MX, 'Марина', T < 0 ? 0.9 : fade);
      sparks(g, 30, -116, seg(T, 2.2, 2.8), 12, 6);
    },
  };

  SC['as2-oshibka'] = {
    dur: 7,
    width: 380,
    label: 'Марина показывает телефон с трещиной, а продавец отмахивается: вы сами виноваты.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const MX = -120, SX = 118;
      let marina = breathe(P({ hF: [16, -82], hB: [-4, -52], head: [4, -114] }), t);
      let seller = breathe(P({ hF: [20, -86], hB: [-4, -52], head: [-4, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const phK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      const crackK = T < 0 ? 1 : seg(T, 0.9, 1.9);
      let sayK = 0;
      if (T < 0) {
        marina = mix(marina, P({ head: [6, -113] }, marina), pulse(t, 6, 2, 2));
      } else {
        sayK = E.back(seg(T, 2.2, 2.5)) * (1 - seg(T, 5.2, 5.5)) * fade;
        seller = mix(seller, P({ hF: [30, -100], head: [-7, -113] }, seller),
          E.soft(seg(T, 1.4, 1.8)) * (1 - E.soft(seg(T, 4.0, 4.4))));
        // Марина опускает голову
        marina = mix(marina, P({ head: [8, -111], hF: [12, -70] }, marina),
          E.soft(seg(T, 2.0, 2.5)) * (1 - E.soft(seg(T, 5.4, 5.8))));
      }
      phoneCrack(g, -60, -112, phK, crackK);
      fig(g, marina, MX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, MX, 'Марина', T < 0 ? 0.9 : fade);
      fig(g, seller, SX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, SX, 'продавец', T < 0 ? 0.9 : fade);
      bubble(g, 30, -114, 'вы сами виноваты', sayK, { tail: 40, size: 8 });
    },
  };

  SC['as2-tehslozhnyj'] = {
    dur: 7.5,
    width: 380,
    label: 'Вера показывает: смартфон — технически сложный товар, для него особое правило пятнадцати дней.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = -116;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const phK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      const t1 = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      const t2 = T < 0 ? 0.9 : E.back(seg(T, 2.3, 2.7)) * fade;
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [26, -100], head: [7, -113] }, vera),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 4.0, 4.4))));
      }
      phoneCrack(g, -56, -114, phK, 0);
      tag(g, 40, -118, 118, 'технически сложный', t1, 7.5);
      tag(g, 40, -92, 108, 'правило пятнадцати дней', t2, 7.5);
      text(g, 'особое правило', 40, -128, 8, C.muted);
      fig(g, vera, VX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, VX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 40, -128, seg(T, 2.3, 2.9), 10, 5);
    },
  };

  SC['as2-vybor'] = {
    dur: 8,
    width: 380,
    label: 'Вера перечисляет пять вариантов требования по закону.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = -128;
      let vera = breathe(P({ hF: [12, -70], hB: [-4, -52], head: [3, -114] }), t);
      const opts = ['замена', 'обмен', 'скидка', 'ремонт', 'возврат'];
      const xs = [-82, -41, 0, 41, 82];
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      for (let i = 0; i < 5; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.4 + i * 0.5, 0.75 + i * 0.5)) * fade;
        if (k <= 0) { continue; }
        const drop = T < 0 ? 0 : (1 - E.soft(seg(T, 0.4 + i * 0.5, 0.75 + i * 0.5))) * -14;
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, xs[i] - 20, -76 + drop, 40, 22, 5);
        inkFill(g, i === 4 ? C.butter : C.paper, 1.5);
        text(g, opts[i], xs[i], -61.5 + drop, 7, C.ink);
        g.restore();
      }
      if (T >= 0) {
        const at = [0.4, 1.15, 1.9, 2.65, 3.4];
        let lift = 0;
        for (let i = 0; i < 5; i++) {
          const p = (T - at[i]) / 0.65;
          if (p > 0 && p < 1) { lift = Math.max(lift, Math.sin(Math.PI * p)); }
        }
        vera = mix(vera, P({ hF: [24, -108], head: [6, -115] }, vera), lift * 0.85);
      }
      const doneK = T < 0 ? 0 : seg(T, 5.2, 5.6) * fade;
      tickBadge(g, 82, -94, doneK, 9);
      text(g, 'пять вариантов', 0, -126, 8, C.muted);
      fig(g, vera, VX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, VX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 82, -100, seg(T, 5.2, 5.8), 12, 6);
    },
  };

  SC['as2-srok19'] = {
    dur: 8,
    width: 380,
    label: 'Сроки предъявления требований: гарантия, два года, срок службы.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = 112;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const steps = ['гарантия', 'два года', 'срок службы'];
      const ys = [-56, -84, -112];
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.5 + i * 0.7, 0.85 + i * 0.7)) * fade;
        if (k <= 0) { continue; }
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, -122, ys[i] - 12, 96, 24, 5);
        inkFill(g, i === 0 ? C.butter : C.paper, 1.5);
        text(g, steps[i], -74, ys[i] + 3, 7.5, C.ink);
        g.restore();
      }
      // лесенка-стрелка вверх
      if (T < 0 || T > 0.4) {
        g.save();
        g.globalAlpha = 0.5 * fade;
        g.setLineDash([3, 4]);
        ln(g, -74, -40, -74, -104, 1);
        g.setLineDash([]);
        g.restore();
      }
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [26, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 0.8, 1.2)) * (1 - E.soft(seg(T, 3.6, 4.0))));
      }
      text(g, 'чем раньше — тем проще', -74, -128, 8, C.muted);
      fig(g, vera, VX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, VX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as2-algoritm'] = {
    dur: 8,
    width: 380,
    label: 'Алгоритм из четырёх шагов: заявить письменно, выбрать, передать, следить за сроками.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = 126;
      let vera = breathe(P({ hF: [12, -70], hB: [-4, -52], head: [3, -114] }), t);
      const steps = ['заявить', 'выбрать', 'передать', 'следить'];
      const xs = [-104, -52, 0, 52];
      const ys = [-52, -66, -80, -94];
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      for (let i = 0; i < 4; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.5 + i * 0.55, 0.85 + i * 0.55)) * fade;
        if (k <= 0) { continue; }
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, xs[i] - 26, ys[i] - 13, 52, 26, 5);
        inkFill(g, i === 0 ? C.butter : C.paper, 1.5);
        text(g, steps[i], xs[i], ys[i] + 3, 7.5, C.ink);
        g.restore();
      }
      if (T >= 0) {
        const at = [0.5, 1.3, 2.1, 2.9];
        let lift = 0;
        for (let i = 0; i < 4; i++) {
          const p = (T - at[i]) / 0.6;
          if (p > 0 && p < 1) { lift = Math.max(lift, Math.sin(Math.PI * p)); }
        }
        vera = mix(vera, P({ hF: [24, -108], head: [6, -115] }, vera), lift * 0.85);
      }
      const doneK = T < 0 ? 0 : seg(T, 4.4, 4.8) * fade;
      tickBadge(g, xs[3] + 40, ys[3] - 14, doneK, 9);
      text(g, 'четыре шага', -50, -128, 8, C.muted);
      fig(g, vera, VX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, VX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, xs[3] + 40, ys[3] - 20, seg(T, 4.4, 5.0), 12, 5);
    },
  };

  SC['as2-fiksaciya'] = {
    dur: 7.5,
    width: 380,
    label: 'Марина фотографирует дефект, серийный номер и чек — фиксация недостатка.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const MX = -112;
      let marina = breathe(P({ hF: [22, -92], hB: [-4, -52], head: [4, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const phK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      const rcK = T < 0 ? 0.9 : E.back(seg(T, 1.0, 1.4)) * fade;
      const cmK = T < 0 ? 0.9 : E.back(seg(T, 1.7, 2.1)) * fade;
      if (T < 0) {
        marina = mix(marina, P({ head: [6, -113] }, marina), pulse(t, 6, 2, 2));
      } else {
        marina = mix(marina, P({ hF: [26, -96], head: [7, -113] }, marina),
          E.soft(seg(T, 1.6, 2.0)) * (1 - E.soft(seg(T, 4.2, 4.6))));
      }
      phoneCrack(g, -10, -112, phK, 1);
      receipt(g, 56, -110, rcK, 24);
      camera(g, 34, -60, cmK);
      text(g, 'фото, видео, серийный номер', 20, -128, 8, C.muted);
      fig(g, marina, MX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, MX, 'Марина', T < 0 ? 0.9 : fade);
      sparks(g, 34, -74, seg(T, 1.7, 2.3), 10, 5);
    },
  };

  SC['as2-prompt'] = {
    dur: 8,
    width: 380,
    label: 'Марина отправляет промпт роботу, робот выдаёт готовый черновик претензии.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const MX = -128, RX = 40;
      let marina = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      let bot = breathe(P({ hF: [8, -56], hB: [-4, -50], head: [2, -116] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      let docK = 0, doneK = 0;
      const fly = T < 0 ? 0 : E.soft(seg(T, 0.6, 1.7));
      const cardK = T < 0 ? 0.9 : (E.back(seg(T, 0.2, 0.5)) * (1 - seg(T, 1.6, 2.0))) * fade;
      if (cardK > 0) {
        const cx = -80 + 96 * fly;
        const cy = -100 - 22 * Math.sin(Math.PI * fly);
        g.save();
        g.globalAlpha = Math.min(1, cardK);
        rr(g, cx - 23, cy - 17, 46, 34, 4); inkFill(g, C.paper, 1.4);
        text(g, 'промпт', cx, cy - 7, 6.5, C.soft);
        ln(g, cx - 17, cy, cx + 17, cy, 1); ln(g, cx - 17, cy + 6, cx + 11, cy + 6, 1); ln(g, cx - 17, cy + 12, cx + 14, cy + 12, 1);
        g.restore();
      }
      if (T >= 0) {
        bot = mix(bot, P({ head: [-4, -112], chest: [-1, -90] }, bot),
          E.soft(seg(T, 1.9, 2.3)) * (1 - E.soft(seg(T, 3.0, 3.4))));
        docK = seg(T, 3.1, 3.7) * fade;
        doneK = seg(T, 4.5, 4.9) * fade;
        marina = mix(marina, P({ head: [7, -113] }, marina), E.soft(seg(T, 3.2, 3.6)) * (1 - E.soft(seg(T, 5.2, 5.6))));
      } else {
        docK = 0.9;
      }
      claimDoc(g, 96, -116, docK, 0, doneK);
      if (docK > 0.5) text(g, 'черновик готов', 124, -40, 6, C.muted);
      fig(g, marina, MX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, MX, 'Марина', T < 0 ? 0.9 : fade);
      fig(g, bot, RX, 0, { sx: -1, ink: ORG, far: ORG_FAR, bot: { glow: doneK, blink: true, happy: doneK > 0.3 } });
      sparks(g, 108, -122, seg(T, 4.5, 5.1), 10, 5);
    },
  };

  SC['as2-proverka'] = {
    dur: 7.5,
    width: 380,
    label: 'Проверка качества: лупа над листом, экспертизу при споре оплачивает продавец.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const MX = -116;
      let marina = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const docK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      claimDoc(g, -58, -118, docK, 0, 0);
      const magK = T < 0 ? 0 : E.back(seg(T, 0.8, 1.1)) * fade;
      if (magK > 0) {
        const stops = [[-30, -96], [-30, -84], [-30, -72]];
        const mi = T < 0 ? 0 : Math.min(2, Math.floor(Math.max(0, T - 1.1) / 0.6));
        const mx = stops[mi][0] + 14, my = stops[mi][1];
        g.save();
        g.globalAlpha = Math.min(1, magK);
        g.beginPath(); g.arc(mx, my, 9, 0, Math.PI * 2);
        g.strokeStyle = C.ink; g.lineWidth = 1.6; g.stroke();
        ln(g, mx + 7, my + 7, mx + 13, my + 13, 1.8);
        g.restore();
      }
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 3.0, 3.4)) * fade;
      tag(g, 46, -100, 108, 'экспертизу платит продавец', tagK, 7.5);
      const tagK2 = T < 0 ? 0.9 : E.back(seg(T, 3.8, 4.2)) * fade;
      tag(g, 46, -72, 92, 'вы вправе присутствовать', tagK2, 7.5);
      if (T < 0) {
        marina = mix(marina, P({ head: [6, -113] }, marina), pulse(t, 6, 2, 2));
      } else {
        marina = mix(marina, P({ hF: [24, -96], head: [7, -113] }, marina),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.6, 4.0))));
      }
      text(g, 'проверка качества', 40, -128, 8, C.muted);
      fig(g, marina, MX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, MX, 'Марина', T < 0 ? 0.9 : fade);
    },
  };

  SC['as2-peredacha'] = {
    dur: 7.5,
    width: 380,
    label: 'Марина передаёт телефон продавцу по акту приёма-передачи.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const MX = -118, SX = 100;
      let marina = breathe(P({ hF: [24, -90], hB: [-4, -52], head: [4, -114] }), t);
      let seller = breathe(P({ hF: [24, -90], hB: [-4, -52], head: [-4, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const phK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      const actK = T < 0 ? 0.9 : E.back(seg(T, 2.0, 2.4)) * fade;
      if (T < 0) {
        marina = mix(marina, P({ head: [6, -113] }, marina), pulse(t, 6, 2, 2));
      } else {
        // Марина протягивает телефон
        marina = mix(marina, P({ hF: [34, -88], head: [6, -113] }, marina),
          E.soft(seg(T, 0.8, 1.2)) * (1 - E.soft(seg(T, 3.4, 3.8))));
        seller = mix(seller, P({ hF: [30, -88], head: [-6, -113] }, seller),
          E.soft(seg(T, 1.2, 1.6)) * (1 - E.soft(seg(T, 4.0, 4.4))));
      }
      phoneCrack(g, -40, -110, phK, 1);
      // акт приёма-передачи
      if (actK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, actK);
        rr(g, -10, -76, 52, 40, 3); inkFill(g, C.paper, 1.5);
        rr(g, -4, -70, 40, 7, 2); inkFill(g, '#efe7df', 1);
        for (let i = 0; i < 3; i++) ln(g, -4, -56 + i * 9, 34, -56 + i * 9, 1.1);
        g.restore();
      }
      text(g, 'акт приёма-передачи', 16, -128, 8, C.muted);
      fig(g, marina, MX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, MX, 'Марина', T < 0 ? 0.9 : fade);
      fig(g, seller, SX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, SX, 'продавец', T < 0 ? 0.9 : fade);
    },
  };

  SC['as2-sroki'] = {
    dur: 8,
    width: 380,
    label: 'Три срока: замена за семь дней, проверка за двадцать, деньги за десять.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = -120;
      let vera = breathe(P({ hF: [12, -70], hB: [-4, -52], head: [3, -114] }), t);
      const items = ['замена — семь дней', 'проверка — двадцать дней', 'деньги — десять дней'];
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.5 + i * 0.7, 0.85 + i * 0.7)) * fade;
        if (k <= 0) { continue; }
        const cy = -108 + i * 32;
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, 14, cy - 11, 128, 22, 5);
        inkFill(g, i === 2 ? C.butter : C.paper, 1.5);
        text(g, items[i], 78, cy + 3, 7.5, C.ink);
        g.restore();
      }
      if (T >= 0) {
        const at = [0.5, 1.5, 2.5];
        let lift = 0;
        for (let i = 0; i < 3; i++) {
          const p = (T - at[i]) / 0.6;
          if (p > 0 && p < 1) { lift = Math.max(lift, Math.sin(Math.PI * p)); }
        }
        vera = mix(vera, P({ hF: [24, -108], head: [6, -115] }, vera), lift * 0.85);
      }
      const doneK = T < 0 ? 0 : seg(T, 4.0, 4.4) * fade;
      tickBadge(g, 78, -76, doneK, 9);
      text(g, 'три срока', 78, -128, 8, C.muted);
      fig(g, vera, VX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, VX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 78, -82, seg(T, 4.0, 4.6), 12, 6);
    },
  };

  SC['as2-neustojka'] = {
    dur: 7,
    width: 380,
    label: 'Неустойка: один процент в день, но не больше цены товара.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = 110;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const rcK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      const t1 = T < 0 ? 0.9 : E.back(seg(T, 1.3, 1.7)) * fade;
      const t2 = T < 0 ? 0.9 : E.back(seg(T, 2.3, 2.7)) * fade;
      receipt(g, -118, -110, rcK, 30);
      tag(g, -60, -64, 110, 'один процент в день', t1, 7.5);
      tag(g, -60, -38, 120, 'но не больше цены', t2, 7.5);
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [26, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.2, 1.6)) * (1 - E.soft(seg(T, 4.0, 4.4))));
      }
      text(g, 'неустойка', -60, -128, 8, C.muted);
      fig(g, vera, VX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, VX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as2-moralnyj'] = {
    dur: 7,
    width: 380,
    label: 'Моральный вред: компенсацию назначает суд.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = 112;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const docK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      claimDoc(g, -112, -114, docK, 0, 0);
      // сердце на листе
      const hrK = T < 0 ? 0.9 : E.back(seg(T, 1.2, 1.6)) * fade;
      if (hrK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, hrK);
        g.strokeStyle = C.ink; g.lineWidth = 1.6;
        g.beginPath();
        g.arc(-92, -96, 4, 0, Math.PI * 2);
        g.arc(-80, -96, 4, 0, Math.PI * 2);
        g.moveTo(-96, -93); g.lineTo(-84, -83); g.lineTo(-72, -93);
        g.stroke();
        g.restore();
      }
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade;
      tag(g, 14, -78, 96, 'размер назначает суд', tagK, 7.5);
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [26, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.8, 2.2)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      text(g, 'моральный вред', 0, -128, 8, C.muted);
      fig(g, vera, VX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, VX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as2-escalation'] = {
    dur: 7.5,
    width: 380,
    label: 'Если продавец молчит: жалоба в Роспотребнадзор или иск в суд.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = -110;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const b1 = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const b2 = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      if (b1 > 0) {
        g.save();
        g.globalAlpha = Math.min(1, b1);
        rr(g, -30, -120, 110, 40, 5); inkFill(g, C.paper, 1.5);
        text(g, 'Роспотребнадзор', 25, -98, 7.5, C.ink);
        ln(g, -20, -110, 70, -110, 1.1); ln(g, -20, -104, 58, -104, 1.1);
        g.restore();
      }
      if (b2 > 0) {
        g.save();
        g.globalAlpha = Math.min(1, b2);
        rr(g, -30, -68, 110, 40, 5); inkFill(g, C.paper, 1.5);
        text(g, 'иск в суд', 25, -46, 7.5, C.ink);
        ln(g, -20, -58, 70, -58, 1.1); ln(g, -20, -52, 58, -52, 1.1);
        g.restore();
      }
      // стрелка вверх
      const arK = T < 0 ? 0.9 : E.back(seg(T, 2.6, 3.0)) * fade;
      if (arK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, arK);
        g.setLineDash([4, 4]);
        ln(g, 74, -46, 74, -96, 1.6);
        g.setLineDash([]);
        g.beginPath(); g.moveTo(74, -96); g.lineTo(69, -86); g.moveTo(74, -96); g.lineTo(79, -86);
        g.strokeStyle = C.ink; g.lineWidth = 1.6; g.stroke();
        g.restore();
      }
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [26, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 0.6, 1.0)) * (1 - E.soft(seg(T, 4.0, 4.4))));
      }
      text(g, 'следующий уровень', 20, -128, 8, C.muted);
      fig(g, vera, VX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, VX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as2-praktika'] = {
    dur: 7.5,
    width: 380,
    label: 'Практика: открыть ИИ-чат и подставить свою ситуацию в промпт.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const RX = -112;
      let bot = breathe(P({ hF: [8, -56], hB: [-4, -50], head: [2, -116] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const wK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      // окно чата
      if (wK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, wK);
        rr(g, -6, -118, 132, 88, 5); inkFill(g, C.paper, 1.5);
        g.fillStyle = '#efe7df'; g.fillRect(g, -4.5, -116.5, 129, 12);
        g.strokeStyle = C.ink; g.lineWidth = 1.1; g.strokeRect(-4.5, -116.5, 129, 12);
        text(g, 'ИИ-чат', 66, -110.5, 6.5, C.soft);
        rr(g, 2, -100, 70, 14, 4); inkFill(g, '#f4f4f4', 1.1);
        rr(g, 42, -82, 78, 14, 4); inkFill(g, C.butterSoft || '#fdf0e7', 1.1);
        g.restore();
      }
      const swK = T < 0 ? 0.9 : E.back(seg(T, 1.8, 2.2)) * fade;
      tag(g, 66, -40, 118, 'подставь свою ситуацию', swK, 7.5);
      if (T >= 0) {
        bot = mix(bot, P({ head: [-4, -112], chest: [-1, -90] }, bot),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.2, 3.6))));
      }
      text(g, 'любой ИИ-чат', 66, -128, 8, C.muted);
      fig(g, bot, RX, 0, { sx: 1, ink: ORG, far: ORG_FAR, bot: { blink: true } });
      sparks(g, 66, -48, seg(T, 1.8, 2.4), 10, 5);
    },
  };

  SC['as2-mostik'] = {
    dur: 7,
    width: 380,
    label: 'Марина получила деньги назад; впереди урок про маркетплейс.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const MX = -118;
      let marina = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const docK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      const doneK = T < 0 ? 0.9 : seg(T, 1.2, 1.6) * fade;
      claimDoc(g, -14, -116, docK, 0, doneK);
      const arK = T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade;
      if (arK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, arK);
        g.setLineDash([4, 4]);
        ln(g, -4, -62, 84, -62, 1.6);
        g.setLineDash([]);
        g.beginPath(); g.moveTo(84, -62); g.lineTo(74, -67); g.moveTo(84, -62); g.lineTo(74, -57);
        g.strokeStyle = C.ink; g.lineWidth = 1.6; g.stroke();
        g.restore();
        const pl = T < 0 ? 0 : pulse(t, 5, 1.6, 1);
        text(g, 'маркетплейс', 110, -66 - pl, 9, C.umber);
      }
      if (T < 0) {
        marina = mix(marina, P({ head: [6, -113] }, marina), pulse(t, 6, 2, 2));
      } else {
        marina = mix(marina, P({ hF: [18, -96], head: [6, -115] }, marina),
          E.soft(seg(T, 1.2, 1.6)) * (1 - E.soft(seg(T, 4.0, 4.4))));
      }
      text(g, 'деньги вернули', 30, -128, 8, C.muted);
      fig(g, marina, MX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, MX, 'Марина', T < 0 ? 0.9 : fade);
      sparks(g, 30, -122, seg(T, 1.2, 1.8), 10, 5);
    },
  };
})();
