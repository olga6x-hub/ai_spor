// Урок 12 «Спор с частной клиникой»: шестнадцать сцен.
// Ведущие: Вера (эксперт, ink) и Максим (вопрошатель, ink). Герой — Геннадий (ink).
// ИИ — оранжевый робот (только в сценах про промпт/чат).
// Load after stick.js: <stick-scene scene="as12-intro" play="view"></stick-scene>
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, fig, inkFill, rr, ln, text, seg, breathe, pulse, bubble, tickBadge, sparks } = R;

  const ORG = '#d97757', ORG_FAR = '#e8b7a3';
  const INK = C.ink, INK_FAR = C.far;
  const AMBER = C.amber || '#b45309';
  const RED = '#b91c1c';

  function nameBadge(g, x, name, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x - 17, -11, 34, 11, 3); inkFill(g, C.paper, 1.2);
    text(g, name, x, -2.8, 6, C.ink);
    g.restore();
  }

  // лист претензии (жалоба)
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

  // договор
  function dogovor(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 60, h = 74;
    g.save(); g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 3); inkFill(g, C.paper, 1.5);
    rr(g, x + 7, y + 7, w - 14, 7, 2); inkFill(g, '#efe7df', 1);
    text(g, 'договор', x + w / 2, y + 9.5, 6, C.soft);
    for (let i = 0; i < 5; i++) ln(g, x + 7, y + 22 + i * 9, x + w - 7 - (i % 2) * 8, y + 22 + i * 9, 1.1);
    g.restore();
  }

  // чек
  function chek(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 40, h = 54;
    g.save(); g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 2); inkFill(g, C.paper, 1.3);
    for (let i = 0; i < 5; i++) ln(g, x + 5, y + 8 + i * 8, x + w - 5 - (i % 2) * 6, y + 8 + i * 8, 1);
    g.setLineDash([3, 3]); ln(g, x + 2, y + h - 4, x + w - 2, y + h - 4, 1); g.setLineDash([]);
    g.restore();
  }

  // заключение (медицинское)
  function zaklDoc(g, x, y, k, crossK) {
    if (k <= 0) { return; }
    const w = 58, h = 48;
    g.save(); g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 3); inkFill(g, C.paper, 1.5);
    rr(g, x + 7, y + 7, w - 14, 7, 2); inkFill(g, '#efe7df', 1);
    text(g, 'заключение', x + w / 2, y + 9.5, 6, C.soft);
    for (let i = 0; i < 3; i++) ln(g, x + 7, y + 21 + i * 8, x + w - 7 - (i % 2) * 8, y + 21 + i * 8, 1.1);
    g.restore();
    if (crossK > 0) {
      g.save(); g.globalAlpha = Math.min(1, crossK) * 0.9;
      ln(g, x + 3, y + 3, x + w - 3, y + h - 3, 2.2, RED);
      ln(g, x + w - 3, y + 3, x + 3, y + h - 3, 2.2, RED);
      g.restore();
    }
  }

  // выписка из банка
  function vypiska(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 56, h = 42;
    g.save(); g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 3); inkFill(g, C.paper, 1.5);
    rr(g, x + 6, y + 6, w - 12, 7, 2); inkFill(g, '#efe7df', 1);
    text(g, 'выписка банка', x + w / 2, y + 9.5, 6, C.soft);
    for (let i = 0; i < 3; i++) ln(g, x + 7, y + 21 + i * 8, x + w - 7 - (i % 2) * 8, y + 21 + i * 8, 1.1);
    g.restore();
  }

  // здание клиники
  function klinika(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 46, h = 34;
    g.save(); g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 3); inkFill(g, C.paper, 1.5);
    ln(g, x + 8, y + 8, x + w - 8, y + 8, 1.1);
    ln(g, x + w / 2, y + 16, x + w / 2, y + 28, 1.5);
    ln(g, x + w / 2 - 6, y + 22, x + w / 2 + 6, y + 22, 1.5);
    g.restore();
  }

  // лупа
  function lupa(g, x, y, k) {
    if (k <= 0) { return; }
    g.save(); g.globalAlpha = Math.min(1, k);
    g.beginPath(); g.arc(x, y, 9, 0, Math.PI * 2); g.strokeStyle = C.ink; g.lineWidth = 1.6; g.stroke();
    ln(g, x + 7, y + 7, x + 13, y + 13, 1.8);
    g.restore();
  }

  // весы правосудия
  function vesiy(g, x, y, k) {
    if (k <= 0) { return; }
    g.save(); g.globalAlpha = Math.min(1, k);
    ln(g, x, y, x, y - 34, 1.4);
    ln(g, x - 20, y - 34, x + 20, y - 34, 1.4);
    ln(g, x - 12, y, x + 12, y, 1.8);
    g.beginPath(); g.arc(x - 20, y - 27, 6, 0, Math.PI); g.strokeStyle = C.ink; g.lineWidth = 1.3; g.stroke();
    g.beginPath(); g.arc(x + 20, y - 27, 6, 0, Math.PI); g.stroke();
    ln(g, x - 20, y - 33, x - 20, y - 27, 1.1);
    ln(g, x + 20, y - 33, x + 20, y - 27, 1.1);
    g.restore();
  }

  // щит (защита прав)
  function shchit(g, x, y, k) {
    if (k <= 0) { return; }
    g.save(); g.globalAlpha = Math.min(1, k);
    g.beginPath();
    g.moveTo(x - 16, y - 30); g.lineTo(x + 16, y - 30); g.lineTo(x + 16, y - 8);
    g.lineTo(x, y + 6); g.lineTo(x - 16, y - 8); g.closePath();
    inkFill(g, C.paper, 1.5);
    g.strokeStyle = C.ink; g.lineWidth = 1.8;
    g.beginPath(); g.moveTo(x - 6, y - 16); g.lineTo(x - 1, y - 11); g.lineTo(x + 7, y - 25); g.stroke();
    g.restore();
  }

  function veraPose(t) { return breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t); }
  function maxPose(t) { return breathe(P({ hF: [10, -58], hB: [-4, -50], head: [-3, -114] }), t); }
  function botPose(t) { return breathe(P({ hF: [8, -56], hB: [-4, -50], head: [2, -116] }), t); }

  // ---------- сцены ----------

  SC['as12-intro'] = {
    dur: 7,
    width: 380,
    label: 'Вера и Максим представляются; в центре здание частной клиники и чек — услуга за деньги.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -110, MX = 110;
      let vera = veraPose(t);
      let max = maxPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const kK = T < 0 ? 0.9 : E.back(seg(T, 0.5, 0.9)) * fade;
      const chK = T < 0 ? 0.9 : E.back(seg(T, 1.5, 1.9)) * fade;
      if (T >= 0) {
        const talk = seg(T, 0.3, 0.6) * (1 - seg(T, 1.6, 1.9));
        const m = Math.abs(Math.sin(T * 10)) * 1.4 * talk;
        vera = Object.assign({}, vera, { head: [vera.head[0] + m * 0.4, vera.head[1] - m] });
        max = mix(max, P({ head: [-6, -113] }, max), E.soft(seg(T, 2.0, 2.4)) * (1 - E.soft(seg(T, 3.2, 3.6))));
      }
      klinika(g, -28, -114, kK);
      chek(g, 44, -126, chK);
      text(g, 'платная услуга в клинике', 0, -30, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      fig(g, max, MX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : fade);
    },
  };

  SC['as12-story1'] = {
    dur: 7.5,
    width: 380,
    label: 'Геннадий заплатил за обследование, но заключение неполное — часть исследований не провели.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const HX = -92;
      let gena = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const dgK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const chK = T < 0 ? 0.9 : E.back(seg(T, 1.1, 1.5)) * fade;
      const crossK = T < 0 ? 0.9 : seg(T, 2.0, 2.6) * fade;
      if (T >= 0) {
        gena = mix(gena, P({ hF: [24, -92], head: [7, -113] }, gena),
          E.soft(seg(T, 1.6, 2.0)) * (1 - E.soft(seg(T, 2.8, 3.2))));
      }
      dogovor(g, 26, -118, dgK);
      chek(g, -20, -44, chK);
      zaklDoc(g, 70, -112, dgK, crossK);
      text(g, 'обследование неполное', 0, -130, 8, C.muted);
      fig(g, gena, HX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, HX, 'Геннадий', T < 0 ? 0.9 : fade);
    },
  };

  SC['as12-story2'] = {
    dur: 7.5,
    width: 380,
    label: 'Геннадий требует деньги на ресепшене, уходит с обидой, а чек потерял.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const HX = -84;
      let gena = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const dgK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      const sayK = T < 0 ? 0.9 : E.back(seg(T, 0.9, 1.2)) * (1 - seg(T, 2.8, 3.1)) * fade;
      const crossK = T < 0 ? 0.9 : seg(T, 3.2, 3.8) * fade;
      if (T >= 0) {
        gena = mix(gena, P({ hF: [22, -128], hB: [-10, -128], head: [6, -117] }, gena),
          E.soft(seg(T, 0.9, 1.3)) * (1 - E.soft(seg(T, 2.8, 3.2))));
      }
      dogovor(g, 48, -110, dgK);
      chek(g, 100, -40, crossK);
      fig(g, gena, HX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, HX, 'Геннадий', T < 0 ? 0.9 : fade);
      bubble(g, -10, -114, 'верните деньги!', sayK, { tail: -28, size: 8 });
      sparks(g, 100, -50, seg(T, 3.2, 3.8), 10, 5);
    },
  };

  SC['as12-law'] = {
    dur: 7.5,
    width: 380,
    label: 'Закон о защите прав потребителей: выбор — устранить, снизить цену, вернуть деньги.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const docK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const stampK = T < 0 ? 0.9 : seg(T, 1.0, 1.4) * fade;
      const t1 = T < 0 ? 0.9 : E.back(seg(T, 2.0, 2.4)) * fade;
      const t2 = T < 0 ? 0.9 : E.back(seg(T, 2.8, 3.2)) * fade;
      const t3 = T < 0 ? 0.9 : E.back(seg(T, 3.6, 4.0)) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [26, -100], head: [7, -113] }, vera),
          E.soft(seg(T, 1.6, 2.0)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      claimDoc(g, -60, -118, docK, stampK, 0);
      tag(g, 40, -112, 82, 'устранить', t1, 7);
      tag(g, 40, -84, 82, 'снизить цену', t2, 7);
      tag(g, 40, -56, 82, 'вернуть деньги', t3, 6.5);
      text(g, 'закон о правах потребителей', 0, -130, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as12-sovet'] = {
    dur: 7,
    width: 380,
    label: 'Профилактика: читайте договор до подписания, храните чек и договор вместе.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -112;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const dgK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const chK = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.4, 3.8))));
      }
      dogovor(g, -10, -118, dgK);
      chek(g, 54, -112, chK);
      tag(g, 50, -48, 104, 'читайте до подписания', tagK, 6.5);
      text(g, 'что проверить до оплаты', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as12-dogovor'] = {
    dur: 7,
    width: 380,
    label: 'Договор и выписка из банка — главные документы; даже без чека оплата подтверждается.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -112;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const dgK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const vyK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      const doneK = T < 0 ? 0.9 : seg(T, 2.6, 3.0) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -92], head: [7, -113] }, vera),
          E.soft(seg(T, 1.2, 1.6)) * (1 - E.soft(seg(T, 3.4, 3.8))));
      }
      dogovor(g, -24, -118, dgK);
      vypiska(g, 44, -112, vyK);
      tickBadge(g, 76, -100, doneK, 8);
      text(g, 'документы решают', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as12-algoritm'] = {
    dur: 7.5,
    width: 380,
    label: 'Четыре шага: документы, фиксация, претензия, дальше по инстанции.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -122;
      let vera = veraPose(t);
      const steps = ['документы', 'фиксация', 'претензия', 'дальше'];
      const xs = [-78, -26, 26, 78];
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      if (T >= 0) {
        const at = [2.4, 3.1, 3.8, 4.5];
        let lift = 0;
        for (let i = 0; i < 4; i++) {
          const p = (T - at[i]) / 0.6;
          if (p > 0 && p < 1) { lift = Math.max(lift, Math.sin(Math.PI * p)); }
        }
        vera = mix(vera, P({ hF: [24, -104], head: [6, -115] }, vera), lift * 0.9);
      }
      for (let i = 0; i < 4; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.5 + i * 0.55, 0.85 + i * 0.55)) * fade;
        if (k <= 0) { continue; }
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, xs[i] - 26, -78, 52, 26, 5); inkFill(g, C.paper, 1.5);
        text(g, steps[i], xs[i], -61.5, 6.5, C.ink);
        g.restore();
      }
      const doneK = T < 0 ? 0 : seg(T, 5.2, 5.6) * fade;
      tickBadge(g, 110, -94, doneK, 8);
      text(g, 'порядок действий', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as12-ekspertiza'] = {
    dur: 7,
    width: 380,
    label: 'Экспертиза качества — независимая оценка; лупа над заключением, спокойствие вместо крика.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -112;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const zK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const luK = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.4, 3.8))));
      }
      zaklDoc(g, -20, -118, zK, 0);
      lupa(g, 40, -104, luK);
      tag(g, 36, -48, 104, 'независимая оценка', tagK, 7);
      text(g, 'экспертиза качества', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as12-rosnadzor'] = {
    dur: 7,
    width: 380,
    label: 'Роспотребнадзор: жалоба на клинику как на исполнителя услуги, щит с галочкой.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const shK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const docK = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      const doneK = T < 0 ? 0.9 : seg(T, 2.4, 2.8) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.6, 4.0))));
      }
      shchit(g, 60, -110, shK);
      claimDoc(g, -34, -116, docK, 0, 0);
      tickBadge(g, 60, -66, doneK, 8);
      text(g, 'Роспотребнадзор', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as12-sud'] = {
    dur: 7,
    width: 380,
    label: 'Суд — последний шаг: весы правосудия, иск письменно, подготовка решает.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const vsK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const t1 = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      const t2 = T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.2, 1.6)) * (1 - E.soft(seg(T, 3.6, 4.0))));
      }
      vesiy(g, 56, -104, vsK);
      tag(g, 20, -68, 78, 'иск письменно', t1, 7);
      tag(g, 20, -40, 90, 'подготовка решает', t2, 7);
      text(g, 'суд — последний шаг', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as12-prompt'] = {
    dur: 8,
    width: 380,
    label: 'Карточка промпта летит к роботу, робот выдаёт претензию о возврате денег с галочкой.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -120, RX = 44;
      let vera = veraPose(t);
      let bot = botPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      let docK = 0, stampK = 0, doneK = 0;
      const fly = T < 0 ? 0 : E.soft(seg(T, 0.6, 1.7));
      const cardK = T < 0 ? 0.9 : (E.back(seg(T, 0.2, 0.5)) * (1 - seg(T, 1.6, 2.0))) * fade;
      if (cardK > 0) {
        const cx = -70 + 96 * fly;
        const cy = -104 - 20 * Math.sin(Math.PI * fly);
        g.save();
        g.globalAlpha = Math.min(1, cardK);
        rr(g, cx - 23, cy - 16, 46, 32, 4); inkFill(g, C.paper, 1.4);
        text(g, 'промпт', cx, cy - 6, 6.5, C.soft);
        for (let i = 0; i < 3; i++) ln(g, cx - 17, cy + 1 + i * 7, cx + 17 - (i % 2) * 6, cy + 1 + i * 7, 1);
        g.restore();
      }
      if (T >= 0) {
        bot = mix(bot, P({ head: [-4, -112], chest: [-1, -90] }, bot),
          E.soft(seg(T, 1.9, 2.3)) * (1 - E.soft(seg(T, 3.0, 3.4))));
        docK = seg(T, 3.1, 3.7) * fade;
        stampK = seg(T, 3.9, 4.3) * fade;
        doneK = seg(T, 4.5, 4.9) * fade;
        vera = mix(vera, P({ head: [7, -113] }, vera), E.soft(seg(T, 3.2, 3.6)) * (1 - E.soft(seg(T, 5.2, 5.6))));
      } else {
        docK = 0.9; stampK = 0.9;
      }
      claimDoc(g, 92, -116, docK, stampK, doneK);
      text(g, 'претензия о возврате', 70, -32, 6.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      fig(g, bot, RX, 0, { sx: -1, ink: ORG, far: ORG_FAR, bot: { glow: doneK, blink: true, happy: doneK > 0.3 } });
      sparks(g, 100, -122, seg(T, 4.5, 5.1), 10, 5);
    },
  };

  SC['as12-prompt2'] = {
    dur: 7,
    width: 380,
    label: 'Меняем требование: вместо возврата — безвозмездное устранение недостатков.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116, RX = 44;
      let vera = veraPose(t);
      let bot = botPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const k1 = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const swap = T < 0 ? 0 : E.soft(seg(T, 1.4, 2.0));
      const k2 = T < 0 ? 0.9 : E.back(seg(T, 2.1, 2.5)) * fade;
      if (T >= 0) {
        bot = mix(bot, P({ head: [-4, -112] }, bot), E.soft(seg(T, 1.2, 1.6)) * (1 - E.soft(seg(T, 2.4, 2.8))));
        vera = mix(vera, P({ head: [7, -113] }, vera), E.soft(seg(T, 0.6, 1.0)) * (1 - E.soft(seg(T, 4.0, 4.4))));
      }
      const a1 = Math.max(0, 1 - swap), a2 = swap;
      if (k1 > 0 && a1 > 0) {
        g.save(); g.globalAlpha = Math.min(1, k1) * a1;
        rr(g, 50, -112, 74, 20, 4); inkFill(g, C.paper, 1.4);
        text(g, 'вернуть деньги', 87, -100, 7, C.ink);
        g.restore();
      }
      if (k2 > 0 && a2 > 0) {
        g.save(); g.globalAlpha = Math.min(1, k2) * a2;
        rr(g, 40, -112, 92, 20, 4); inkFill(g, C.paper, 1.4);
        text(g, 'устранить недостатки', 86, -100, 7, C.ink);
        g.restore();
      }
      text(g, 'меняем требование', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      fig(g, bot, RX, 0, { sx: -1, ink: ORG, far: ORG_FAR, bot: { blink: true } });
      sparks(g, 86, -92, seg(T, 2.1, 2.7), 10, 5);
    },
  };

  SC['as12-check'] = {
    dur: 7.5,
    width: 380,
    label: 'Три проверки претензии: нормы, факты и суммы, реквизиты — каждая с галочкой.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const docK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      claimDoc(g, -58, -116, docK, 0, 0);
      const checks = ['нормы', 'факты и суммы', 'реквизиты'];
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 1.2 + i * 0.7, 1.55 + i * 0.7)) * fade;
        if (k <= 0) { continue; }
        const cy = -100 + i * 24;
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, 20, cy - 10, 90, 20, 4); inkFill(g, C.paper, 1.4);
        text(g, checks[i], 62, cy + 3, 7, C.ink);
        g.restore();
        tickBadge(g, 106, cy - 10, T < 0 ? 0.9 : seg(T, 1.5 + i * 0.7, 1.8 + i * 0.7) * fade, 7);
      }
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.8, 4.2))));
      }
      text(g, 'проверяем претензию', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as12-razvyazka'] = {
    dur: 7,
    width: 380,
    label: 'Геннадий написал претензию, клиника вернула часть суммы — он вышел из спора с деньгами.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const HX = -104;
      let gena = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const docK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const doneK = T < 0 ? 0.9 : seg(T, 1.8, 2.2) * fade;
      const sayK = T < 0 ? 0 : E.back(seg(T, 2.6, 2.9)) * (1 - seg(T, 5.2, 5.5)) * fade;
      if (T >= 0) {
        gena = mix(gena, P({ hF: [24, -92], head: [7, -113] }, gena),
          E.soft(seg(T, 1.2, 1.6)) * (1 - E.soft(seg(T, 2.4, 2.8))));
      }
      claimDoc(g, 20, -116, docK, doneK, doneK);
      tickBadge(g, 52, -104, doneK, 8);
      text(g, 'часть денег вернули', 20, -34, 7, C.muted);
      fig(g, gena, HX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, HX, 'Геннадий', T < 0 ? 0.9 : fade);
      bubble(g, -20, -114, 'с деньгами, не с обидой', sayK, { tail: -30, size: 8 });
      sparks(g, 48, -110, seg(T, 1.8, 2.4), 10, 5);
    },
  };

  SC['as12-praktika'] = {
    dur: 7,
    width: 380,
    label: 'Практика: договор с перечнем услуг и промпт претензии, отправленный в ИИ-чат.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116, RX = 52;
      let vera = veraPose(t);
      let bot = botPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const dgK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const cardK = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      const doneK = T < 0 ? 0.9 : seg(T, 2.4, 2.8) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.6, 4.0))));
      }
      dogovor(g, -64, -118, dgK);
      if (cardK > 0) {
        g.save(); g.globalAlpha = Math.min(1, cardK);
        rr(g, 60, -118, 48, 34, 4); inkFill(g, C.paper, 1.4);
        text(g, 'промпт', 84, -108, 6.5, C.soft);
        for (let i = 0; i < 3; i++) ln(g, 68, -100 + i * 7, 100, -100 + i * 7, 1);
        g.restore();
      }
      tickBadge(g, 108, -128, doneK, 8);
      text(g, 'договор и промпт', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      fig(g, bot, RX, 0, { sx: -1, ink: ORG, far: ORG_FAR, bot: { glow: doneK, blink: true, happy: doneK > 0.3 } });
    },
  };

  SC['as12-bridge'] = {
    dur: 7,
    width: 380,
    label: 'Мостик к уроку про задержку рейса: самолёт, чемодан, стрелка дальше.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -112, MX = 112;
      let vera = veraPose(t);
      let max = maxPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const plK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const arK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      // самолёт
      if (plK > 0) {
        g.save(); g.globalAlpha = Math.min(1, plK);
        ln(g, -56, -100, -10, -110, 1.6);
        ln(g, -36, -104, -48, -96, 1.3);
        ln(g, -30, -105, -22, -98, 1.3);
        ln(g, -56, -100, -62, -94, 1.3);
        g.restore();
      }
      tag(g, 20, -112, 78, 'задержка рейса', arK, 7);
      if (arK > 0) {
        g.save(); g.globalAlpha = Math.min(1, arK);
        g.setLineDash([4, 4]);
        ln(g, 40, -70, 104, -70, 1.6);
        g.setLineDash([]);
        g.beginPath(); g.moveTo(104, -70); g.lineTo(94, -75); g.moveTo(104, -70); g.lineTo(94, -65);
        g.strokeStyle = C.ink; g.lineWidth = 1.6; g.stroke();
        g.restore();
        text(g, 'урок далее', 96, -54, 8, C.umber);
      }
      if (T >= 0) {
        max = mix(max, P({ head: [-6, -113] }, max), E.soft(seg(T, 0.6, 1.0)) * (1 - E.soft(seg(T, 1.8, 2.2))));
      }
      text(g, 'дальше — аэропорт', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      fig(g, max, MX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : fade);
    },
  };
})();
