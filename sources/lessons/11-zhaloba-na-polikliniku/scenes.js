// Урок 11 «Жалоба на поликлинику»: шестнадцать сцен.
// Ведущие: Вера (эксперт, ink) и Максим (вопрошатель, ink). Героиня — Тамара (ink).
// ИИ — оранжевый робот (только в сценах про промпт/чат).
// Load after stick.js: <stick-scene scene="as11-intro" play="view"></stick-scene>
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, fig, inkFill, rr, ln, text, seg, breathe, pulse, bubble, tickBadge, sparks } = R;

  const ORG = '#d97757', ORG_FAR = '#e8b7a3';
  const INK = C.ink, INK_FAR = C.far;
  const AMBER = C.amber || '#b45309';
  const RED = '#b91c1c';

  // единый стандарт курса: бейдж с именем у ног ведущего
  function nameBadge(g, x, name, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x - 17, -11, 34, 11, 3); inkFill(g, C.paper, 1.2);
    text(g, name, x, -2.8, 6, C.ink);
    g.restore();
  }

  // лист претензии (жалоба): шапка, строки, круглая печать, галочка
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

  // плашка с текстом
  function tag(g, cx, cy, w, s, k, size) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, cx - w / 2, cy - 9, w, 18, 4); inkFill(g, C.paper, 1.4);
    text(g, s, cx, cy + (size || 7) * 0.35, size || 7, C.ink);
    g.restore();
  }

  // полис ОМС
  function omcCard(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 62, h = 40;
    g.save(); g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 4); inkFill(g, C.paper, 1.5);
    rr(g, x + 6, y + 6, w - 12, 7, 2); inkFill(g, '#efe7df', 1);
    text(g, 'полис ОМС', x + w / 2, y + 9.5, 6, C.soft);
    for (let i = 0; i < 3; i++) ln(g, x + 7, y + 22 + i * 8, x + w - 7 - (i % 2) * 8, y + 22 + i * 8, 1.1);
    g.restore();
  }

  // талон; crossK — красный крест поверх
  function talon(g, x, y, k, crossK) {
    if (k <= 0) { return; }
    const w = 36, h = 48;
    g.save(); g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 3); inkFill(g, C.paper, 1.4);
    text(g, 'талон', x + w / 2, y + 10, 6, C.soft);
    for (let i = 0; i < 2; i++) ln(g, x + 6, y + 16 + i * 8, x + w - 12, y + 16 + i * 8, 1.1);
    g.setLineDash([2, 2]); ln(g, x + 4, y + 34, x + w - 4, y + 34, 1); g.setLineDash([]);
    g.restore();
    if (crossK > 0) {
      g.save(); g.globalAlpha = Math.min(1, crossK) * 0.9;
      ln(g, x + 3, y + 3, x + w - 3, y + h - 3, 2.2, RED);
      ln(g, x + w - 3, y + 3, x + 3, y + h - 3, 2.2, RED);
      g.restore();
    }
  }

  // направление к специалисту
  function napravlenie(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 58, h = 46;
    g.save(); g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 3); inkFill(g, C.paper, 1.5);
    rr(g, x + 7, y + 7, w - 14, 7, 2); inkFill(g, '#efe7df', 1);
    text(g, 'направление', x + w / 2, y + 9.5, 6, C.soft);
    for (let i = 0; i < 3; i++) ln(g, x + 8, y + 21 + i * 8, x + w - 8 - (i % 2) * 8, y + 21 + i * 8, 1.1);
    g.restore();
  }

  // блокнот фиксации (дата · имя · ответ)
  function bloknot(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 46, h = 56;
    g.save(); g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 3); inkFill(g, C.paper, 1.5);
    for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(x + w / 2, y + 6 + i * 6, 2, 0, Math.PI * 2); g.strokeStyle = C.ink; g.lineWidth = 1; g.stroke(); }
    for (let i = 0; i < 3; i++) ln(g, x + 6, y + 38 + i * 5, x + w - 12 - (i % 2) * 6, y + 38 + i * 5, 1);
    g.restore();
  }

  // окошко регистратуры
  function regOkno(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 60, h = 56;
    g.save(); g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 4); inkFill(g, C.paper, 1.5);
    rr(g, x + 10, y + 8, w - 20, 22, 3); inkFill(g, '#f4f4f4', 1.1);
    text(g, 'регистратура', x + w / 2, y + 19, 6, C.soft);
    ln(g, x + 4, y + 30, x + w - 4, y + 30, 1.2);
    for (let i = 0; i < 3; i++) ln(g, x + 10, y + 34, x + w - 10 - (i % 2) * 8, y + 34 + i * 6, 1);
    g.restore();
  }

  // терминал записи в холле
  function terminal(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 40, h = 58;
    g.save(); g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 3); inkFill(g, C.paper, 1.4);
    rr(g, x + 4, y + 6, w - 8, h - 22, 3); inkFill(g, '#f4f4f4', 1.1);
    for (let i = 0; i < 3; i++) ln(g, x + 8, y + 12 + i * 7, x + w - 8 - (i % 2) * 6, y + 12 + i * 7, 1);
    g.restore();
  }

  // книга жалоб и предложений
  function kniga(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 52, h = 40;
    g.save(); g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 3); inkFill(g, C.paper, 1.5);
    ln(g, x + 6, y + 4, x + 6, y + h - 4, 1.2);
    text(g, 'книга', x + w / 2 + 3, y + 12, 6, C.soft);
    text(g, 'жалоб', x + w / 2 + 3, y + 21, 6, C.soft);
    for (let i = 0; i < 3; i++) ln(g, x + 12, y + 27 + i * 4, x + w - 8, y + 27 + i * 4, 1);
    g.restore();
  }

  // конверт (заказное письмо)
  function konvert(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 48, h = 32;
    g.save(); g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 3); inkFill(g, C.paper, 1.4);
    g.beginPath(); g.moveTo(x + 4, y + 4); g.lineTo(x + w / 2, y + h / 2 + 3); g.lineTo(x + w - 4, y + 4); g.strokeStyle = C.ink; g.lineWidth = 1.1; g.stroke();
    g.restore();
  }

  // смартфон (горячая линия)
  function phone(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 26, h = 44;
    g.save(); g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 5); inkFill(g, C.paper, 1.5);
    rr(g, x + 3, y + 6, w - 6, h - 12, 2); inkFill(g, '#f4f4f4', 1);
    g.restore();
  }

  // позы
  function veraPose(t) { return breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t); }
  function maxPose(t) { return breathe(P({ hF: [10, -58], hB: [-4, -50], head: [-3, -114] }), t); }
  function botPose(t) { return breathe(P({ hF: [8, -56], hB: [-4, -50], head: [2, -116] }), t); }

  // ---------- сцены ----------

  SC['as11-intro'] = {
    dur: 7,
    width: 380,
    label: 'Вера и Максим представляются; в центре полис ОМС и зачёркнутый талон — знакомая стена «талонов нет».',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -110, MX = 110;
      let vera = veraPose(t);
      let max = maxPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const omcK = T < 0 ? 0.9 : E.back(seg(T, 0.5, 0.9)) * fade;
      const crossK = T < 0 ? 0.9 : seg(T, 1.4, 1.9) * fade;
      const sayK = T < 0 ? 0 : E.back(seg(T, 3.6, 3.9)) * (1 - seg(T, 5.8, 6.1)) * fade;
      if (T >= 0) {
        const talk = seg(T, 0.3, 0.6) * (1 - seg(T, 1.6, 1.9));
        const m = Math.abs(Math.sin(T * 10)) * 1.4 * talk;
        vera = Object.assign({}, vera, { head: [vera.head[0] + m * 0.4, vera.head[1] - m] });
        max = mix(max, P({ head: [-6, -113] }, max), E.soft(seg(T, 2.0, 2.4)) * (1 - E.soft(seg(T, 3.2, 3.6))));
      }
      omcCard(g, -24, -118, omcK);
      talon(g, 42, -126, omcK, crossK);
      text(g, 'поликлиника по полису ОМС', 0, -30, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      fig(g, max, MX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : fade);
      bubble(g, -40, -114, 'талонов нет', sayK, { tail: -68, size: 8 });
    },
  };

  SC['as11-story1'] = {
    dur: 7.5,
    width: 380,
    label: 'Тамара идёт за направлением к кардиологу, но талон зачёркнут: записи нет.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const HX = -92;
      let tamara = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const napK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const crossK = T < 0 ? 0.9 : seg(T, 1.3, 1.9) * fade;
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade;
      if (T >= 0) {
        tamara = mix(tamara, P({ hF: [24, -92], head: [7, -113] }, tamara),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 2.6, 3.0))));
      }
      napravlenie(g, 34, -118, napK);
      talon(g, 58, -48, napK, crossK);
      tag(g, 96, -118, 96, 'к кардиологу', tagK, 7);
      text(g, 'терапевт советует кардиолога', -40, -128, 7, C.muted);
      fig(g, tamara, HX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, HX, 'Тамара', T < 0 ? 0.9 : fade);
    },
  };

  SC['as11-story2'] = {
    dur: 7.5,
    width: 380,
    label: 'Тамара поднимает голос в регистратуре, но конфликт не рождает ни одного талона.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const HX = -84;
      let tamara = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const regK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      const sayK = T < 0 ? 0.9 : E.back(seg(T, 0.9, 1.2)) * (1 - seg(T, 2.8, 3.1)) * fade;
      const crossK = T < 0 ? 0.9 : seg(T, 3.2, 3.8) * fade;
      if (T >= 0) {
        // рука вверх — конфликт
        tamara = mix(tamara, P({ hF: [22, -128], hB: [-10, -128], head: [6, -117] }, tamara),
          E.soft(seg(T, 0.9, 1.3)) * (1 - E.soft(seg(T, 2.8, 3.2))));
      }
      regOkno(g, 40, -110, regK);
      talon(g, 96, -42, crossK, crossK);
      fig(g, tamara, HX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, HX, 'Тамара', T < 0 ? 0.9 : fade);
      bubble(g, -10, -114, 'буду жаловаться!', sayK, { tail: -28, size: 8 });
      sparks(g, 96, -52, seg(T, 3.2, 3.8), 10, 5);
    },
  };

  SC['as11-law'] = {
    dur: 7.5,
    width: 380,
    label: 'Вера объясняет: право на медпомощь и выбор врача, лист с печатью и две плашки.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -114;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const docK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const stampK = T < 0 ? 0.9 : seg(T, 1.0, 1.4) * fade;
      const t1 = T < 0 ? 0.9 : E.back(seg(T, 2.0, 2.4)) * fade;
      const t2 = T < 0 ? 0.9 : E.back(seg(T, 2.8, 3.2)) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [26, -100], head: [7, -113] }, vera),
          E.soft(seg(T, 1.6, 2.0)) * (1 - E.soft(seg(T, 4.0, 4.4))));
      }
      claimDoc(g, -52, -118, docK, stampK, 0);
      tag(g, 26, -112, 64, 'помощь', t1, 7.5);
      tag(g, 26, -82, 74, 'выбор врача', t2, 7.5);
      text(g, 'право на медпомощь', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as11-vybor'] = {
    dur: 7,
    width: 380,
    label: 'Смена поликлиники — заявление и зона обслуживания, а не «пришёл и требую».',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -114;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const docK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -92], head: [7, -113] }, vera),
          E.soft(seg(T, 1.2, 1.6)) * (1 - E.soft(seg(T, 3.2, 3.6))));
      }
      claimDoc(g, -30, -118, docK, 0, 0);
      tag(g, 60, -112, 74, 'заявление', tagK, 7);
      tag(g, 60, -82, 82, 'зона обслуживания', tagK, 7);
      text(g, 'смена поликлиники', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as11-napravlenie'] = {
    dur: 7,
    width: 380,
    label: 'Направление к специалисту выдаёт лечащий врач; при отказе просят записать причину.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -112;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const napK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 1.8, 2.2)) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.4, 1.8)) * (1 - E.soft(seg(T, 3.4, 3.8))));
      }
      napravlenie(g, 20, -118, napK);
      tag(g, 44, -64, 100, 'запишите причину отказа', tagK, 6.5);
      text(g, 'направление — от лечащего врача', -10, -130, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as11-fiksatsiya'] = {
    dur: 7,
    width: 380,
    label: 'Фиксация: блокнот с датой и именем, рядом книга жалоб и предложений.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -112;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const blK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const knK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 2.6, 3.0)) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -92], head: [7, -113] }, vera),
          E.soft(seg(T, 1.2, 1.6)) * (1 - E.soft(seg(T, 3.6, 4.0))));
      }
      bloknot(g, -18, -118, blK);
      kniga(g, 44, -112, knK);
      tag(g, 20, -48, 108, 'дата · имя · ответ', tagK, 7);
      text(g, 'фиксируем отказы', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as11-algoritm'] = {
    dur: 7.5,
    width: 380,
    label: 'Четыре шага: зафиксировать, направление, страховая, жалоба; Вера отсчитывает рукой.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -122;
      let vera = veraPose(t);
      const steps = ['зафиксировать', 'направление', 'страховая', 'жалоба'];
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

  SC['as11-oms'] = {
    dur: 7.5,
    width: 380,
    label: 'Страховщик по полису ОМС — помощник без оплаты: полис с телефоном горячей линии.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -112;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const omcK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const phK = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.6, 4.0))));
      }
      omcCard(g, -8, -118, omcK);
      phone(g, 54, -116, phK);
      tag(g, 44, -52, 94, 'помощник без оплаты', tagK, 7);
      text(g, 'страховщик по полису', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as11-prompt'] = {
    dur: 8,
    width: 380,
    label: 'Карточка промпта летит к роботу, робот выдаёт лист жалобы в страховую с галочкой.',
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
      text(g, 'жалоба в страховую', 70, -32, 6.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      fig(g, bot, RX, 0, { sx: -1, ink: ORG, far: ORG_FAR, bot: { glow: doneK, blink: true, happy: doneK > 0.3 } });
      sparks(g, 100, -122, seg(T, 4.5, 5.1), 10, 5);
    },
  };

  SC['as11-prompt2'] = {
    dur: 7,
    width: 380,
    label: 'В промпте меняется адресат: вместо страховой — Росздравнадзор, остальное то же.',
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
      // адресат меняется
      const a1 = Math.max(0, 1 - swap), a2 = swap;
      if (k1 > 0 && a1 > 0) {
        g.save(); g.globalAlpha = Math.min(1, k1) * a1;
        rr(g, 56, -112, 70, 20, 4); inkFill(g, C.paper, 1.4);
        text(g, 'в страховую', 91, -100, 7, C.ink);
        g.restore();
      }
      if (k2 > 0 && a2 > 0) {
        g.save(); g.globalAlpha = Math.min(1, k2) * a2;
        rr(g, 48, -112, 82, 20, 4); inkFill(g, C.paper, 1.4);
        text(g, 'в Росздравнадзор', 89, -100, 7, C.ink);
        g.restore();
      }
      text(g, 'меняем адресата', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      fig(g, bot, RX, 0, { sx: -1, ink: ORG, far: ORG_FAR, bot: { blink: true } });
      sparks(g, 89, -92, seg(T, 2.1, 2.7), 10, 5);
    },
  };

  SC['as11-roszdrav'] = {
    dur: 7.5,
    width: 380,
    label: 'Росздравнадзор: жалоба в конверте уходит заказным письмом, копию и дату сохраняем.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const docK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const konK = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.8, 4.2))));
      }
      claimDoc(g, -6, -118, docK, 0, 0);
      konvert(g, 52, -108, konK);
      tag(g, 52, -44, 96, 'заказное письмо', tagK, 7);
      text(g, 'Росздравнадзор', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as11-check'] = {
    dur: 7.5,
    width: 380,
    label: 'Три проверки готовой жалобы: нормы, факты, реквизиты — каждая с галочкой.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const docK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      claimDoc(g, -58, -116, docK, 0, 0);
      const checks = ['нормы', 'факты', 'реквизиты'];
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 1.2 + i * 0.7, 1.55 + i * 0.7)) * fade;
        if (k <= 0) { continue; }
        const cy = -100 + i * 24;
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, 24, cy - 10, 78, 20, 4); inkFill(g, C.paper, 1.4);
        text(g, checks[i], 60, cy + 3, 7, C.ink);
        g.restore();
        tickBadge(g, 100, cy - 10, T < 0 ? 0.9 : seg(T, 1.5 + i * 0.7, 1.8 + i * 0.7) * fade, 7);
      }
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.8, 4.2))));
      }
      text(g, 'проверяем жалобу от ИИ', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as11-razvyazka'] = {
    dur: 7,
    width: 380,
    label: 'Тамара позвонила в страховую — и талон нашёлся, кардиолог её принял.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const HX = -104;
      let tamara = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const phK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const talK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      const doneK = T < 0 ? 0.9 : seg(T, 2.4, 2.8) * fade;
      const sayK = T < 0 ? 0 : E.back(seg(T, 3.0, 3.3)) * (1 - seg(T, 5.4, 5.7)) * fade;
      if (T >= 0) {
        // телефон у головы
        tamara = mix(tamara, P({ hF: [14, -108], head: [3, -114] }, tamara),
          E.soft(seg(T, 0.8, 1.2)) * (1 - E.soft(seg(T, 2.0, 2.4))));
      }
      phone(g, -84, -118, phK);
      talon(g, 40, -112, talK, 0);
      tickBadge(g, 62, -104, doneK, 8);
      text(g, 'талон нашёлся', 40, -36, 7, C.muted);
      fig(g, tamara, HX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, HX, 'Тамара', T < 0 ? 0.9 : fade);
      bubble(g, -20, -114, 'талон нашёлся', sayK, { tail: -30, size: 8 });
      sparks(g, 58, -112, seg(T, 2.4, 3.0), 10, 5);
    },
  };

  SC['as11-praktika'] = {
    dur: 7,
    width: 380,
    label: 'Практика: полис с названием страховой и промпт, который отправляют в ИИ-чат.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116, RX = 52;
      let vera = veraPose(t);
      let bot = botPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const omcK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const cardK = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      const doneK = T < 0 ? 0.9 : seg(T, 2.4, 2.8) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.6, 4.0))));
      }
      omcCard(g, -60, -118, omcK);
      if (cardK > 0) {
        g.save(); g.globalAlpha = Math.min(1, cardK);
        rr(g, 60, -118, 48, 34, 4); inkFill(g, C.paper, 1.4);
        text(g, 'промпт', 84, -108, 6.5, C.soft);
        for (let i = 0; i < 3; i++) ln(g, 68, -100 + i * 7, 100, -100 + i * 7, 1);
        g.restore();
      }
      tickBadge(g, 108, -128, doneK, 8);
      text(g, 'полис и промпт', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      fig(g, bot, RX, 0, { sx: -1, ink: ORG, far: ORG_FAR, bot: { glow: doneK, blink: true, happy: doneK > 0.3 } });
    },
  };

  SC['as11-bridge'] = {
    dur: 7,
    width: 380,
    label: 'Мостик к уроку про частную клинику: чек и здание клиники, стрелка дальше.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -112, MX = 112;
      let vera = veraPose(t);
      let max = maxPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const kK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      const arK = T < 0 ? 0.9 : E.back(seg(T, 2.6, 3.0)) * fade;
      // здание клиники
      if (kK > 0) {
        g.save(); g.globalAlpha = Math.min(1, kK);
        rr(g, -56, -104, 46, 34, 3); inkFill(g, C.paper, 1.5);
        ln(g, -48, -96, -18, -96, 1.1);
        // крест-знак клиники
        ln(g, -33, -88, -33, -76, 1.4);
        ln(g, -39, -82, -27, -82, 1.4);
        g.restore();
      }
      tag(g, 20, -112, 76, 'частная клиника', tagK, 7);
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
      text(g, 'дальше — частная клиника', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      fig(g, max, MX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : fade);
    },
  };
})();
