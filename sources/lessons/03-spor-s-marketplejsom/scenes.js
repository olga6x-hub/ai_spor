// Урок 3 «Спор с маркетплейсом»: пятнадцать сцен.
// Герой Алексей (ink), Вера (эксперт, ink). Робот-ИИ (оранжевый) — только в сценах про промпт и ИИ-чат.
// Load after stick.js: <stick-scene scene="as3-intro" play="view"></stick-scene>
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

  function receipt(g, x, y, k, w) {
    if (k <= 0) { return; }
    const ww = w || 26, h = 40;
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, ww, h, 2); inkFill(g, C.paper, 1.4);
    for (let i = 0; i < 5; i++) ln(g, x + 3, y + 7 + i * 7, x + ww - 3 - (i % 2) * 5, y + 7 + i * 7, 1);
    g.restore();
  }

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

  // робот-пылесос: круглый корпус, крышка, индикатор; sad — «не подошёл»
  function vacuum(g, x, y, k, sad) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    g.beginPath(); g.arc(x, y, 20, 0, Math.PI * 2); inkFill(g, C.paper, 1.6);
    g.beginPath(); g.arc(x, y - 2, 11, 0, Math.PI * 2);
    g.strokeStyle = C.ink; g.lineWidth = 1.1; g.stroke();
    g.beginPath(); g.arc(x + 9, y - 9, 2.5, 0, Math.PI * 2);
    g.fillStyle = sad ? C.soft : C.butter; g.fill();
    // щётка снизу
    ln(g, x - 14, y + 12, x + 14, y + 12, 1, C.soft);
    g.restore();
  }

  // карточка заказа: шапка, строки, блок продавца
  function orderCard(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 66, h = 58;
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 4); inkFill(g, C.paper, 1.5);
    rr(g, x + 7, y + 7, w - 14, 8, 2); inkFill(g, '#efe7df', 1);
    for (let i = 0; i < 3; i++) ln(g, x + 7, y + 22 + i * 8, x + w - 7 - (i % 2) * 9, y + 22 + i * 8, 1.1);
    g.strokeStyle = C.ink; g.lineWidth = 1;
    rr(g, x + 7, y + 45, w - 14, 9, 2); g.stroke();
    text(g, 'продавец', x + w / 2, y + 52, 5.5, C.soft);
    g.restore();
  }

  // ---------- сцены ----------

  SC['as3-intro'] = {
    dur: 7,
    width: 380,
    label: 'Алексей заказал робот-пылесос, курьер привёз коробку, но пылесос не подошёл.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -108;
      let alex = breathe(P({ hF: [12, -60], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const bxK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const vcK = T < 0 ? 0.9 : E.back(seg(T, 2.0, 2.4)) * fade;
      if (T < 0) {
        alex = mix(alex, P({ head: [6, -113] }, alex), pulse(t, 6, 2, 2));
      } else {
        alex = mix(alex, P({ head: [8, -111], hF: [12, -70] }, alex),
          E.soft(seg(T, 2.2, 2.6)) * (1 - E.soft(seg(T, 4.2, 4.6))));
      }
      box(g, 34, -104, bxK);
      vacuum(g, 76, -92, vcK, true);
      tag(g, 34, -60, 74, 'робот-пылесос', bxK, 7.5);
      text(g, 'не подошёл', 76, -128, 8, C.muted);
      fig(g, alex, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Алексей', T < 0 ? 0.9 : fade);
      sparks(g, 76, -112, seg(T, 2.0, 2.6), 10, 5);
    },
  };

  SC['as3-distanciya'] = {
    dur: 7.5,
    width: 380,
    label: 'Дистанционная продажа: покупаешь по карточке, не видя товар, и вправе отказаться.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = -112;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const wK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      browserWin(g, -14, -118, 110, 72, 'карточка', wK);
      if (wK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, wK) * 0.9;
        rr(g, -8, -100, 60, 34, 3); inkFill(g, '#f4f4f4', 1);
        for (let i = 0; i < 3; i++) ln(g, -2, -92 + i * 9, 44, -92 + i * 9, 1.1);
        g.restore();
      }
      const t1 = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      tag(g, 54, -76, 104, 'покупка вслепую', t1, 7.5);
      const t2 = T < 0 ? 0.9 : E.back(seg(T, 2.6, 3.0)) * fade;
      tag(g, 54, -48, 108, 'право отказа', t2, 7.5);
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [26, -100], head: [7, -113] }, vera),
          E.soft(seg(T, 1.4, 1.8)) * (1 - E.soft(seg(T, 4.0, 4.4))));
      }
      text(g, 'дистанционная продажа', 20, -128, 8, C.muted);
      fig(g, vera, VX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, VX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as3-chek'] = {
    dur: 7,
    width: 380,
    label: 'Электронный чек в личном кабинете — подтверждение покупки.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = 108;
      let alex = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const wK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      browserWin(g, -124, -118, 104, 84, 'заказы', wK);
      if (wK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, wK) * 0.9;
        rr(g, -116, -98, 76, 44, 3); inkFill(g, C.butterSoft || '#fdf0e7', 1.1);
        for (let i = 0; i < 4; i++) ln(g, -110, -88 + i * 9, -52 + (i % 2) * 6, -88 + i * 9, 1.1);
        g.restore();
      }
      const t1 = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      tag(g, -70, -40, 100, 'чек подтверждает покупку', t1, 7.5);
      if (T < 0) {
        alex = mix(alex, P({ head: [6, -113] }, alex), pulse(t, 6, 2, 2));
      } else {
        alex = mix(alex, P({ hF: [26, -96], head: [7, -113] }, alex),
          E.soft(seg(T, 1.4, 1.8)) * (1 - E.soft(seg(T, 4.0, 4.4))));
      }
      text(g, 'электронный чек', -70, -128, 8, C.muted);
      fig(g, alex, AX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Алексей', T < 0 ? 0.9 : fade);
    },
  };

  SC['as3-srok7'] = {
    dur: 7.5,
    width: 380,
    label: 'Семь дней на отказ: сохранить товарный вид и упаковку.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = 112;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const vcK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      vacuum(g, -96, -94, vcK, false);
      const bxK = T < 0 ? 0.9 : E.back(seg(T, 1.2, 1.6)) * fade;
      box(g, -30, -104, bxK);
      const t1 = T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade;
      tag(g, -62, -40, 116, 'товарный вид и упаковка', t1, 7.5);
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [26, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 2.0, 2.4)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      text(g, 'семь дней на отказ', -62, -128, 8, C.muted);
      fig(g, vera, VX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, VX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as3-info3'] = {
    dur: 7,
    width: 380,
    label: 'Если не дали письменную памятку о возврате — срок вырастает до трёх месяцев.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = 110;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const bxK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      box(g, -118, -104, bxK);
      // перечёркнутая памятка (нет памятки)
      const noK = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      if (noK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, noK);
        rr(g, -70, -110, 40, 28, 3); inkFill(g, C.paper, 1.4);
        ln(g, -66, -104, -34, -104, 1.1); ln(g, -66, -98, -34, -98, 1.1);
        ln(g, -72, -112, -32, -82, 2, '#b91c1c');
        g.restore();
      }
      const t1 = T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade;
      tag(g, -40, -44, 106, 'срок — три месяца', t1, 7.5);
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [26, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 2.0, 2.4)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      text(g, 'нет памятки — больше времени', -40, -128, 8, C.muted);
      fig(g, vera, VX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, VX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as3-algoritm'] = {
    dur: 8,
    width: 380,
    label: 'Алгоритм: заявить письменно, вернуть товар, дождаться денег.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = 126;
      let vera = breathe(P({ hF: [12, -70], hB: [-4, -52], head: [3, -114] }), t);
      const steps = ['заявить', 'вернуть', 'передать', 'деньги'];
      const xs = [-104, -52, 0, 52];
      const ys = [-52, -66, -80, -94];
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      for (let i = 0; i < 4; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.5 + i * 0.55, 0.85 + i * 0.55)) * fade;
        if (k <= 0) { continue; }
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, xs[i] - 26, ys[i] - 13, 52, 26, 5);
        inkFill(g, i === 3 ? C.butter : C.paper, 1.5);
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

  SC['as3-oformlenie'] = {
    dur: 7.5,
    width: 380,
    label: 'Кнопка возврата — удобно, но письменное заявление со статьёй надёжнее.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = -112;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const btnK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      if (btnK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, btnK);
        rr(g, -2, -116, 92, 26, 6); inkFill(g, C.butter, 1.5);
        text(g, 'вернуть', 44, -98, 8, C.ink);
        g.restore();
      }
      const docK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      claimDoc(g, 60, -116, docK, 0, 0);
      const t1 = T < 0 ? 0.9 : E.back(seg(T, 2.8, 3.2)) * fade;
      tag(g, 30, -40, 110, 'заявление со статьёй надёжнее', t1, 7.5);
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [26, -100], head: [7, -113] }, vera),
          E.soft(seg(T, 2.4, 2.8)) * (1 - E.soft(seg(T, 4.6, 5.0))));
      }
      text(g, 'кнопка или бумага', 30, -128, 8, C.muted);
      fig(g, vera, VX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, VX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as3-prompt'] = {
    dur: 8,
    width: 380,
    label: 'Алексей отправляет промпт роботу, робот выдаёт черновик заявления о возврате.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -128, RX = 40;
      let alex = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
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
        alex = mix(alex, P({ head: [7, -113] }, alex), E.soft(seg(T, 3.2, 3.6)) * (1 - E.soft(seg(T, 5.2, 5.6))));
      } else {
        docK = 0.9;
      }
      claimDoc(g, 96, -116, docK, 0, doneK);
      if (docK > 0.5) text(g, 'черновик заявления', 124, -40, 6, C.muted);
      fig(g, alex, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Алексей', T < 0 ? 0.9 : fade);
      fig(g, bot, RX, 0, { sx: -1, ink: ORG, far: ORG_FAR, bot: { glow: doneK, blink: true, happy: doneK > 0.3 } });
      sparks(g, 108, -122, seg(T, 4.5, 5.1), 10, 5);
    },
  };

  SC['as3-dengi10'] = {
    dur: 7,
    width: 380,
    label: 'Деньги возвращают за десять дней; могут удержать доставку.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = 110;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const coinK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      if (coinK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, coinK);
        g.beginPath(); g.arc(-100, -96, 16, 0, Math.PI * 2); inkFill(g, C.butterSoft || '#fef3c7', 1.6);
        g.beginPath(); g.arc(-100, -96, 8, 0, Math.PI * 2); g.strokeStyle = C.ink; g.lineWidth = 1; g.stroke();
        g.restore();
      }
      const t1 = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      tag(g, -50, -66, 110, 'десять дней', t1, 8);
      const t2 = T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade;
      tag(g, -50, -40, 120, 'доставку могут удержать', t2, 7.5);
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [26, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.2, 1.6)) * (1 - E.soft(seg(T, 4.0, 4.4))));
      }
      text(g, 'возврат денег', -50, -128, 8, C.muted);
      fig(g, vera, VX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, VX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as3-prodavec'] = {
    dur: 7.5,
    width: 380,
    label: 'Требования по недостаткам — продавцу; его данные в карточке заказа.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = -112;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const ocK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      orderCard(g, -6, -116, ocK);
      const t1 = T < 0 ? 0.9 : E.back(seg(T, 2.0, 2.4)) * fade;
      tag(g, 40, -74, 92, 'пишите продавцу', t1, 7.5);
      const t2 = T < 0 ? 0.9 : E.back(seg(T, 2.8, 3.2)) * fade;
      tag(g, 40, -48, 96, 'реквизиты в карточке', t2, 7.5);
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [26, -100], head: [7, -113] }, vera),
          E.soft(seg(T, 1.8, 2.2)) * (1 - E.soft(seg(T, 4.0, 4.4))));
      }
      text(g, 'кому писать', 40, -128, 8, C.muted);
      fig(g, vera, VX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, VX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as3-agregator'] = {
    dur: 7.5,
    width: 380,
    label: 'Площадка отвечает за недостоверную информацию и принятую оплату.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = -110;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const b1 = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      if (b1 > 0) {
        g.save();
        g.globalAlpha = Math.min(1, b1);
        rr(g, -20, -120, 128, 34, 5); inkFill(g, C.paper, 1.5);
        text(g, 'недостоверная информация', 44, -98, 7.5, C.ink);
        g.restore();
      }
      const b2 = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      if (b2 > 0) {
        g.save();
        g.globalAlpha = Math.min(1, b2);
        rr(g, -20, -78, 128, 34, 5); inkFill(g, C.paper, 1.5);
        text(g, 'принятая оплата', 44, -56, 7.5, C.ink);
        g.restore();
      }
      const t1 = T < 0 ? 0.9 : E.back(seg(T, 2.8, 3.2)) * fade;
      tag(g, 44, -30, 96, 'отвечает площадка', t1, 7.5);
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [26, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 0.6, 1.0)) * (1 - E.soft(seg(T, 4.0, 4.4))));
      }
      text(g, 'когда отвечает площадка', 44, -128, 8, C.muted);
      fig(g, vera, VX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, VX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as3-brak'] = {
    dur: 7,
    width: 380,
    label: 'Если товар с браком — правила урока два, контрагент продавец.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = 112;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const vcK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      vacuum(g, -100, -92, vcK, true);
      // перечёркнутый пылесос = брак
      const crK = T < 0 ? 0.9 : E.back(seg(T, 1.2, 1.6)) * fade;
      if (crK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, crK);
        ln(g, -116, -112, -84, -72, 2.2, '#b91c1c');
        ln(g, -84, -112, -116, -72, 2.2, '#b91c1c');
        g.restore();
      }
      const docK = T < 0 ? 0.9 : E.back(seg(T, 2.0, 2.4)) * fade;
      claimDoc(g, 30, -112, docK, 0, 0);
      const t1 = T < 0 ? 0.9 : E.back(seg(T, 3.0, 3.4)) * fade;
      tag(g, -30, -40, 104, 'правила урока два', t1, 7.5);
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [26, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 2.8, 3.2)) * (1 - E.soft(seg(T, 4.6, 5.0))));
      }
      text(g, 'товар с браком', -30, -128, 8, C.muted);
      fig(g, vera, VX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, VX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as3-289'] = {
    dur: 7,
    width: 380,
    label: 'Закон о платформенной экономике для покупателя почти ничего не меняет.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const VX = -110;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const lawK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      if (lawK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, lawK);
        rr(g, -30, -120, 70, 90, 4); inkFill(g, C.paper, 1.5);
        rr(g, -22, -112, 54, 8, 2); inkFill(g, '#efe7df', 1);
        for (let i = 0; i < 6; i++) ln(g, -22, -94 + i * 10, 28 - (i % 2) * 8, -94 + i * 10, 1.1);
        g.restore();
      }
      const t1 = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      tag(g, 46, -88, 96, 'для покупателя', t1, 7.5);
      const t2 = T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade;
      tag(g, 46, -62, 96, 'всё по-старому', t2, 7.5);
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [26, -100], head: [7, -113] }, vera),
          E.soft(seg(T, 1.4, 1.8)) * (1 - E.soft(seg(T, 4.0, 4.4))));
      }
      text(g, 'новый закон', 8, -128, 8, C.muted);
      fig(g, vera, VX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, VX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as3-praktika'] = {
    dur: 7.5,
    width: 380,
    label: 'Практика: открыть ИИ-чат и подставить свой товар в промпт.',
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
      tag(g, 66, -40, 110, 'подставь свой товар', swK, 7.5);
      if (T >= 0) {
        bot = mix(bot, P({ head: [-4, -112], chest: [-1, -90] }, bot),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.2, 3.6))));
      }
      text(g, 'любой ИИ-чат', 66, -128, 8, C.muted);
      fig(g, bot, RX, 0, { sx: 1, ink: ORG, far: ORG_FAR, bot: { blink: true } });
      sparks(g, 66, -48, seg(T, 1.8, 2.4), 10, 5);
    },
  };

  SC['as3-mostik'] = {
    dur: 7,
    width: 380,
    label: 'Алексей вернул деньги; впереди навязанные услуги, ремонт и тест модуля.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118;
      let alex = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const doneK = T < 0 ? 0.9 : seg(T, 0.5, 0.9) * fade;
      // карта с деньгами
      if (doneK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, doneK);
        rr(g, -16, -118, 42, 28, 4); inkFill(g, C.butterSoft || '#fef3c7', 1.5);
        g.strokeStyle = C.ink; g.lineWidth = 1.1;
        ln(g, -10, -104, 20, -104, 1.2); ln(g, -10, -98, 12, -98, 1.2);
        g.restore();
      }
      tickBadge(g, 40, -106, doneK, 8);
      const arK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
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
        text(g, 'услуги и ремонт', 110, -66 - pl, 8, C.umber);
      }
      if (T < 0) {
        alex = mix(alex, P({ head: [6, -113] }, alex), pulse(t, 6, 2, 2));
      } else {
        alex = mix(alex, P({ hF: [18, -96], head: [6, -115] }, alex),
          E.soft(seg(T, 0.5, 0.9)) * (1 - E.soft(seg(T, 3.4, 3.8))));
      }
      text(g, 'деньги вернулись на карту', 40, -128, 8, C.muted);
      fig(g, alex, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Алексей', T < 0 ? 0.9 : fade);
      sparks(g, 40, -112, seg(T, 0.5, 1.1), 10, 5);
    },
  };
})();
