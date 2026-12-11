// Урок 7 «Спор с застройщиком»: пятнадцать сцен.
// Ведущие: Вера (эксперт, ink) и Максим (вопрошатель, ink). Герои — Анна и Дмитрий.
// ИИ — оранжевый робот (только в сцене промпта).
// Load after stick.js: <stick-scene scene="as7-intro" play="view"></stick-scene>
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

  // ---------- пропы урока 7 ----------

  // связка ключей от квартиры
  function keyRing(g, x, y, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    g.strokeStyle = C.ink; g.lineWidth = 1.5;
    g.beginPath(); g.arc(x, y, 6, 0, Math.PI * 2); g.stroke();
    ln(g, x + 5, y, x + 22, y, 1.6);
    ln(g, x + 22, y, x + 22, y + 7, 1.6);
    ln(g, x + 22, y + 7, x + 26, y + 7, 1.6);
    ln(g, x - 2, y + 5, x + 8, y + 14, 1.6);
    g.restore();
  }

  // лист претензии / передаточный акт (общий документ)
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

  // дефектная ведомость: список недостатков с галочками; lit — сколько отмечено
  function defectSheet(g, x, y, k, lit) {
    if (k <= 0) { return; }
    const w = 58, h = 72;
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 3); inkFill(g, C.paper, 1.5);
    rr(g, x + 8, y + 7, w - 16, 7, 2); inkFill(g, '#efe7df', 1);
    text(g, 'ведомость', x + w / 2, y + 11, 5.5, C.soft);
    for (let i = 0; i < 4; i++) {
      const yy = y + 22 + i * 11;
      g.strokeStyle = C.ink; g.lineWidth = 1;
      g.strokeRect(x + 7, yy - 4, 7, 7);
      const on = Math.max(0, Math.min(1, lit - i));
      if (on > 0) {
        g.save(); g.globalAlpha = on;
        g.strokeStyle = AMBER; g.lineWidth = 1.7;
        g.beginPath(); g.moveTo(x + 8.4, yy - 1.4); g.lineTo(x + 10.4, yy + 0.8); g.lineTo(x + 13.2, yy - 3.6); g.stroke();
        g.restore();
      }
      ln(g, x + 18, yy, x + w - 6, yy, 1.1);
    }
    g.restore();
  }

  // стена квартиры с трещиной
  function wallCrack(g, x, y, k, crackK) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, 62, 48, 3); inkFill(g, C.paper, 1.5);
    g.strokeRect(x + 10, y + 8, 18, 15);
    if (crackK > 0) {
      g.globalAlpha = Math.min(1, k) * Math.min(1, crackK);
      g.strokeStyle = C.ink; g.lineWidth = 1.4;
      g.beginPath();
      g.moveTo(x + 8, y + 1);
      g.lineTo(x + 16, y + 12);
      g.lineTo(x + 12, y + 22);
      g.lineTo(x + 20, y + 32);
      g.lineTo(x + 14, y + 45);
      g.stroke();
    }
    g.restore();
  }

  // лупа
  function magnifier(g, x, y, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    g.beginPath(); g.arc(x, y, 10, 0, Math.PI * 2);
    g.strokeStyle = C.ink; g.lineWidth = 1.6; g.stroke();
    ln(g, x + 7, y + 7, x + 14, y + 14, 1.8);
    g.restore();
  }

  // календарь (сроки, просрочка)
  function calendar(g, x, y, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    const w = 34, h = 30;
    rr(g, x - w / 2, y - h / 2, w, h, 3); inkFill(g, C.paper, 1.4);
    ln(g, x - w / 2, y - h / 2 + 8, x + w / 2, y - h / 2 + 8, 1.2);
    for (let i = 0; i < 3; i++) ln(g, x - w / 2 + 5, y - h / 2 + 13 + i * 6, x + w / 2 - 5, y - h / 2 + 13 + i * 6, 1);
    g.restore();
  }

  // калькулятор (расчёт неустойки)
  function calculator(g, x, y, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    const w = 30, h = 40;
    rr(g, x - w / 2, y - h / 2, w, h, 3); inkFill(g, C.paper, 1.4);
    rr(g, x - w / 2 + 4, y - h / 2 + 4, w - 8, 8, 2); inkFill(g, '#f4f4f4', 1);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      g.strokeStyle = C.ink; g.lineWidth = 0.8;
      g.strokeRect(x - w / 2 + 4 + c * 8, y - h / 2 + 16 + r * 8, 6, 6);
    }
    g.restore();
  }

  // маленькая плашка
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

  // позы
  function veraPose(t) { return breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t); }
  function maxPose(t) { return breathe(P({ hF: [10, -58], hB: [-4, -50], head: [-3, -114] }), t); }
  function annaPose(t) { return breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t); }

  // ---------- сцены ----------

  SC['as7-intro'] = {
    dur: 7,
    width: 380,
    label: 'Вера и Максим представляются; на столе ключи от квартиры и передаточный акт.',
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
      keyRing(g, -50, -104, T < 0 ? 0.9 : E.back(seg(T, 0.5, 0.9)) * fade);
      claimDoc(g, 10, -116, T < 0 ? 0.9 : E.back(seg(T, 1.2, 1.6)) * fade, 0.9, 0);
      text(g, 'спор с застройщиком', 0, -128, 7.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      fig(g, max, MX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : fade);
      bubble(g, -24, -114, 'квартира с недостатками', T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.6)) * (1 - seg(T, 2.6, 2.9)) * fade, { tail: -30, size: 8 });
    },
  };

  SC['as7-istoriya'] = {
    dur: 7.5,
    width: 380,
    label: 'Анна и Дмитрий: квартира с трещинами, застройщик задержал передачу и зовёт на приёмку.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116, DX = 118;
      let anna = annaPose(t);
      let dmitri = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [-3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const wallK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const crackK = T < 0 ? 1 : seg(T, 1.2, 2.2);
      if (T < 0) {
        anna = mix(anna, P({ head: [6, -113] }, anna), pulse(t, 6, 2, 2));
      } else {
        anna = mix(anna, P({ hF: [40, -100], head: [10, -116], hB: [-4, -54] }, anna),
          E.soft(seg(T, 0.8, 1.3)) * (1 - E.soft(seg(T, 3.0, 3.4))));
        dmitri = mix(dmitri, P({ head: [-6, -113] }, dmitri), E.soft(seg(T, 1.4, 1.8)) * (1 - E.soft(seg(T, 3.6, 4.0))));
      }
      wallCrack(g, -28, -96, wallK, crackK);
      text(g, 'стены с трещинами, окна продувают', 0, -128, 7.5, C.muted);
      fig(g, anna, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      fig(g, dmitri, DX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Анна', T < 0 ? 0.9 : fade);
      nameBadge(g, DX, 'Дмитрий', T < 0 ? 0.9 : fade);
      sparks(g, -6, -60, T < 0 ? 0 : seg(T, 2.0, 2.5), 8, 4);
    },
  };

  SC['as7-oshibka'] = {
    dur: 7,
    width: 380,
    label: 'Подписали передаточный акт, поверив устному «потом устраним».',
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
        vera = mix(vera, P({ hF: [40, -100], head: [10, -116], hB: [-4, -54] }, vera),
          E.soft(seg(T, 0.8, 1.2)) * (1 - E.soft(seg(T, 3.6, 4.0))));
      }
      claimDoc(g, -48, -116, docK, 0.9, 0);
      crossTag(g, 40, -100, 88, 'подписали вслепую', T < 0 ? 0.9 : E.back(seg(T, 1.0, 1.4)) * fade, 7.5);
      crossTag(g, 44, -62, 92, '«потом устраним»', T < 0 ? 0.9 : E.back(seg(T, 2.0, 2.4)) * fade, 7.5);
      tag(g, 48, -30, 88, 'что не записано — того нет', T < 0 ? 0.9 : E.back(seg(T, 3.0, 3.4)) * fade, 7);
      text(g, 'подпись без оговорок — ошибка', 0, -128, 7.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as7-posle-podpisi'] = {
    dur: 7,
    width: 380,
    label: 'Если акт уже подписан: собрать доказательства и не опускать руки.',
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
      magnifier(g, -50, -104, T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade);
      claimDoc(g, 6, -116, T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade, 0, 0);
      const checks = ['фото с датой', 'переписка', 'свидетели'];
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 2.2 + i * 0.55, 2.55 + i * 0.55)) * fade;
        if (k <= 0) { continue; }
        const cy = -102 + i * 24;
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, 78, cy - 10, 76, 20, 4); inkFill(g, C.paper, 1.4);
        text(g, checks[i], 116, cy + 3, 7, C.ink);
        g.restore();
      }
      text(g, 'акт подписан — ещё не всё потеряно', 0, -128, 7.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as7-norma'] = {
    dur: 7.5,
    width: 380,
    label: 'Закон о долевом строительстве: качество квартиры и требования при недостатках.',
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
      const opts = ['устранить', 'снизить цену', 'возместить расходы'];
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 1.2 + i * 0.6, 1.55 + i * 0.6)) * fade;
        if (k <= 0) { continue; }
        const cy = -100 + i * 24;
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, 20, cy - 10, 104, 20, 4); inkFill(g, C.paper, 1.4);
        text(g, opts[i], 72, cy + 3, 7, C.ink);
        g.restore();
        tickBadge(g, 122, cy - 10, T < 0 ? 0.9 : seg(T, 1.5 + i * 0.6, 1.8 + i * 0.6) * fade, 7);
      }
      text(g, 'права покупателя жилья', 0, -128, 7.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as7-priyomka'] = {
    dur: 7,
    width: 380,
    label: 'Приёмка по передаточному акту: осматривать внимательно, не торопиться.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let anna = annaPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const wallK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      if (T < 0) {
        anna = mix(anna, P({ head: [6, -113] }, anna), pulse(t, 6, 2, 2));
      } else {
        anna = mix(anna, P({ hF: [40, -100], head: [10, -116], hB: [-4, -54] }, anna),
          E.soft(seg(T, 0.8, 1.2)) * (1 - E.soft(seg(T, 3.6, 4.0))));
      }
      wallCrack(g, -44, -100, wallK, 1);
      magnifier(g, 30, -92, T < 0 ? 0.9 : E.back(seg(T, 1.2, 1.6)) * fade);
      tag(g, 44, -44, 100, 'не спешите с подписью', T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade, 7.5);
      text(g, 'приёмка — ваш шанс всё зафиксировать', 0, -128, 7.5, C.muted);
      fig(g, anna, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Анна', T < 0 ? 0.9 : fade);
    },
  };

  SC['as7-podgotovka'] = {
    dur: 7,
    width: 380,
    label: 'Что взять на приёмку: паспорт и договор, блокнот, телефон, фонарик.',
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
      const items = ['паспорт и договор', 'блокнот', 'телефон', 'фонарик'];
      const xs = [-78, -26, 26, 78];
      for (let i = 0; i < 4; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.5 + i * 0.5, 0.85 + i * 0.5)) * fade;
        if (k <= 0) { continue; }
        tag(g, xs[i], -94, i === 0 ? 78 : 56, items[i], k, 6.5);
      }
      tag(g, 0, -48, 100, 'план: полтора часа осмотра', T < 0 ? 0.9 : E.back(seg(T, 2.6, 3.0)) * fade, 7);
      text(g, 'что взять на приёмку', 0, -128, 7.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as7-defektnaya'] = {
    dur: 7.5,
    width: 380,
    label: 'Дефектная ведомость со списком недостатков и подписями обеих сторон.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const shK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      let lit = 0;
      if (T < 0) { lit = 4; } else { lit = Math.max(0, Math.min(4, (T - 1.2) / 0.55)); }
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [40, -100], head: [10, -116], hB: [-4, -54] }, vera),
          E.soft(seg(T, 0.8, 1.2)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      defectSheet(g, -48, -116, shK, lit);
      tag(g, 44, -100, 84, 'конкретно: где и что', T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade, 7);
      tag(g, 44, -68, 84, 'два экземпляра', T < 0 ? 0.9 : E.back(seg(T, 2.6, 3.0)) * fade, 7);
      const doneK = T < 0 ? 0 : seg(T, 3.8, 4.2) * fade;
      tickBadge(g, 44, -38, doneK, 9);
      text(g, 'дефектная ведомость', 0, -128, 7.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 44, -44, seg(T, 3.8, 4.4), 10, 5);
    },
  };

  SC['as7-neustoyka'] = {
    dur: 7,
    width: 380,
    label: 'Неустойка за просрочку передачи квартиры — за каждый день просрочки.',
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
      calendar(g, -56, -96, T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade);
      claimDoc(g, 4, -116, T < 0 ? 0.9 : E.back(seg(T, 1.2, 1.6)) * fade, 0, 0);
      tag(g, 30, -44, 92, 'неустойка за дни', T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade, 7.5);
      text(g, 'просрочка передачи — компенсация', 0, -128, 7.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as7-sroki'] = {
    dur: 7,
    width: 380,
    label: 'Неустойка и за нарушение срока устранения недостатков.',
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
      calendar(g, -56, -96, T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade);
      defectSheet(g, 2, -116, T < 0 ? 0.9 : E.back(seg(T, 1.2, 1.6)) * fade, 4);
      tag(g, 26, -42, 96, 'срок устранения — письменно', T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade, 7);
      text(g, 'затягивание ремонта — тоже неустойка', 0, -128, 7.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as7-algoritm'] = {
    dur: 8,
    width: 380,
    label: 'Схема четырёх шагов: осмотр, ведомость, претензия, суд.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const MX = 126;
      let max = maxPose(t);
      const steps = ['осмотр', 'ведомость', 'претензия', 'суд'];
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
      text(g, 'алгоритм спора с застройщиком', 0, -128, 8, C.muted);
      fig(g, max, MX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : fade);
      sparks(g, xs[3] + 40, ys[3] - 20, seg(T, 5.4, 6.0), 10, 5);
    },
  };

  SC['as7-prompt'] = {
    dur: 8,
    width: 380,
    label: 'Робот в ИИ-чате печатает претензию застройщику по готовому промпту.',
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

  SC['as7-check'] = {
    dur: 7.5,
    width: 380,
    label: 'Три проверки: ссылка на закон, расчёт неустойки, перечень недостатков.',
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
      const checks = ['ссылка на закон', 'расчёт неустойки', 'перечень недостатков'];
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 1.2 + i * 0.7, 1.55 + i * 0.7)) * fade;
        if (k <= 0) { continue; }
        const cy = -102 + i * 24;
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, 26, cy - 10, 110, 20, 4); inkFill(g, C.paper, 1.4);
        text(g, checks[i], 81, cy + 3, 7, C.ink);
        g.restore();
        tickBadge(g, 128, cy - 10, T < 0 ? 0.9 : seg(T, 1.5 + i * 0.7, 1.8 + i * 0.7) * fade, 7);
      }
      text(g, 'проверяем ответ нейросети', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 78, -36, seg(T, 3.4, 4.0), 10, 5);
    },
  };

  SC['as7-praktika'] = {
    dur: 7,
    width: 380,
    label: 'Задание: собрать претензию и проверить расчёт неустойки.',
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
      claimDoc(g, -56, -116, T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade, 0, 0);
      calculator(g, 26, -96, T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade);
      tag(g, 30, -44, 92, 'проверьте расчёт', T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade, 7);
      text(g, 'практика: претензия и расчёт', 0, -128, 7.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as7-bridge'] = {
    dur: 7,
    width: 380,
    label: 'Мостик к тесту модуля три: итог модуля о жилье.',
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
      const items = ['норма воды', 'договор управления', 'неустойка'];
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.5 + i * 0.6, 0.85 + i * 0.6)) * fade;
        if (k <= 0) { continue; }
        const cy = -100 + i * 26;
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, -30, cy - 11, 104, 22, 4); inkFill(g, C.paper, 1.4);
        text(g, items[i], 22, cy + 3, 7, C.ink);
        g.restore();
        tickBadge(g, 80, cy - 11, T < 0 ? 0.9 : seg(T, 0.85 + i * 0.6, 1.15 + i * 0.6) * fade, 8);
      }
      tag(g, 46, -34, 88, 'дальше — тест', T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade, 7.5);
      text(g, 'итог модуля: решают фиксация и бумага', 0, -128, 7.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };
})();
