// Урок 14 «Спор с железнодорожным перевозчиком»: шестнадцать сцен.
// Ведущие: Вера (эксперт, ink) и Максим (вопрошатель, ink). Героиня — Надежда (ink).
// ИИ — оранжевый робот (только в сценах про промпт/чат).
// Load after stick.js: <stick-scene scene="as14-intro" play="view"></stick-scene>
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

  // жёлтая плашка-статус
  function warnPill(g, cx, cy, s, k, size) {
    if (k <= 0) { return; }
    g.save(); g.globalAlpha = Math.min(1, k);
    const w = s.length * (size || 7) * 0.55 + 16;
    rr(g, cx - w / 2, cy - 8, w, 16, 8); inkFill(g, C.butter, 1.2);
    text(g, s, cx, cy + (size || 7) * 0.35, size || 7, C.ink);
    g.restore();
  }

  // вагон поезда
  function vagon(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 62, h = 34;
    g.save(); g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 4); inkFill(g, C.paper, 1.5);
    rr(g, x + 2, y + 6, 5, h - 10, 2); inkFill(g, '#f4f4f4', 1);
    for (let i = 0; i < 3; i++) { rr(g, x + 9 + i * 17, y + 6, 12, 10, 2); inkFill(g, '#f4f4f4', 1); }
    g.beginPath(); g.arc(x + 16, y + h, 6, 0, Math.PI * 2); g.strokeStyle = C.ink; g.lineWidth = 1.3; g.stroke();
    g.beginPath(); g.arc(x + 48, y + h, 6, 0, Math.PI * 2); g.stroke();
    g.restore();
  }

  // поезд с локомотивом (для ввода и мостика)
  function train(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 66, h = 26;
    g.save(); g.globalAlpha = Math.min(1, k);
    rr(g, x + 16, y, w - 16, h, 4); inkFill(g, C.paper, 1.5);
    for (let i = 0; i < 3; i++) { rr(g, x + 22 + i * 15, y + 5, 9, 8, 2); inkFill(g, '#f4f4f4', 1); }
    rr(g, x + 6, y - 8, 8, 8, 2); inkFill(g, C.paper, 1.2);
    g.beginPath(); g.arc(x + 28, y + h, 5, 0, Math.PI * 2); g.strokeStyle = C.ink; g.lineWidth = 1.3; g.stroke();
    g.beginPath(); g.arc(x + 56, y + h, 5, 0, Math.PI * 2); g.stroke();
    g.restore();
  }

  // термометр; hotK — красная ртуть (жара)
  function termometr(g, x, y, k, hotK) {
    if (k <= 0) { return; }
    g.save(); g.globalAlpha = Math.min(1, k);
    rr(g, x - 3, y - 20, 6, 20, 3); inkFill(g, C.paper, 1.2);
    g.beginPath(); g.arc(x, y + 2, 4, 0, Math.PI * 2); inkFill(g, C.paper, 1.2);
    if (hotK > 0) {
      g.globalAlpha = Math.min(1, k) * Math.min(1, hotK);
      g.fillStyle = RED;
      g.fillRect(x - 1.5, y - 7, 3, 7);
      g.beginPath(); g.arc(x, y + 2, 3, 0, Math.PI * 2); g.fill();
      g.globalAlpha = Math.min(1, k);
    }
    g.restore();
  }

  // акт о неисправности
  function akt(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 54, h = 42;
    g.save(); g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 3); inkFill(g, C.paper, 1.5);
    rr(g, x + 7, y + 7, w - 14, 7, 2); inkFill(g, '#efe7df', 1);
    text(g, 'акт', x + w / 2, y + 9.5, 6, C.soft);
    for (let i = 0; i < 3; i++) ln(g, x + 7, y + 20 + i * 7, x + w - 7 - (i % 2) * 8, y + 20 + i * 7, 1.1);
    g.restore();
  }

  // билет
  function bilet(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 58, h = 34;
    g.save(); g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 4); inkFill(g, C.paper, 1.5);
    ln(g, x + 40, y + 4, x + 40, y + h - 4, 1);
    text(g, 'билет', x + 18, y + 11, 6, C.soft);
    for (let i = 0; i < 2; i++) ln(g, x + 5, y + 19 + i * 6, x + 34, y + 19 + i * 6, 1);
    g.restore();
  }

  // правила перевозок (книга)
  function pravila(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 52, h = 40;
    g.save(); g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 3); inkFill(g, C.paper, 1.5);
    ln(g, x + 6, y + 4, x + 6, y + h - 4, 1.2);
    text(g, 'правила', x + w / 2 + 3, y + 13, 6, C.soft);
    text(g, 'перевозок', x + w / 2 + 3, y + 22, 6, C.soft);
    for (let i = 0; i < 2; i++) ln(g, x + 12, y + 28 + i * 4, x + w - 8, y + 28 + i * 4, 1);
    g.restore();
  }

  function veraPose(t) { return breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t); }
  function maxPose(t) { return breathe(P({ hF: [10, -58], hB: [-4, -50], head: [-3, -114] }), t); }
  function botPose(t) { return breathe(P({ hF: [8, -56], hB: [-4, -50], head: [2, -116] }), t); }

  // ---------- сцены ----------

  SC['as14-intro'] = {
    dur: 7,
    width: 380,
    label: 'Вера и Максим представляются; поезд дальнего следования и спор с перевозчиком.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -110, MX = 110;
      let vera = veraPose(t);
      let max = maxPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const trK = T < 0 ? 0.9 : E.back(seg(T, 0.5, 0.9)) * fade;
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      if (T >= 0) {
        const talk = seg(T, 0.3, 0.6) * (1 - seg(T, 1.6, 1.9));
        const m = Math.abs(Math.sin(T * 10)) * 1.4 * talk;
        vera = Object.assign({}, vera, { head: [vera.head[0] + m * 0.4, vera.head[1] - m] });
        max = mix(max, P({ head: [-6, -113] }, max), E.soft(seg(T, 2.0, 2.4)) * (1 - E.soft(seg(T, 3.2, 3.6))));
      }
      train(g, -48, -110, trK);
      tag(g, 44, -112, 82, 'дальнее следование', tagK, 7);
      text(g, 'поезд и перевозчик', 0, -30, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      fig(g, max, MX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : fade);
    },
  };

  SC['as14-story1'] = {
    dur: 7.5,
    width: 380,
    label: 'Надежда едет в духоте: кондиционер не работает, термометр вверх, поезд опоздал.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const HX = -92;
      let nadezhda = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const vgK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const hotK = T < 0 ? 0.9 : seg(T, 1.1, 1.6) * fade;
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 2.0, 2.4)) * fade;
      if (T >= 0) {
        nadezhda = mix(nadezhda, P({ hF: [20, -96], head: [6, -113] }, nadezhda),
          E.soft(seg(T, 0.8, 1.2)) * (1 - E.soft(seg(T, 2.2, 2.6))));
      }
      vagon(g, 34, -116, vgK);
      termometr(g, -8, -100, vgK, hotK);
      tag(g, 40, -62, 78, 'кондиционер молчит', tagK, 6.5);
      text(g, 'жара, поезд опоздал', 0, -130, 8, C.muted);
      fig(g, nadezhda, HX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, HX, 'Надежда', T < 0 ? 0.9 : fade);
    },
  };

  SC['as14-story2'] = {
    dur: 7.5,
    width: 380,
    label: 'Ошибка героини: устная просьба вместо акта, проблема осталась без фиксации.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const HX = -88;
      let nadezhda = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const akK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const crossK = T < 0 ? 0.9 : seg(T, 1.6, 2.2) * fade;
      const sayK = T < 0 ? 0.9 : E.back(seg(T, 0.9, 1.2)) * (1 - seg(T, 2.6, 2.9)) * fade;
      if (T >= 0) {
        nadezhda = mix(nadezhda, P({ hF: [20, -96], head: [6, -113] }, nadezhda),
          E.soft(seg(T, 0.6, 1.0)) * (1 - E.soft(seg(T, 2.0, 2.4))));
      }
      akt(g, 44, -112, akK);
      if (crossK > 0) {
        g.save(); g.globalAlpha = Math.min(1, crossK) * 0.9;
        ln(g, 47, -115, 95, -67, 2.2, RED);
        ln(g, 95, -115, 47, -67, 2.2, RED);
        g.restore();
      }
      fig(g, nadezhda, HX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, HX, 'Надежда', T < 0 ? 0.9 : fade);
      bubble(g, -20, -114, 'не работает, что поделать', sayK, { tail: -28, size: 8 });
      sparks(g, 71, -90, seg(T, 1.6, 2.2), 10, 5);
    },
  };

  SC['as14-uzht'] = {
    dur: 7,
    width: 380,
    label: 'Устав железнодорожного транспорта: штраф за опоздание, возврат билета.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const bK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const pillK = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.4, 3.8))));
      }
      bilet(g, -20, -118, bK);
      warnPill(g, 46, -112, 'штраф за опоздание', pillK, 7);
      tag(g, 40, -60, 86, 'устав транспорта', tagK, 7);
      text(g, 'права пассажира', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as14-bilet'] = {
    dur: 7,
    width: 380,
    label: 'Возврат билета: сами передумали или поезд отменили — разные основания.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const bK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const t1 = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      const t2 = T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.4, 3.8))));
      }
      bilet(g, -22, -118, bK);
      tag(g, 42, -100, 82, 'сами сдали', t1, 7);
      tag(g, 42, -72, 88, 'поезд отменили', t2, 7);
      text(g, 'возврат билета', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as14-zozpp'] = {
    dur: 7,
    width: 380,
    label: 'Кондиционер — через закон о правах потребителей: услуга некачественная.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const tmK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const hotK = T < 0 ? 0.9 : seg(T, 1.0, 1.4) * fade;
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 1.8, 2.2)) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.4, 1.8)) * (1 - E.soft(seg(T, 3.2, 3.6))));
      }
      termometr(g, 24, -100, tmK, hotK);
      tag(g, 40, -60, 104, 'некачественная услуга', tagK, 6.5);
      claimDoc(g, -52, -116, tmK, 0, 0);
      text(g, 'кондиционер через закон', 0, -130, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as14-fiksatsiya'] = {
    dur: 7,
    width: 380,
    label: 'Фиксация в пути: акт от начальника поезда — самый сильный документ.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const akK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const doneK = T < 0 ? 0.9 : seg(T, 1.4, 1.8) * fade;
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.2, 3.6))));
      }
      akt(g, -16, -116, akK);
      tickBadge(g, 16, -104, doneK, 8);
      tag(g, 42, -60, 96, 'начальник поезда', tagK, 7);
      text(g, 'фиксируем неисправность', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as14-algoritm'] = {
    dur: 7.5,
    width: 380,
    label: 'Четыре шага: зафиксировать, сфотографировать, билет, претензия.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -122;
      let vera = veraPose(t);
      const steps = ['зафиксировать', 'сфотографировать', 'билет', 'претензия'];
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
        text(g, steps[i], xs[i], -61.5, 5.5, C.ink);
        g.restore();
      }
      const doneK = T < 0 ? 0 : seg(T, 5.2, 5.6) * fade;
      tickBadge(g, 110, -94, doneK, 8);
      text(g, 'порядок действий', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as14-pravila'] = {
    dur: 7,
    width: 380,
    label: 'Правила перевозок: сроки и порядок возврата и претензий — в открытом доступе.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const prK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 1.8, 2.2)) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.4, 1.8)) * (1 - E.soft(seg(T, 3.2, 3.6))));
      }
      pravila(g, -14, -116, prK);
      tag(g, 46, -64, 96, 'сроки и порядок', tagK, 7);
      text(g, 'правила перевозок', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as14-prompt'] = {
    dur: 8,
    width: 380,
    label: 'Карточка промпта летит к роботу, робот выдаёт претензию о возврате части стоимости.',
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

  SC['as14-prompt2'] = {
    dur: 7,
    width: 380,
    label: 'Меняем контекст: вместо кондиционера — опоздание, претензия о возмещении.',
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
        rr(g, 50, -112, 76, 20, 4); inkFill(g, C.paper, 1.4);
        text(g, 'кондиционер', 88, -100, 7, C.ink);
        g.restore();
      }
      if (k2 > 0 && a2 > 0) {
        g.save(); g.globalAlpha = Math.min(1, k2) * a2;
        rr(g, 52, -112, 76, 20, 4); inkFill(g, C.paper, 1.4);
        text(g, 'опоздание', 90, -100, 7, C.ink);
        g.restore();
      }
      text(g, 'меняем контекст', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      fig(g, bot, RX, 0, { sx: -1, ink: ORG, far: ORG_FAR, bot: { blink: true } });
      sparks(g, 90, -92, seg(T, 2.1, 2.7), 10, 5);
    },
  };

  SC['as14-rospotreb'] = {
    dur: 7,
    width: 380,
    label: 'Роспотребнадзор и Ространснадзор: жалоба на перевозчика, копия претензии прилагается.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const docK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const t1 = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      const t2 = T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.6, 4.0))));
      }
      claimDoc(g, -34, -116, docK, 0, 0);
      tag(g, 44, -106, 90, 'Роспотребнадзор', t1, 6.5);
      tag(g, 44, -78, 86, 'Ространснадзор', t2, 6.5);
      text(g, 'надзор за перевозчиком', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as14-check'] = {
    dur: 7.5,
    width: 380,
    label: 'Три проверки претензии: нормы, факты и даты, реквизиты — каждая с галочкой.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const docK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      claimDoc(g, -58, -116, docK, 0, 0);
      const checks = ['нормы', 'факты и даты', 'реквизиты'];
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

  SC['as14-razvyazka'] = {
    dur: 7,
    width: 380,
    label: 'Надежда написала претензию с фото и перепиской, перевозчик вернул часть стоимости.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const HX = -104;
      let nadezhda = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const docK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const doneK = T < 0 ? 0.9 : seg(T, 1.8, 2.2) * fade;
      const sayK = T < 0 ? 0 : E.back(seg(T, 2.6, 2.9)) * (1 - seg(T, 5.2, 5.5)) * fade;
      if (T >= 0) {
        nadezhda = mix(nadezhda, P({ hF: [24, -92], head: [7, -113] }, nadezhda),
          E.soft(seg(T, 1.2, 1.6)) * (1 - E.soft(seg(T, 2.4, 2.8))));
      }
      claimDoc(g, 20, -116, docK, doneK, doneK);
      tickBadge(g, 52, -104, doneK, 8);
      text(g, 'часть стоимости вернули', 20, -34, 7, C.muted);
      fig(g, nadezhda, HX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, HX, 'Надежда', T < 0 ? 0.9 : fade);
      bubble(g, -20, -114, 'часть вернули', sayK, { tail: -30, size: 8 });
      sparks(g, 48, -110, seg(T, 1.8, 2.4), 10, 5);
    },
  };

  SC['as14-praktika'] = {
    dur: 7,
    width: 380,
    label: 'Практика: вагон и факты поездки, промпт отправляется в ИИ-чат.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116, RX = 52;
      let vera = veraPose(t);
      let bot = botPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const vgK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const cardK = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      const doneK = T < 0 ? 0.9 : seg(T, 2.4, 2.8) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.6, 4.0))));
      }
      vagon(g, -62, -116, vgK);
      if (cardK > 0) {
        g.save(); g.globalAlpha = Math.min(1, cardK);
        rr(g, 60, -118, 48, 34, 4); inkFill(g, C.paper, 1.4);
        text(g, 'промпт', 84, -108, 6.5, C.soft);
        for (let i = 0; i < 3; i++) ln(g, 68, -100 + i * 7, 100, -100 + i * 7, 1);
        g.restore();
      }
      tickBadge(g, 108, -128, doneK, 8);
      text(g, 'факты и промпт', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      fig(g, bot, RX, 0, { sx: -1, ink: ORG, far: ORG_FAR, bot: { glow: doneK, blink: true, happy: doneK > 0.3 } });
    },
  };

  SC['as14-bridge'] = {
    dur: 7,
    width: 380,
    label: 'Мостик к тесту модуля: галочки за пройденные темы, стрелка к проверке.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -112, MX = 112;
      let vera = veraPose(t);
      let max = maxPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const items = ['поликлиника', 'клиника', 'самолёт', 'поезд'];
      const xs = [-74, -24, 26, 76];
      for (let i = 0; i < 4; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.4 + i * 0.4, 0.75 + i * 0.4)) * fade;
        if (k <= 0) { continue; }
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, xs[i] - 24, -110, 48, 20, 4); inkFill(g, C.paper, 1.4);
        text(g, items[i], xs[i], -97, 6.5, C.ink);
        g.restore();
        tickBadge(g, xs[i], -122, T < 0 ? 0.9 : seg(T, 0.8 + i * 0.4, 1.05 + i * 0.4) * fade, 7);
      }
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 2.6, 3.0)) * fade;
      warnPill(g, 0, -66, 'тест модуля', tagK, 8);
      if (T >= 0) {
        max = mix(max, P({ head: [-6, -113] }, max), E.soft(seg(T, 0.6, 1.0)) * (1 - E.soft(seg(T, 1.8, 2.2))));
      }
      text(g, 'дальше — тест модуля', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      fig(g, max, MX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : fade);
    },
  };
})();
