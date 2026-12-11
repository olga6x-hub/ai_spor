// Урок 1 «Как работать с курсом и ИИ-помощником»: восемь сцен.
// Ведущие: Вера и Максим — оба чернильные (C.ink), различаются бейджем с именем у ног.
// ИИ — оранжевый робот (#d97757), только в сценах про промпты.
// Load after stick.js: <stick-scene scene="as1-intro" play="view"></stick-scene>
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, fig, inkFill, rr, ln, text, seg, breathe, pulse, bubble, tickBadge, sparks } = R;

  const ORG = '#d97757', ORG_FAR = '#e8b7a3';            // робот-ИИ (единственный цветной персонаж)
  const INK = C.ink, INK_FAR = C.far;                    // Вера
  const TEAL = C.ink, TEAL_FAR = C.far;                  // Максим — тот же чернильный стиль, что и Вера (как в ai-excel)
  const AMBER = C.amber || '#b45309';

  // ---------- общие пропы ----------

  // лист претензии: шапка-полоса, строки текста; stampK — круглая печать, doneK — галочка
  function claimDoc(g, x, y, k, stampK, doneK) {
    if (k <= 0) { return; }
    const w = 56, h = 72;
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 3); inkFill(g, C.paper, 1.5);
    // шапка
    rr(g, x + 8, y + 7, w - 16, 7, 2); inkFill(g, '#efe7df', 1);
    for (let i = 0; i < 5; i++) ln(g, x + 7, y + 22 + i * 9, x + w - 7 - (i % 2) * 8, y + 22 + i * 9, 1.1);
    // печать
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

  // бейдж с именем ведущего у ног (решение Ольги, сессия 2) — единый стандарт курса
  function nameBadge(g, x, name, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x - 17, -11, 34, 11, 3); inkFill(g, C.paper, 1.2);
    text(g, name, x, -2.8, 6, C.ink);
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

  // окно-браузер с заголовком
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

  // мини-иконки тем курса для as1-intro (в карточке 34×26)
  function miniIcon(g, cx, cy, kind) {
    g.save();
    g.strokeStyle = C.ink; g.lineWidth = 1.2;
    if (kind === 'phone') {
      rr(g, cx - 5, cy - 9, 10, 18, 2.5); g.stroke();
      g.beginPath(); g.moveTo(cx, cy - 2); g.lineTo(cx - 3, cy - 6); g.moveTo(cx, cy - 2); g.lineTo(cx + 3, cy + 3); g.stroke();
    } else if (kind === 'receipt') {
      g.strokeRect(cx - 6, cy - 8, 12, 16);
      ln(g, cx - 3, cy - 4, cx + 3, cy - 4, 1); ln(g, cx - 3, cy, cx + 3, cy, 1); ln(g, cx - 3, cy + 4, cx + 1, cy + 4, 1);
    } else if (kind === 'plane') {
      ln(g, cx - 8, cy + 2, cx + 8, cy - 2, 1.4);
      ln(g, cx - 1, cy, cx - 5, cy + 6, 1.2); ln(g, cx + 1, cy - 1, cx + 6, cy + 4, 1.2);
      ln(g, cx - 8, cy + 2, cx - 10, cy - 2, 1.2);
    } else if (kind === 'house') {
      g.strokeRect(cx - 6, cy - 1, 12, 8);
      g.beginPath(); g.moveTo(cx - 8, cy - 1); g.lineTo(cx, cy - 8); g.lineTo(cx + 8, cy - 1); g.stroke();
      g.strokeRect(cx - 2, cy + 3, 4, 4);
    }
    g.restore();
  }

  // позы по умолчанию
  function veraPose() { return breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), 0); }
  function maxPose() { return breathe(P({ hF: [10, -58], hB: [-4, -50], head: [-3, -114] }), 0); }

  // ---------- сцены ----------

  SC['as1-intro'] = {
    dur: 7,
    width: 380,
    label: 'Вера и Максим представляются; вокруг всплывают темы курса: смартфон, квитанция, самолёт, дом.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -105, MX = 105;
      let vera = breathe(P({ hF: [14, -66], hB: [-4, -52], head: [3, -114] }), t);
      let max = breathe(P({ hF: [10, -58], hB: [-4, -50], head: [-3, -114] }), t);
      let sayK = 0;
      const kinds = ['phone', 'receipt', 'plane', 'house'];
      const xs = [-66, -22, 22, 66];
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        const fade = 1 - seg(T, this.dur - 0.45, this.dur);
        sayK = E.back(seg(T, 3.6, 3.9)) * (1 - seg(T, 5.6, 5.9)) * fade;
        const talkV = seg(T, 0.3, 0.6) * (1 - seg(T, 1.6, 1.9));
        const mV = Math.abs(Math.sin(T * 10)) * 1.4 * talkV;
        vera = Object.assign({}, vera, { head: [vera.head[0] + mV * 0.4, vera.head[1] - mV] });
        max = mix(max, P({ head: [-6, -113] }, max), E.soft(seg(T, 2.0, 2.4)) * (1 - E.soft(seg(T, 3.2, 3.6))));
      }
      // карточки тем
      for (let i = 0; i < 4; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.5 + i * 0.55, 0.85 + i * 0.55)) * (1 - seg(T, this.dur - 0.45, this.dur));
        if (k <= 0) { continue; }
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, xs[i] - 17, -102, 34, 28, 4); inkFill(g, C.paper, 1.4);
        g.restore();
        miniIcon(g, xs[i], -88, kinds[i]);
      }
      text(g, 'ИИ в бытовых спорах', 0, -126, 9, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      fig(g, max, MX, 0, { sx: -1, ink: TEAL, far: TEAL_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : 1 - seg(T, this.dur - 0.45, this.dur));
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : 1 - seg(T, this.dur - 0.45, this.dur));
      bubble(g, -28, -114, 'защищаем свои права', sayK, { tail: -66, size: 8 });
      sparks(g, 0, -62, seg(T, 3.4, 4.0), 12, 6);
    },
  };

  SC['as1-map'] = {
    dur: 8,
    width: 380,
    label: 'Четыре ступеньки урока: история, алгоритм, промпт, практика; Максим отсчитывает их рукой.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      let max = breathe(P({ hF: [12, -70], hB: [-4, -50], head: [-3, -114] }), t);
      const steps = ['история', 'алгоритм', 'промпт', 'практика'];
      const xs = [-84, -28, 28, 84];
      const ys = [-52, -66, -80, -94];
      if (T >= 0) {
        // рука Максима отсчитывает четыре шага
        const at = [2.7, 3.4, 4.1, 4.8];
        let lift = 0;
        for (let i = 0; i < 4; i++) {
          const p = (T - at[i]) / 0.6;
          if (p > 0 && p < 1) { lift = Math.max(lift, Math.sin(Math.PI * p)); }
        }
        max = mix(max, P({ hF: [26, -104], head: [-6, -115] }, max), lift * 0.9);
      }
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      // пунктирная линия-ступень
      if (T < 0 || T > 0.4) {
        g.save();
        g.globalAlpha = 0.5 * fade;
        g.setLineDash([3, 4]);
        ln(g, xs[0] - 20, ys[0] + 16, xs[3] + 20, ys[3] + 16, 1);
        g.setLineDash([]);
        g.restore();
      }
      for (let i = 0; i < 4; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.5 + i * 0.55, 0.85 + i * 0.55)) * fade;
        if (k <= 0) { continue; }
        const active = T >= 0 && T > 2.7 + i * 0.7 && T < 3.4 + i * 0.7;
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, xs[i] - 31, ys[i] - 13, 62, 26, 5);
        inkFill(g, active ? C.butter : C.paper, 1.5);
        text(g, steps[i], xs[i], ys[i] + 3, 7.5, C.ink);
        g.restore();
      }
      const doneK = T < 0 ? 0 : seg(T, 5.4, 5.8) * fade;
      tickBadge(g, xs[3] + 38, ys[3] - 14, doneK, 9);
      text(g, 'как устроен каждый урок', 0, -126, 8, C.muted);
      fig(g, max, 128, 0, { sx: -1, ink: TEAL, far: TEAL_FAR });
      nameBadge(g, 128, 'Максим', T < 0 ? 0.9 : fade);
      sparks(g, xs[3] + 38, ys[3] - 20, seg(T, 5.4, 6.0), 12, 5);
    },
  };

  SC['as1-disclaimer'] = {
    dur: 7,
    width: 380,
    label: 'Документ с восклицательным знаком; Вера объясняет: сроки, суммы и статьи проверяем по актуальному закону.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      let vera = breathe(P({ hF: [22, -92], hB: [-4, -52], head: [4, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const docK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      claimDoc(g, -62, -118, docK, 0, 0);
      // восклицательный знак на документе
      const exK = T < 0 ? 0.9 : E.back(seg(T, 1.0, 1.3)) * fade;
      if (exK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, exK);
        g.beginPath(); g.arc(-14, -108, 8, 0, Math.PI * 2);
        g.fillStyle = C.butter; g.fill();
        g.strokeStyle = C.ink; g.lineWidth = 1.4; g.stroke();
        text(g, '!', -14, -104.5, 11, C.ink);
        g.restore();
      }
      // три проверяемых тега
      const tags = ['сроки', 'суммы', 'статьи'];
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 2.0 + i * 0.6, 2.35 + i * 0.6)) * fade;
        tag(g, -92 + i * 62, -22, 56, tags[i], k, 7.5);
      }
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [26, -100], head: [7, -113] }, vera),
          E.soft(seg(T, 1.8, 2.2)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      text(g, 'проверяйте актуальность', 40, -128, 8, C.muted);
      fig(g, vera, -118, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, -118, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, -14, -122, seg(T, 1.0, 1.6), 10, 5);
    },
  };

  SC['as1-window'] = {
    dur: 7.5,
    width: 380,
    label: 'Два окна рядом: урок и чат с нейросетью; карточка промпта перелетает из урока в чат.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      let max = breathe(P({ hF: [10, -58], hB: [-4, -50], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const wK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      browserWin(g, -152, -112, 104, 84, 'урок', wK);
      browserWin(g, 48, -112, 104, 84, 'ИИ-чат', wK);
      // строки внутри окон
      if (wK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, wK) * 0.9;
        for (let i = 0; i < 4; i++) ln(g, -144, -92 + i * 10, -96 + (i % 2) * 8, -92 + i * 10, 1.1);
        // пузыри чата справа
        rr(g, 56, -94, 44, 12, 5); inkFill(g, '#f4f4f4', 1.1);
        rr(g, 84, -76, 60, 12, 5); inkFill(g, C.butterSoft || '#fdf0e7', 1.1);
        g.restore();
      }
      // перелёт карточки промпта
      const fly = T < 0 ? 0 : E.soft(seg(T, 1.2, 2.4));
      const cardK = T < 0 ? 0 : (E.back(seg(T, 0.7, 1.0)) * (1 - seg(T, 2.3, 2.6))) * fade;
      if (cardK > 0) {
        const cx = -90 + 180 * fly;
        const cy = -64 - 26 * Math.sin(Math.PI * fly);
        g.save();
        g.globalAlpha = Math.min(1, cardK);
        rr(g, cx - 16, cy - 11, 32, 22, 3); inkFill(g, C.paper, 1.4);
        ln(g, cx - 11, cy - 4, cx + 11, cy - 4, 1); ln(g, cx - 11, cy + 1, cx + 7, cy + 1, 1); ln(g, cx - 11, cy + 6, cx + 9, cy + 6, 1);
        g.restore();
      }
      // промпт вставлен в чат
      const inK = T < 0 ? 0 : seg(T, 2.5, 2.9) * fade;
      if (inK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, inK);
        rr(g, 56, -60, 88, 14, 4); inkFill(g, C.butter, 1.2);
        text(g, 'промпт вставлен', 100, -50.5, 6.5, C.ink);
        g.restore();
        tickBadge(g, 148, -66, inK, 7);
      }
      // Максим смотрит из урока в чат
      if (T >= 0) {
        max = mix(max, P({ head: [-7, -113] }, max), E.soft(seg(T, 0.8, 1.2)) * (1 - E.soft(seg(T, 1.6, 2.0))));
        max = mix(max, P({ head: [7, -113], hF: [24, -92] }, max), E.soft(seg(T, 2.2, 2.6)) * (1 - E.soft(seg(T, 4.2, 4.6))));
      }
      fig(g, max, 0, 0, { sx: 1, ink: TEAL, far: TEAL_FAR });
      nameBadge(g, 0, 'Максим', T < 0 ? 0.9 : fade);
      text(g, 'два окна: урок и нейросеть', 0, -126, 8, C.muted);
      sparks(g, 100, -70, seg(T, 2.5, 3.1), 10, 5);
    },
  };

  SC['as1-formula'] = {
    dur: 8,
    width: 380,
    label: 'Пять блоков формулы промпта собираются в ряд: роль, контекст, задача, формат, тон.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      let vera = breathe(P({ hF: [12, -70], hB: [-4, -52], head: [3, -114] }), t);
      const blocks = ['роль', 'контекст', 'задача', 'формат', 'тон'];
      const xs = [-96, -48, 0, 48, 96];
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const allK = T < 0 ? 0 : seg(T, 4.6, 5.0) * fade;
      for (let i = 0; i < 5; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.4 + i * 0.5, 0.75 + i * 0.5)) * fade;
        if (k <= 0) { continue; }
        const drop = T < 0 ? 0 : (1 - E.soft(seg(T, 0.4 + i * 0.5, 0.75 + i * 0.5))) * -14;
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, xs[i] - 22, -76 + drop, 44, 22, 5);
        inkFill(g, allK > 0.3 ? C.butter : C.paper, 1.5);
        text(g, blocks[i], xs[i], -61.5 + drop, 7, C.ink);
        g.restore();
      }
      // рука Веры отсчитывает пять блоков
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
      tickBadge(g, 0, -94, doneK, 9);
      text(g, 'формула промпта', 0, -126, 8, C.muted);
      fig(g, vera, -128, 0, { sx: 1, ink: INK, far: INK_FAR });
      fig(g, breathe(P({ hF: [10, -58], hB: [-4, -50], head: [-3, -114] }), t), 128, 0, { sx: -1, ink: TEAL, far: TEAL_FAR });
      nameBadge(g, -128, 'Вера', T < 0 ? 0.9 : fade);
      nameBadge(g, 128, 'Максим', T < 0 ? 0.9 : fade);
      sparks(g, 0, -100, seg(T, 5.2, 5.8), 12, 6);
    },
  };

  SC['as1-example'] = {
    dur: 8,
    width: 380,
    label: 'Карточка промпта про чайник летит к роботу; робот думает и выдаёт лист претензии с галочкой.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const RX = 48;
      let bot = breathe(P({ hF: [8, -56], hB: [-4, -50], head: [2, -116] }), t);
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      let docK = 0, doneK = 0, stampK = 0;
      // карточка промпта
      const fly = T < 0 ? 0 : E.soft(seg(T, 0.6, 1.7));
      const cardK = T < 0 ? 0.9 : (E.back(seg(T, 0.2, 0.5)) * (1 - seg(T, 1.6, 2.0))) * fade;
      if (cardK > 0) {
        const cx = -88 + 108 * fly;
        const cy = -100 - 22 * Math.sin(Math.PI * fly);
        g.save();
        g.globalAlpha = Math.min(1, cardK);
        rr(g, cx - 23, cy - 17, 46, 34, 4); inkFill(g, C.paper, 1.4);
        text(g, 'чайник', cx, cy - 7, 6.5, C.soft);
        ln(g, cx - 17, cy, cx + 17, cy, 1); ln(g, cx - 17, cy + 6, cx + 11, cy + 6, 1); ln(g, cx - 17, cy + 12, cx + 14, cy + 12, 1);
        g.restore();
      }
      if (T >= 0) {
        // робот думает — не отвечает мгновенно
        bot = mix(bot, P({ head: [-4, -112], chest: [-1, -90] }, bot),
          E.soft(seg(T, 1.9, 2.3)) * (1 - E.soft(seg(T, 3.0, 3.4))));
        docK = seg(T, 3.1, 3.7) * fade;
        stampK = seg(T, 3.9, 4.3) * fade;
        doneK = seg(T, 4.5, 4.9) * fade;
        vera = mix(vera, P({ head: [7, -113] }, vera), E.soft(seg(T, 3.2, 3.6)) * (1 - E.soft(seg(T, 5.2, 5.6))));
      } else {
        docK = 0.9; stampK = 0.9;
      }
      claimDoc(g, 100, -116, docK, stampK, doneK);
      if (docK > 0.5) text(g, 'черновик готов', 128, -34, 6, C.muted);
      fig(g, vera, -128, 0, { sx: 1, ink: INK, far: INK_FAR });
      fig(g, bot, RX, 0, { sx: -1, ink: ORG, far: ORG_FAR, bot: { glow: doneK, blink: true, happy: doneK > 0.3 } });
      nameBadge(g, -128, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 110, -122, seg(T, 4.5, 5.1), 10, 5);
    },
  };

  SC['as1-check'] = {
    dur: 7.5,
    width: 380,
    label: 'Лупа проверяет лист претензии; справа загораются три проверки: статьи закона, сроки и суммы, реквизиты.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const docK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      claimDoc(g, -58, -118, docK, 0, 0);
      // лупа над строками документа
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
      // три проверки
      const checks = ['статьи закона', 'сроки и суммы', 'реквизиты'];
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 1.2 + i * 0.7, 1.55 + i * 0.7)) * fade;
        if (k <= 0) { continue; }
        const cy = -104 + i * 26;
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, 30, cy - 10, 96, 20, 4); inkFill(g, C.paper, 1.4);
        text(g, (i + 1) + '. ' + checks[i], 74, cy + 3, 7, C.ink);
        g.restore();
        tickBadge(g, 118, cy - 10, T < 0 ? 0.9 : seg(T, 1.5 + i * 0.7, 1.8 + i * 0.7) * fade, 7);
      }
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.6, 4.0))));
      }
      text(g, 'проверяем ответ нейросети', 0, -130, 8, C.muted);
      fig(g, vera, -116, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, -116, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 78, -40, seg(T, 3.4, 4.0), 12, 6);
    },
  };

  SC['as1-bridge'] = {
    dur: 7,
    width: 380,
    label: 'Смартфон с трещиной на экране — история Марины; стрелка ведёт к уроку два.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const phK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const crackK = T < 0 ? 1 : seg(T, 1.2, 2.2);
      phoneCrack(g, -92, -118, phK, crackK);
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade;
      tag(g, -72, -28, 110, 'Марина и смартфон', tagK, 7);
      // стрелка к уроку 2
      const arK = T < 0 ? 0.9 : E.back(seg(T, 3.2, 3.6)) * fade;
      if (arK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, arK);
        g.setLineDash([4, 4]);
        ln(g, -8, -66, 92, -66, 1.6);
        g.setLineDash([]);
        g.beginPath(); g.moveTo(92, -66); g.lineTo(82, -71); g.moveTo(92, -66); g.lineTo(82, -61);
        g.strokeStyle = C.ink; g.lineWidth = 1.6; g.stroke();
        g.restore();
        const pl = T < 0 ? 0 : pulse(t, 5, 1.6, 1);
        text(g, 'урок два', 118, -70 - pl, 9, C.umber);
      }
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [-6, -96], head: [-6, -113] }, vera),
          E.soft(seg(T, 0.9, 1.3)) * (1 - E.soft(seg(T, 2.6, 3.0))));
      }
      text(g, 'дальше — история Марины', 10, -128, 8, C.muted);
      fig(g, vera, 30, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, 30, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, -72, -122, seg(T, 2.4, 3.0), 10, 5);
    },
  };
})();
