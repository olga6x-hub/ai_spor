// Урок 4 «Навязанная гарантия и ремонт в автосервисе»: пятнадцать сцен.
// Герои Ольга (ноутбук) и Иван (машина), продавец (ink), Вера (эксперт, ink). Робот-ИИ (оранжевый) — только в сценах про промпт и ИИ-чат.
// Load after stick.js: <stick-scene scene="as4-intro" play="view"></stick-scene>
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, fig, inkFill, rr, ln, text, seg, breathe, pulse, bubble, tickBadge, sparks } = R;

  const ORG = '#d97757', ORG_FAR = '#e8b7a3';
  const INK = C.ink, INK_FAR = C.far;
  const AMBER = C.amber || '#b45309';

  // ---------- общие пропы ----------

  function nameBadge(g, x, name, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x - 17, -11, 34, 11, 3); inkFill(g, C.paper, 1.2);
    text(g, name, x, -2.8, 6, C.ink);
    g.restore();
  }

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

  function tag(g, cx, cy, w, s, k, size) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, cx - w / 2, cy - 9, w, 18, 4); inkFill(g, C.paper, 1.4);
    text(g, s, cx, cy + (size || 7) * 0.35, size || 7, C.ink);
    g.restore();
  }

  function receipt(g, x, y, k, w) {
    if (k <= 0) { return; }
    const ww = w || 26, h = 40;
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, ww, h, 2); inkFill(g, C.paper, 1.4);
    for (let i = 0; i < 5; i++) ln(g, x + 3, y + 7 + i * 7, x + ww - 3 - (i % 2) * 5, y + 7 + i * 7, 1);
    g.restore();
  }

  // ноутбук: основание и экран
  function laptop(g, x, y, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y + 10, 40, 5, 1.5); inkFill(g, C.paper, 1.3);
    rr(g, x, y - 22, 40, 30, 3); inkFill(g, C.paper, 1.4);
    rr(g, x + 4, y - 18, 32, 22, 2); inkFill(g, '#f4f4f4', 1);
    g.restore();
  }

  // автомобиль (вид сбоку)
  function car(g, x, y, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, 66, 26, 6); inkFill(g, C.paper, 1.5);
    rr(g, x + 12, y - 14, 26, 14, 5); inkFill(g, C.paper, 1.4);
    g.strokeStyle = C.ink; g.lineWidth = 1.4;
    g.beginPath(); g.arc(x + 14, y + 26, 7, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(x + 50, y + 26, 7, 0, Math.PI * 2); g.stroke();
    g.restore();
  }

  // ---------- сцены ----------

  SC['as4-intro'] = {
    dur: 7,
    width: 380,
    label: 'Двое героев и две темы: Ольге навязали гарантию, Ивану плохо отремонтировали машину.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const OX = -110, IX = 110;
      let olga = breathe(P({ hF: [12, -60], hB: [-4, -52], head: [3, -114] }), t);
      let ivan = breathe(P({ hF: [12, -60], hB: [-4, -52], head: [-3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const lpK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const crK = T < 0 ? 0.9 : E.back(seg(T, 1.3, 1.7)) * fade;
      if (T < 0) {
        olga = mix(olga, P({ head: [6, -113] }, olga), pulse(t, 6, 2, 2));
      }
      laptop(g, -138, -100, lpK);
      car(g, 78, -104, crK);
      text(g, 'две темы', 0, -128, 8, C.muted);
      fig(g, olga, OX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, OX, 'Ольга', T < 0 ? 0.9 : fade);
      fig(g, ivan, IX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, IX, 'Иван', T < 0 ? 0.9 : fade);
      sparks(g, -138, -128, seg(T, 0.4, 1.0), 10, 5);
      sparks(g, 108, -124, seg(T, 1.3, 1.9), 10, 5);
    },
  };

  SC['as4-olga'] = {
    dur: 7.5,
    width: 380,
    label: 'Ольга покупает ноутбук, а продавец навязывает дополнительную гарантию.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const OX = -120, SX = 112;
      let olga = breathe(P({ hF: [16, -82], hB: [-4, -52], head: [4, -114] }), t);
      let seller = breathe(P({ hF: [20, -86], hB: [-4, -52], head: [-4, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const lpK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      const rcK = T < 0 ? 0.9 : E.back(seg(T, 1.3, 1.7)) * fade;
      let sayK = 0;
      if (T < 0) {
        olga = mix(olga, P({ head: [6, -113] }, olga), pulse(t, 6, 2, 2));
      } else {
        sayK = E.back(seg(T, 2.0, 2.3)) * (1 - seg(T, 5.2, 5.5)) * fade;
        seller = mix(seller, P({ hF: [30, -100], head: [-7, -113] }, seller),
          E.soft(seg(T, 1.4, 1.8)) * (1 - E.soft(seg(T, 4.0, 4.4))));
        olga = mix(olga, P({ head: [8, -111], hF: [12, -70] }, olga),
          E.soft(seg(T, 2.2, 2.6)) * (1 - E.soft(seg(T, 5.4, 5.8))));
      }
      laptop(g, -58, -108, lpK);
      receipt(g, 22, -112, rcK, 26);
      fig(g, olga, OX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, OX, 'Ольга', T < 0 ? 0.9 : fade);
      fig(g, seller, SX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, SX, 'продавец', T < 0 ? 0.9 : fade);
      bubble(g, -10, -114, 'без гарантии не продаём', sayK, { tail: 44, size: 8 });
    },
  };

  SC['as4-navyazyvanie'] = {
    dur: 7,
    width: 380,
    label: 'Навязывание: покупка одного товара в связке с услугой, на которую нет согласия.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = 112;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const lpK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      laptop(g, -112, -100, lpK);
      // гарантия, «привязанная» к ноутбуку
      const grK = T < 0 ? 0.9 : E.back(seg(T, 1.2, 1.6)) * fade;
      if (grK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, grK);
        rr(g, -76, -120, 44, 20, 4); inkFill(g, C.paper, 1.4);
        text(g, 'гарантия', -54, -105, 7, C.ink);
        g.restore();
      }
      // цепочка-связка
      const lnK = T < 0 ? 0.9 : E.back(seg(T, 1.8, 2.2)) * fade;
      if (lnK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, lnK) * 0.8;
        ln(g, -80, -104, -52, -104, 1.6);
        g.restore();
      }
      const t1 = T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade;
      tag(g, -30, -40, 108, 'услуга без согласия', t1, 7.5);
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [26, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 2.2, 2.6)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      text(g, 'обусловливание', -30, -128, 8, C.muted);
      fig(g, vera, VX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, VX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as4-nichtozhno'] = {
    dur: 7,
    width: 380,
    label: 'Недопустимое условие ничтожно — деньги за навязанную услугу возвращают.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = -110;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const docK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      claimDoc(g, -16, -116, docK, 0, 0);
      // перечёркнутое условие
      const crK = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      if (crK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, crK);
        ln(g, -12, -80, 40, -46, 2.2, '#b91c1c');
        g.restore();
      }
      const t1 = T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade;
      tag(g, 66, -84, 76, 'ничтожно', t1, 8);
      const t2 = T < 0 ? 0.9 : E.back(seg(T, 3.2, 3.6)) * fade;
      tag(g, 66, -58, 100, 'деньги возвращают', t2, 7.5);
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [26, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 2.2, 2.6)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      text(g, 'условие ничтожно', 66, -128, 8, C.muted);
      fig(g, vera, VX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, VX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as4-algoritm-olga'] = {
    dur: 8,
    width: 380,
    label: 'Алгоритм Ольги: убедиться, потребовать возврат, сослаться на статью, дождаться денег.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = 126;
      let vera = breathe(P({ hF: [12, -70], hB: [-4, -52], head: [3, -114] }), t);
      const steps = ['убедиться', 'потребовать', 'сослаться', 'деньги'];
      const xs = [-104, -52, 0, 52];
      const ys = [-52, -66, -80, -94];
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      for (let i = 0; i < 4; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.5 + i * 0.55, 0.85 + i * 0.55)) * fade;
        if (k <= 0) { continue; }
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, xs[i] - 30, ys[i] - 13, 60, 26, 5);
        inkFill(g, i === 3 ? C.butter : C.paper, 1.5);
        text(g, steps[i], xs[i], ys[i] + 3, 7, C.ink);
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

  SC['as4-prompt'] = {
    dur: 8,
    width: 380,
    label: 'Ольга отправляет промпт роботу, робот выдаёт черновик претензии о навязанной гарантии.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const OX = -128, RX = 40;
      let olga = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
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
        olga = mix(olga, P({ head: [7, -113] }, olga), E.soft(seg(T, 3.2, 3.6)) * (1 - E.soft(seg(T, 5.2, 5.6))));
      } else {
        docK = 0.9;
      }
      claimDoc(g, 96, -116, docK, 0, doneK);
      if (docK > 0.5) text(g, 'черновик претензии', 124, -40, 6, C.muted);
      fig(g, olga, OX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, OX, 'Ольга', T < 0 ? 0.9 : fade);
      fig(g, bot, RX, 0, { sx: -1, ink: ORG, far: ORG_FAR, bot: { glow: doneK, blink: true, happy: doneK > 0.3 } });
      sparks(g, 108, -122, seg(T, 4.5, 5.1), 10, 5);
    },
  };

  SC['as4-vozvrat10'] = {
    dur: 7,
    width: 380,
    label: 'Возврат за десять дней; в чеке выделяют навязанную услугу отдельной строкой.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = 110;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const rcK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      receipt(g, -118, -108, rcK, 34);
      // выделенная строка
      const hlK = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      if (hlK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, hlK) * 0.9;
        rr(g, -112, -96, 26, 6, 2); inkFill(g, C.butter, 1);
        g.restore();
      }
      const t1 = T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade;
      tag(g, -60, -52, 104, 'десять дней', t1, 8);
      const t2 = T < 0 ? 0.9 : E.back(seg(T, 3.0, 3.4)) * fade;
      tag(g, -60, -26, 118, 'услуга отдельной строкой', t2, 7.5);
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [26, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 2.0, 2.4)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      text(g, 'возврат денег', -60, -128, 8, C.muted);
      fig(g, vera, VX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, VX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as4-ivan'] = {
    dur: 7,
    width: 380,
    label: 'Иван сдал машину в автосервис: срок сорвали, ремонт сделали плохо.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const IX = -108;
      let ivan = breathe(P({ hF: [12, -60], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const crK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      car(g, 40, -104, crK);
      // стук-волна над машиной
      const wvK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      if (wvK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, wvK);
        g.strokeStyle = C.ink; g.lineWidth = 1.2;
        g.beginPath();
        g.moveTo(46, -96); g.lineTo(58, -92); g.lineTo(70, -96); g.lineTo(82, -92);
        g.stroke();
        g.restore();
      }
      const t1 = T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade;
      tag(g, 40, -56, 116, 'срок сорвали, ремонт плохой', t1, 7.5);
      if (T < 0) {
        ivan = mix(ivan, P({ head: [6, -113] }, ivan), pulse(t, 6, 2, 2));
      } else {
        ivan = mix(ivan, P({ head: [8, -111], hF: [12, -70] }, ivan),
          E.soft(seg(T, 2.2, 2.6)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      text(g, 'автосервис', 40, -128, 8, C.muted);
      fig(g, ivan, IX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, IX, 'Иван', T < 0 ? 0.9 : fade);
    },
  };

  SC['as4-dokumenty'] = {
    dur: 7.5,
    width: 380,
    label: 'Документы Ивана: заказ-наряд, акт приёма-передачи, чек о предоплате.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const IX = -116;
      let ivan = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const docs = ['заказ-наряд', 'акт приёма', 'чек'];
      const ys = [-116, -82, -48];
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.4 + i * 0.6, 0.75 + i * 0.6)) * fade;
        if (k <= 0) { continue; }
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, -8, ys[i], 44, 30, 3); inkFill(g, C.paper, 1.5);
        for (let j = 0; j < 3; j++) ln(g, -2, ys[i] + 7 + j * 7, 30 - (j % 2) * 6, ys[i] + 7 + j * 7, 1);
        g.restore();
        text(g, docs[i], 60, ys[i] + 16, 7, C.ink, 'left');
      }
      if (T < 0) {
        ivan = mix(ivan, P({ head: [6, -113] }, ivan), pulse(t, 6, 2, 2));
      } else {
        ivan = mix(ivan, P({ hF: [26, -96], head: [7, -113] }, ivan),
          E.soft(seg(T, 0.8, 1.2)) * (1 - E.soft(seg(T, 3.8, 4.2))));
      }
      text(g, 'три доказательства', 30, -128, 8, C.muted);
      fig(g, ivan, IX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, IX, 'Иван', T < 0 ? 0.9 : fade);
    },
  };

  SC['as4-usluga4'] = {
    dur: 7,
    width: 380,
    label: 'Исполнитель обязан оказать услугу надлежащего качества.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = 112;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const crK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      car(g, -120, -104, crK);
      const doneK = T < 0 ? 0.9 : seg(T, 1.6, 2.0) * fade;
      tickBadge(g, -78, -118, doneK, 9);
      const t1 = T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade;
      tag(g, -70, -52, 120, 'ремонт — как договаривались', t1, 7.5);
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [26, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 2.0, 2.4)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      text(g, 'услуга надлежащего качества', -70, -128, 8, C.muted);
      fig(g, vera, VX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, VX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, -78, -124, seg(T, 1.6, 2.2), 10, 5);
    },
  };

  SC['as4-srok28'] = {
    dur: 7,
    width: 380,
    label: 'Сорвали срок — неустойка три процента в день.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = -110;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      // часы
      const clK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      if (clK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, clK);
        g.beginPath(); g.arc(50, -96, 20, 0, Math.PI * 2); inkFill(g, C.paper, 1.6);
        ln(g, 50, -96, 50, -108, 1.4); ln(g, 50, -96, 58, -94, 1.4);
        g.restore();
      }
      const t1 = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      tag(g, 50, -52, 110, 'три процента в день', t1, 8);
      const t2 = T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade;
      tag(g, 50, -26, 122, 'тянут со сроками — неустойка', t2, 7.5);
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [26, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.4, 1.8)) * (1 - E.soft(seg(T, 4.0, 4.4))));
      }
      text(g, 'нарушение сроков', 50, -128, 8, C.muted);
      fig(g, vera, VX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, VX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as4-nedostatki29'] = {
    dur: 7,
    width: 380,
    label: 'Недостатки услуги: экспертизу при споре оплачивает исполнитель.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = 112;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const crK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      car(g, -124, -104, crK);
      // лупа-экспертиза
      const magK = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      if (magK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, magK);
        g.beginPath(); g.arc(-80, -86, 10, 0, Math.PI * 2);
        g.strokeStyle = C.ink; g.lineWidth = 1.6; g.stroke();
        ln(g, -72, -78, -65, -71, 1.8);
        g.restore();
      }
      const t1 = T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade;
      tag(g, -50, -50, 122, 'экспертизу платит исполнитель', t1, 7.5);
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [26, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 2.2, 2.6)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      text(g, 'недостатки услуги', -50, -128, 8, C.muted);
      fig(g, vera, VX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, VX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as4-algoritm-ivan'] = {
    dur: 8,
    width: 380,
    label: 'Алгоритм Ивана: заявить, выбрать требование, передать на проверку, посчитать неустойку.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = 126;
      let vera = breathe(P({ hF: [12, -70], hB: [-4, -52], head: [3, -114] }), t);
      const steps = ['заявить', 'выбрать', 'передать', 'неустойка'];
      const xs = [-104, -52, 0, 52];
      const ys = [-52, -66, -80, -94];
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      for (let i = 0; i < 4; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.5 + i * 0.55, 0.85 + i * 0.55)) * fade;
        if (k <= 0) { continue; }
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, xs[i] - 27, ys[i] - 13, 54, 26, 5);
        inkFill(g, i === 3 ? C.butter : C.paper, 1.5);
        text(g, steps[i], xs[i], ys[i] + 3, 7, C.ink);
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

  SC['as4-praktika'] = {
    dur: 7.5,
    width: 380,
    label: 'Практика: два промпта — под навязанную услугу или под ремонт, в ИИ-чате.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const RX = -112;
      let bot = breathe(P({ hF: [8, -56], hB: [-4, -50], head: [2, -116] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const wK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      if (wK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, wK);
        rr(g, -6, -118, 132, 88, 5); inkFill(g, C.paper, 1.5);
        g.fillStyle = '#efe7df'; g.fillRect(-4.5, -116.5, 129, 12);
        g.strokeStyle = C.ink; g.lineWidth = 1.1; g.strokeRect(-4.5, -116.5, 129, 12);
        text(g, 'ИИ-чат', 66, -110.5, 6.5, C.soft);
        rr(g, 2, -100, 70, 14, 4); inkFill(g, '#f4f4f4', 1.1);
        rr(g, 42, -82, 78, 14, 4); inkFill(g, C.butterSoft || '#fdf0e7', 1.1);
        g.restore();
      }
      const swK = T < 0 ? 0.9 : E.back(seg(T, 1.8, 2.2)) * fade;
      tag(g, 66, -40, 118, 'два промпта — под свою ситуацию', swK, 7.5);
      if (T >= 0) {
        bot = mix(bot, P({ head: [-4, -112], chest: [-1, -90] }, bot),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.2, 3.6))));
      }
      text(g, 'любой ИИ-чат', 66, -128, 8, C.muted);
      fig(g, bot, RX, 0, { sx: 1, ink: ORG, far: ORG_FAR, bot: { blink: true } });
      sparks(g, 66, -48, seg(T, 1.8, 2.4), 10, 5);
    },
  };

  SC['as4-mostik'] = {
    dur: 7,
    width: 380,
    label: 'Обе истории закончились хорошо; впереди тест модуля.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const OX = -100, IX = 60;
      let olga = breathe(P({ hF: [12, -60], hB: [-4, -52], head: [3, -114] }), t);
      let ivan = breathe(P({ hF: [12, -60], hB: [-4, -52], head: [-3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const doneK = T < 0 ? 0.9 : seg(T, 0.5, 0.9) * fade;
      tickBadge(g, -118, -116, doneK, 8);
      tickBadge(g, 42, -116, doneK, 8);
      const arK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      if (arK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, arK);
        g.setLineDash([4, 4]);
        ln(g, 118, -100, 118, -60, 1.6);
        g.setLineDash([]);
        g.beginPath(); g.moveTo(118, -60); g.lineTo(113, -70); g.moveTo(118, -60); g.lineTo(123, -70);
        g.strokeStyle = C.ink; g.lineWidth = 1.6; g.stroke();
        g.restore();
        const pl = T < 0 ? 0 : pulse(t, 5, 1.6, 1);
        text(g, 'тест модуля', 118, -52 - pl, 9, C.umber);
      }
      if (T < 0) {
        olga = mix(olga, P({ head: [6, -113] }, olga), pulse(t, 6, 2, 2));
      }
      text(g, 'две истории закрыты', 0, -128, 8, C.muted);
      fig(g, olga, OX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, OX, 'Ольга', T < 0 ? 0.9 : fade);
      fig(g, ivan, IX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, IX, 'Иван', T < 0 ? 0.9 : fade);
      sparks(g, -118, -122, seg(T, 0.5, 1.1), 10, 5);
      sparks(g, 42, -122, seg(T, 0.5, 1.1), 10, 5);
    },
  };
})();
