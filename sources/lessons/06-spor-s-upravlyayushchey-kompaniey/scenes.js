// Урок 6 «Спор с управляющей компанией»: шестнадцать сцен.
// Ведущие: Вера (эксперт, ink) и Максим (вопрошатель, ink). Герой — Николай.
// ИИ — оранжевый робот (только в сценах про договор и промпт).
// Load after stick.js: <stick-scene scene="as6-intro" play="view"></stick-scene>
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, fig, inkFill, rr, ln, text, seg, breathe, pulse, bubble, tickBadge, sparks } = R;

  const ORG = '#d97757', ORG_FAR = '#e8b7a3';            // робот-ИИ
  const INK = C.ink, INK_FAR = C.far;                    // люди — только чернильные
  const AMBER = C.amber || '#b45309';

  // единый стандарт курса: бейдж с именем у ног ведущего
  function nameBadge(g, x, name, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x - 17, -11, 34, 11, 3); inkFill(g, C.paper, 1.2);
    text(g, name, x, -2.8, 6, C.ink);
    g.restore();
  }

  // ---------- пропы урока 6 ----------

  // квитанция ЖКХ: шапка, строки, подсвеченная строка
  function receiptDoc(g, x, y, k, hotK) {
    if (k <= 0) { return; }
    const w = 58, h = 72;
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 3); inkFill(g, C.paper, 1.5);
    rr(g, x + 8, y + 7, w - 16, 7, 2); inkFill(g, '#efe7df', 1);
    for (let i = 0; i < 4; i++) ln(g, x + 7, y + 20 + i * 10, x + w - 7 - (i % 2) * 8, y + 20 + i * 10, 1.1);
    if (hotK > 0) {
      g.globalAlpha = Math.min(1, k) * 0.9 * Math.min(1, hotK);
      rr(g, x + 5, y + 38, w - 10, 12, 2); inkFill(g, C.butterSoft || '#fdf0e7', 1);
      g.globalAlpha = Math.min(1, k);
      text(g, 'содержание', x + w / 2, y + 45.5, 6, C.ink);
    }
    g.restore();
  }

  // договор управления: заголовок и строки
  function contractDoc(g, x, y, k, lit) {
    if (k <= 0) { return; }
    const w = 58, h = 72;
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 3); inkFill(g, C.paper, 1.5);
    rr(g, x + 8, y + 7, w - 16, 8, 2); inkFill(g, '#efe7df', 1);
    text(g, 'договор', x + w / 2, y + 12, 6, C.soft);
    for (let i = 0; i < 4; i++) ln(g, x + 7, y + 22 + i * 10, x + w - 7 - (i % 2) * 8, y + 22 + i * 10, 1.1);
    g.restore();
  }

  // дом (подъезд) с крышей; leakK — капля с крыши
  function houseIcon(g, x, y, k, leakK) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    g.strokeStyle = C.ink; g.lineWidth = 1.5;
    g.strokeRect(x, y, 52, 34);
    g.beginPath(); g.moveTo(x - 8, y); g.lineTo(x + 26, y - 22); g.lineTo(x + 60, y); g.stroke();
    g.strokeRect(x + 22, y + 18, 9, 16);
    g.strokeRect(x + 8, y + 6, 8, 8);
    g.strokeRect(x + 36, y + 6, 8, 8);
    if (leakK > 0) {
      g.globalAlpha = Math.min(1, k) * Math.min(1, leakK);
      g.beginPath(); g.arc(x + 40, y - 7, 2.6, 0, Math.PI * 2);
      g.fillStyle = C.sky; g.fill();
      g.strokeStyle = C.ink; g.lineWidth = 1; g.stroke();
    }
    g.restore();
  }

  // лист претензии (общий документ с печатью и галочкой)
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

  // плашка с красным крестом
  function crossTag(g, cx, cy, w, s, k, size) {
    tag(g, cx, cy, w, s, k, size);
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    ln(g, cx - w / 2 + 3, cy - 8, cx + w / 2 - 3, cy + 8, 2.2, '#b91c1c');
    ln(g, cx + w / 2 - 3, cy - 8, cx - w / 2 + 3, cy + 8, 2.2, '#b91c1c');
    g.restore();
  }

  // окно-браузер ИИ-чата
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

  // смартфон
  function phoneIcon(g, x, y, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    const w = 24, h = 40;
    rr(g, x - w / 2, y - h / 2, w, h, 5); inkFill(g, C.paper, 1.4);
    rr(g, x - w / 2 + 3, y - h / 2 + 5, w - 6, h - 16, 2); inkFill(g, '#f4f4f4', 1);
    g.restore();
  }

  // камера (фотофиксация)
  function photoIcon(g, x, y, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    const w = 34, h = 24;
    rr(g, x - w / 2, y - h / 2, w, h, 3); inkFill(g, C.paper, 1.4);
    g.beginPath(); g.arc(x, y, 5, 0, Math.PI * 2);
    g.strokeStyle = C.ink; g.lineWidth = 1.2; g.stroke();
    ln(g, x - w / 2 + 6, y - h / 2 + 4, x + 2, y - h / 2 + 4, 1.2);
    g.restore();
  }

  // позы
  function veraPose(t) { return breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t); }
  function maxPose(t) { return breathe(P({ hF: [10, -58], hB: [-4, -50], head: [-3, -114] }), t); }
  function nikoPose(t) { return breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t); }

  // ---------- сцены ----------

  SC['as6-intro'] = {
    dur: 7,
    width: 380,
    label: 'Вера и Максим представляются; на столе квитанция и договор управления.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -105, MX = 105;
      let vera = veraPose(t);
      let max = maxPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        const talkV = seg(T, 0.3, 0.6) * (1 - seg(T, 2.0, 2.3));
        const mV = Math.abs(Math.sin(T * 10)) * 1.4 * talkV;
        vera = Object.assign({}, vera, { head: [vera.head[0] + mV * 0.4, vera.head[1] - mV] });
        max = mix(max, P({ head: [-6, -113] }, max), E.soft(seg(T, 2.2, 2.6)) * (1 - E.soft(seg(T, 4.0, 4.4))));
      }
      receiptDoc(g, -48, -116, T < 0 ? 0.9 : E.back(seg(T, 0.5, 0.9)) * fade, 0.9);
      contractDoc(g, 20, -116, T < 0 ? 0.9 : E.back(seg(T, 1.2, 1.6)) * fade, 0);
      text(g, 'спор с управляющей компанией', 0, -128, 7.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      fig(g, max, MX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : fade);
      bubble(g, -24, -114, 'компания не работает', T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.6)) * (1 - seg(T, 2.6, 2.9)) * fade, { tail: -30, size: 8 });
    },
  };

  SC['as6-istoriya'] = {
    dur: 7.5,
    width: 380,
    label: 'Николай: грязный подъезд, протекающая крыша и заявки, на которые не отвечают.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const NX = -116;
      let niko = nikoPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const hK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const leakK = T < 0 ? 0.6 : 0.55 + 0.45 * Math.sin(t * 3);
      const phK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      if (T < 0) {
        niko = mix(niko, P({ head: [6, -113] }, niko), pulse(t, 6, 2, 2));
      } else {
        niko = mix(niko, P({ hF: [40, -100], head: [10, -116], hB: [-4, -54] }, niko),
          E.soft(seg(T, 0.8, 1.3)) * (1 - E.soft(seg(T, 3.2, 3.6))));
      }
      houseIcon(g, 8, -96, hK, leakK);
      phoneIcon(g, 96, -78, phK);
      tag(g, 20, -44, 96, 'ответ: «принято, ждите»', T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade, 7);
      text(g, 'крыша течёт, подъезд грязный', 0, -128, 7.5, C.muted);
      fig(g, niko, NX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, NX, 'Николай', T < 0 ? 0.9 : fade);
    },
  };

  SC['as6-oshibka'] = {
    dur: 7,
    width: 380,
    label: 'Николай перестал платить — и сам стал должником с пенями.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const NX = -116;
      let niko = nikoPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const recK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      if (T < 0) {
        niko = mix(niko, P({ head: [6, -113] }, niko), pulse(t, 6, 2, 2));
      } else {
        niko = mix(niko, P({ hF: [40, -100], head: [10, -116], hB: [-4, -54] }, niko),
          E.soft(seg(T, 0.8, 1.2)) * (1 - E.soft(seg(T, 3.6, 4.0))));
      }
      receiptDoc(g, -40, -116, recK, 0);
      const crossK = T < 0 ? 0.9 : seg(T, 1.2, 1.6) * fade;
      if (crossK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, crossK);
        ln(g, -44, -118, -2, -42, 2.4, '#b91c1c');
        ln(g, -2, -118, -44, -42, 2.4, '#b91c1c');
        g.restore();
      }
      crossTag(g, 60, -96, 88, 'не буду платить', T < 0 ? 0.9 : E.back(seg(T, 1.0, 1.4)) * fade, 7.5);
      tag(g, 60, -52, 96, 'стал должником', T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade, 7.5);
      text(g, 'не платить — ошибка', 0, -128, 7.5, C.muted);
      fig(g, niko, NX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, NX, 'Николай', T < 0 ? 0.9 : fade);
    },
  };

  SC['as6-dolg'] = {
    dur: 7,
    width: 380,
    label: 'Если долг уже копится: возобновить платежи и вести спор отдельно от долга.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [40, -100], head: [10, -116], hB: [-4, -54] }, vera),
          E.soft(seg(T, 0.6, 1.0)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      // два трека: оплата и спор
      const payK = T < 0 ? 0.9 : E.back(seg(T, 0.5, 0.9)) * fade;
      const disK = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      tag(g, -24, -100, 88, 'платежи — обязанность', payK, 7);
      tag(g, -24, -72, 76, 'спор — отдельно', disK, 7);
      const doneK = T < 0 ? 0 : seg(T, 2.6, 3.0) * fade;
      tickBadge(g, 40, -40, doneK, 9);
      tag(g, 62, -40, 76, 'исправный плательщик', T < 0 ? 0.9 : E.back(seg(T, 2.8, 3.2)) * fade, 7);
      text(g, 'долг и спор — разные треки', 0, -128, 7.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as6-norma'] = {
    dur: 7.5,
    width: 380,
    label: 'Договор управления: что компания обязана делать по закону.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const cK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 4.2, 4.6))));
      }
      contractDoc(g, -44, -116, cK, 0);
      const duties = ['уборка подъездов', 'освещение', 'ремонт крыши'];
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 1.2 + i * 0.6, 1.55 + i * 0.6)) * fade;
        if (k <= 0) { continue; }
        const cy = -100 + i * 24;
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, 22, cy - 10, 98, 20, 4); inkFill(g, C.paper, 1.4);
        text(g, duties[i], 70, cy + 3, 7, C.ink);
        g.restore();
        tickBadge(g, 118, cy - 10, T < 0 ? 0.9 : seg(T, 1.5 + i * 0.6, 1.8 + i * 0.6) * fade, 7);
      }
      text(g, 'обязанности компании', 0, -128, 7.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as6-dogovor'] = {
    dur: 7,
    width: 380,
    label: 'Где взять договор управления и минимальный перечень работ.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const cK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [40, -100], head: [10, -116], hB: [-4, -54] }, vera),
          E.soft(seg(T, 0.8, 1.2)) * (1 - E.soft(seg(T, 3.6, 4.0))));
      }
      contractDoc(g, -48, -116, cK, 0);
      tag(g, 34, -100, 84, 'у компании', T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade, 7);
      tag(g, 34, -74, 84, 'в ГИС ЖКХ', T < 0 ? 0.9 : E.back(seg(T, 2.0, 2.4)) * fade, 7);
      tag(g, 34, -48, 92, 'минимальный перечень', T < 0 ? 0.9 : E.back(seg(T, 2.6, 3.0)) * fade, 7);
      text(g, 'договор — ваше оружие', 0, -128, 7.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as6-primer'] = {
    dur: 8,
    width: 380,
    label: 'ИИ выделяет из договора перечень обязанностей компании.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const RX = 44;
      let bot = breathe(P({ hF: [8, -56], hB: [-4, -50], head: [2, -116] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const cK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      let outK = 0, doneK = 0;
      if (T < 0) {
        bot = mix(bot, P({ head: [-4, -114] }, bot), pulse(t, 6, 2, 2));
        outK = 0.9;
      } else {
        bot = mix(bot, P({ head: [-4, -112], chest: [-1, -90] }, bot),
          E.soft(seg(T, 0.9, 1.3)) * (1 - E.soft(seg(T, 2.4, 2.8))));
        outK = seg(T, 2.4, 3.0) * fade;
        doneK = seg(T, 3.6, 4.0) * fade;
      }
      contractDoc(g, -148, -116, cK, 0);
      // выданный список обязанностей
      if (outK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, outK);
        rr(g, 66, -116, 54, 60, 4); inkFill(g, C.paper, 1.4);
        const items = ['уборка', 'освещение', 'крыша'];
        for (let i = 0; i < 3; i++) {
          text(g, items[i], 92, -102 + i * 16, 6.5, C.ink);
          g.strokeStyle = C.ink; g.lineWidth = 1.1;
          g.strokeRect(74, -107 + i * 16, 7, 7);
        }
        g.restore();
      }
      tickBadge(g, 118, -122, doneK, 8);
      fig(g, bot, RX, 0, { sx: -1, ink: ORG, far: ORG_FAR, bot: { glow: doneK, blink: true, happy: doneK > 0.3 } });
      sparks(g, 92, -124, seg(T, 3.6, 4.2), 10, 5);
    },
  };

  SC['as6-algoritm'] = {
    dur: 8,
    width: 380,
    label: 'Схема четырёх шагов: фиксация, претензия, жалоба, смена компании.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const MX = 126;
      let max = maxPose(t);
      const steps = ['фиксация', 'претензия', 'жалоба', 'смена'];
      const xs = [-84, -28, 28, 84];
      const ys = [-52, -66, -80, -94];
      if (T >= 0) {
        const at = [2.7, 3.4, 4.1, 4.8];
        let lift = 0;
        for (let i = 0; i < 4; i++) {
          const p = (T - at[i]) / 0.6;
          if (p > 0 && p < 1) { lift = Math.max(lift, Math.sin(Math.PI * p)); }
        }
        max = mix(max, P({ hF: [26, -104], head: [-6, -115] }, max), lift * 0.9);
      }
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      if (T < 0 || T > 0.4) {
        g.save();
        g.globalAlpha = 0.5 * fade;
        g.setLineDash([3, 4]);
        ln(g, xs[0] - 22, ys[0] + 16, xs[3] + 22, ys[3] + 16, 1);
        g.setLineDash([]);
        g.restore();
      }
      for (let i = 0; i < 4; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.5 + i * 0.55, 0.85 + i * 0.55)) * fade;
        if (k <= 0) { continue; }
        const active = T >= 0 && T > 2.7 + i * 0.7 && T < 3.4 + i * 0.7;
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, xs[i] - 33, ys[i] - 13, 66, 26, 5);
        inkFill(g, active ? C.butter : C.paper, 1.5);
        text(g, steps[i], xs[i], ys[i] + 3, 7.5, C.ink);
        g.restore();
      }
      const doneK = T < 0 ? 0 : seg(T, 5.4, 5.8) * fade;
      tickBadge(g, xs[3] + 40, ys[3] - 14, doneK, 9);
      text(g, 'алгоритм спора с компанией', 0, -128, 8, C.muted);
      fig(g, max, MX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : fade);
      sparks(g, xs[3] + 40, ys[3] - 20, seg(T, 5.4, 6.0), 10, 5);
    },
  };

  SC['as6-fiksatsiya'] = {
    dur: 7.5,
    width: 380,
    label: 'Фиксация бездействия: фото с датой, письменные заявки, акт о протечке.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const NX = -116;
      let niko = nikoPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      if (T < 0) {
        niko = mix(niko, P({ head: [6, -113] }, niko), pulse(t, 6, 2, 2));
      } else {
        niko = mix(niko, P({ hF: [40, -100], head: [10, -116], hB: [-4, -54] }, niko),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      photoIcon(g, -50, -104, T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade);
      claimDoc(g, 8, -116, T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade, 0, 0);
      tag(g, 40, -40, 96, 'дата, номер, суть', T < 0 ? 0.9 : E.back(seg(T, 2.6, 3.0)) * fade, 7);
      text(g, 'фиксация бездействия', 0, -128, 7.5, C.muted);
      fig(g, niko, NX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, NX, 'Николай', T < 0 ? 0.9 : fade);
    },
  };

  SC['as6-prompt'] = {
    dur: 8,
    width: 380,
    label: 'Робот в ИИ-чате печатает претензию в управляющую компанию по промпту.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const RX = 70;
      let bot = breathe(P({ hF: [8, -56], hB: [-4, -50], head: [2, -116] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const wK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      let docK = 0, doneK = 0;
      if (T < 0) {
        bot = mix(bot, P({ head: [-4, -114] }, bot), pulse(t, 6, 2, 2));
        docK = 0.9;
      } else {
        bot = mix(bot, P({ head: [-4, -112], chest: [-1, -90] }, bot),
          E.soft(seg(T, 0.8, 1.2)) * (1 - E.soft(seg(T, 2.4, 2.8))));
        docK = seg(T, 2.6, 3.2) * fade;
        doneK = seg(T, 3.6, 4.0) * fade;
      }
      browserWin(g, -148, -112, 104, 78, 'ИИ-чат', wK);
      if (wK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, wK) * 0.9;
        for (let i = 0; i < 3; i++) ln(g, -140, -92 + i * 11, -94 + (i % 2) * 8, -92 + i * 11, 1.1);
        rr(g, -136, -78, 66, 12, 5); inkFill(g, C.butterSoft || '#fdf0e7', 1.1);
        g.restore();
      }
      claimDoc(g, 44, -116, docK, 0, doneK);
      if (docK > 0.5) text(g, 'претензия готова', 60, -32, 6, C.muted);
      fig(g, bot, RX, 0, { sx: -1, ink: ORG, far: ORG_FAR, bot: { glow: doneK, blink: true, happy: doneK > 0.3 } });
      sparks(g, 56, -122, seg(T, 3.6, 4.2), 10, 5);
    },
  };

  SC['as6-check'] = {
    dur: 7.5,
    width: 380,
    label: 'Три проверки: пункты договора, реквизиты и даты, само требование.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const docK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 4.2, 4.6))));
      }
      claimDoc(g, -54, -116, docK, 0, 0);
      const checks = ['пункты договора', 'реквизиты и даты', 'само требование'];
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 1.2 + i * 0.7, 1.55 + i * 0.7)) * fade;
        if (k <= 0) { continue; }
        const cy = -102 + i * 24;
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, 26, cy - 10, 104, 20, 4); inkFill(g, C.paper, 1.4);
        text(g, checks[i], 78, cy + 3, 7, C.ink);
        g.restore();
        tickBadge(g, 122, cy - 10, T < 0 ? 0.9 : seg(T, 1.5 + i * 0.7, 1.8 + i * 0.7) * fade, 7);
      }
      text(g, 'проверяем ответ нейросети', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 78, -36, seg(T, 3.4, 4.0), 10, 5);
    },
  };

  SC['as6-praktika'] = {
    dur: 7,
    width: 380,
    label: 'Задание: собрать претензию для проблемы своего дома.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [40, -100], head: [10, -116], hB: [-4, -54] }, vera),
          E.soft(seg(T, 0.6, 1.0)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      houseIcon(g, -64, -96, T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade, 0);
      claimDoc(g, 16, -116, T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade, 0, 0);
      tag(g, 30, -44, 84, 'логика: фиксация', T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade, 7);
      text(g, 'практика: претензия по своему дому', 0, -128, 7.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as6-smena-uk'] = {
    dur: 7.5,
    width: 380,
    label: 'Смена компании через общее собрание собственников.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const hK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [40, -100], head: [10, -116], hB: [-4, -54] }, vera),
          E.soft(seg(T, 0.8, 1.2)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      houseIcon(g, -68, -96, hK, 0);
      // голосующие отметки
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 1.6 + i * 0.5, 1.9 + i * 0.5)) * fade;
        if (k <= 0) { continue; }
        g.save();
        g.globalAlpha = Math.min(1, k);
        g.strokeStyle = C.ink; g.lineWidth = 1.2;
        g.strokeRect(28 + i * 24, -94, 12, 12);
        g.strokeStyle = AMBER; g.lineWidth = 1.9;
        g.beginPath(); g.moveTo(30 + i * 24, -89); g.lineTo(33 + i * 24, -86); g.lineTo(38 + i * 24, -92); g.stroke();
        g.restore();
      }
      tag(g, 30, -48, 92, 'протокол собрания', T < 0 ? 0.9 : E.back(seg(T, 2.6, 3.0)) * fade, 7);
      text(g, 'смена компании — ваше право', 0, -128, 7.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as6-prokuratura'] = {
    dur: 7,
    width: 380,
    label: 'Жалоба в жилинспекцию и прокуратуру, срок тридцать дней.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [40, -100], head: [10, -116], hB: [-4, -54] }, vera),
          E.soft(seg(T, 0.8, 1.2)) * (1 - E.soft(seg(T, 3.6, 4.0))));
      }
      // два щита
      for (let i = 0; i < 2; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 1.4 + i * 0.5, 1.7 + i * 0.5)) * fade;
        if (k <= 0) { continue; }
        const cx = -24 + i * 64;
        g.save();
        g.globalAlpha = Math.min(1, k);
        g.beginPath();
        g.moveTo(cx - 18, -116); g.lineTo(cx + 18, -116); g.lineTo(cx + 18, -90);
        g.lineTo(cx, -76); g.lineTo(cx - 18, -90); g.closePath();
        inkFill(g, C.butterSoft || '#fdf0e7', 1.6);
        g.strokeStyle = C.ink; g.lineWidth = 1.5;
        g.beginPath(); g.moveTo(cx - 7, -101); g.lineTo(cx, -94); g.lineTo(cx + 9, -106); g.stroke();
        g.restore();
      }
      tag(g, 10, -54, 84, 'инспекция', T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade, 7);
      tag(g, 74, -36, 84, 'прокуратура', T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade, 7);
      text(g, 'жалоба в надзорные органы', 0, -128, 7.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as6-otkaz'] = {
    dur: 7,
    width: 380,
    label: 'Отписка компании «работаем над этим» — повод для жалобы.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const docK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 4.2, 4.6))));
      }
      claimDoc(g, -52, -116, docK, 0, 0);
      crossTag(g, 34, -90, 104, '«работаем над этим»', T < 0 ? 0.9 : E.back(seg(T, 1.2, 1.6)) * fade, 7.5);
      const doneK = T < 0 ? 0 : seg(T, 2.8, 3.2) * fade;
      tickBadge(g, 72, -50, doneK, 9);
      tag(g, 74, -30, 88, 'повод для жалобы', T < 0 ? 0.9 : E.back(seg(T, 3.0, 3.4)) * fade, 7);
      text(g, 'отписка — не ответ', 0, -128, 7.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 72, -56, seg(T, 2.8, 3.4), 10, 5);
    },
  };

  SC['as6-bridge'] = {
    dur: 7,
    width: 380,
    label: 'Мостик к уроку семь: Анна и Дмитрий, спор с застройщиком.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const cK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [-6, -96], head: [-6, -113] }, vera),
          E.soft(seg(T, 0.9, 1.3)) * (1 - E.soft(seg(T, 3.4, 3.8))));
      }
      contractDoc(g, -60, -116, cK, 0);
      // ключи от квартиры
      const keyK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      if (keyK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, keyK);
        g.strokeStyle = C.ink; g.lineWidth = 1.5;
        g.beginPath(); g.arc(44, -70, 6, 0, Math.PI * 2); g.stroke();
        ln(g, 49, -70, 68, -70, 1.6);
        ln(g, 68, -70, 68, -62, 1.6);
        ln(g, 68, -62, 72, -62, 1.6);
        g.restore();
      }
      const arK = T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade;
      if (arK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, arK);
        g.setLineDash([4, 4]);
        ln(g, 84, -62, 118, -62, 1.6);
        g.setLineDash([]);
        g.beginPath(); g.moveTo(118, -62); g.lineTo(108, -67); g.moveTo(118, -62); g.lineTo(108, -57);
        g.strokeStyle = C.ink; g.lineWidth = 1.6; g.stroke();
        g.restore();
      }
      text(g, 'дальше — спор с застройщиком', 0, -128, 7.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };
})();
