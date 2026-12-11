// Урок 10 «Спор с оператором связи»: шестнадцать сцен про лишние списания.
// Ведущие: Вера (эксперт, ink) и Максим (вопрошатель, ink). Героиня истории — Виктория.
// ИИ — оранжевый робот, только в сценах про промпт/чат. Мир: x ∈ [−164, +164], y ∈ [−139, 0].
// Load after stick.js: <stick-scene scene="as10-intro" play="view"></stick-scene>
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, fig, inkFill, rr, ln, text, seg, breathe, pulse, bubble, tickBadge, sparks } = R;

  const ORG = '#d97757', ORG_FAR = '#e8b7a3';            // робот-ИИ
  const INK = C.ink, INK_FAR = C.far;                    // люди — чернильные
  const AMBER = C.amber || '#b45309';
  const RED = '#b91c1c';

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

  function envelope(g, x, y, k, crossK) {
    if (k <= 0) { return; }
    const w = 48, h = 32;
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 3); inkFill(g, C.paper, 1.5);
    g.beginPath();
    g.moveTo(x, y); g.lineTo(x + w / 2, y + 18); g.lineTo(x + w, y);
    g.strokeStyle = C.ink; g.lineWidth = 1.2; g.stroke();
    if (crossK > 0) {
      g.globalAlpha = Math.min(1, k) * Math.min(1, crossK);
      g.strokeStyle = RED; g.lineWidth = 2;
      ln(g, x + 6, y + 6, x + w - 6, y + h - 6, 2, RED);
      ln(g, x + w - 6, y + 6, x + 6, y + h - 6, 2, RED);
    }
    g.restore();
  }

  function shield(g, x, y, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    g.beginPath();
    g.moveTo(x, y); g.lineTo(x + 18, y + 6); g.lineTo(x + 18, y + 18);
    g.lineTo(x, y + 28); g.lineTo(x - 18, y + 18); g.lineTo(x - 18, y + 6);
    g.closePath();
    inkFill(g, C.paper, 1.6);
    g.strokeStyle = C.ink; g.lineWidth = 1.2;
    g.beginPath(); g.moveTo(x - 7, y + 14); g.lineTo(x - 2, y + 20); g.lineTo(x + 8, y + 8); g.stroke();
    g.restore();
  }

  function magnifier(g, x, y, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    g.beginPath(); g.arc(x, y, 9, 0, Math.PI * 2);
    g.strokeStyle = C.ink; g.lineWidth = 1.6; g.stroke();
    ln(g, x + 7, y + 7, x + 13, y + 13, 1.8);
    g.restore();
  }

  function promptCard(g, cx, cy, k, s) {
    if (k <= 0) { return; }
    const w = 60, h = 34;
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, cx - w / 2, cy - h / 2, w, h, 4); inkFill(g, C.paper, 1.4);
    text(g, s, cx, cy - 9, 6.5, C.soft);
    ln(g, cx - 24, cy - 1, cx + 24, cy - 1, 1);
    ln(g, cx - 24, cy + 5, cx + 18, cy + 5, 1);
    ln(g, cx - 24, cy + 11, cx + 20, cy + 11, 1);
    g.restore();
  }

  // телефон с антенной и волнами сигнала (оператор связи)
  function phoneAntenna(g, x, y, k, sigK) {
    if (k <= 0) { return; }
    const w = 30, h = 48;
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 6); inkFill(g, C.paper, 1.6);
    rr(g, x + 4, y + 7, w - 8, h - 14, 3); inkFill(g, '#f4f4f4', 1.1);
    g.strokeStyle = C.ink; g.lineWidth = 1.2;
    ln(g, x + w / 2, y, x + w / 2, y - 8, 1.2);
    if (sigK > 0) {
      g.globalAlpha = Math.min(1, k) * Math.min(1, sigK);
      for (let i = 0; i < 2; i++) {
        g.beginPath();
        g.arc(x + w / 2, y - 8, 4 + i * 4, -Math.PI / 2 - 0.6, -Math.PI / 2 + 0.6);
        g.stroke();
      }
    }
    g.restore();
  }

  // роутер с антеннами
  function router(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 40, h = 16;
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 4); inkFill(g, C.paper, 1.5);
    g.strokeStyle = C.ink; g.lineWidth = 1.2;
    ln(g, x + 8, y, x + 8, y - 8, 1.2);
    ln(g, x + w - 8, y, x + w - 8, y - 8, 1.2);
    for (let i = 0; i < 3; i++) {
      g.beginPath(); g.arc(x + 12 + i * 6, y + 8, 1.5, 0, Math.PI * 2);
      g.fillStyle = C.soft; g.fill();
    }
    g.restore();
  }

  // детализация счёта: строки, одна подсвечена (лишняя услуга)
  function detailList(g, x, y, k, markIdx) {
    if (k <= 0) { return; }
    const w = 56, h = 52;
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 4); inkFill(g, C.paper, 1.5);
    rr(g, x + 6, y + 5, w - 12, 6, 2); inkFill(g, '#efe7df', 1);
    for (let i = 0; i < 5; i++) {
      const yy = y + 16 + i * 7;
      if (markIdx === i) {
        g.fillStyle = C.butter;
        g.fillRect(x + 4, yy - 3, w - 8, 7);
        g.strokeStyle = C.ink; g.lineWidth = 0.8; g.strokeRect(x + 4, yy - 3, w - 8, 7);
      } else {
        ln(g, x + 6, yy, x + w - 6 - (i % 2) * 6, yy, 1);
      }
    }
    g.restore();
  }

  // смартфон (для скриншотов)
  function smartphone(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 28, h = 46;
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 6); inkFill(g, C.paper, 1.6);
    rr(g, x + 3, y + 6, w - 6, h - 14, 3); inkFill(g, '#f4f4f4', 1.1);
    g.beginPath(); g.arc(x + w / 2, y + 5, 1.5, 0, Math.PI * 2);
    g.fillStyle = C.soft; g.fill();
    g.restore();
  }

  // спидометр со стрелкой (скорость)
  function gauge(g, x, y, k, needleK) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    g.beginPath(); g.arc(x, y, 14, Math.PI, 0); g.strokeStyle = C.ink; g.lineWidth = 1.6; g.stroke();
    g.beginPath(); g.arc(x, y, 10, Math.PI, 0); g.strokeStyle = C.soft; g.lineWidth = 0.7; g.stroke();
    if (needleK > 0) {
      g.save();
      g.translate(x, y);
      g.rotate(-0.5 + Math.min(1, needleK) * 1.2);
      ln(g, 0, 0, 11, 0, 1.6);
      g.restore();
    }
    g.restore();
  }

  // мини-иконки модуля (для bridge)
  function miniIcon(g, cx, cy, kind) {
    g.save();
    g.strokeStyle = C.ink; g.lineWidth = 1.2;
    if (kind === 'bank') {
      g.strokeRect(cx - 8, cy - 2, 16, 10);
      g.beginPath(); g.moveTo(cx - 10, cy - 2); g.lineTo(cx, cy - 10); g.lineTo(cx + 10, cy - 2); g.stroke();
      g.strokeRect(cx - 4, cy + 2, 3, 6); g.strokeRect(cx + 1, cy + 2, 3, 6);
    } else if (kind === 'policy') {
      g.strokeRect(cx - 6, cy - 9, 12, 18);
      g.beginPath(); g.moveTo(cx - 4, cy - 4); g.lineTo(cx, cy - 7); g.lineTo(cx + 4, cy - 4); g.stroke();
      ln(g, cx - 4, cy, cx + 4, cy, 1); ln(g, cx - 4, cy + 4, cx + 2, cy + 4, 1);
    } else if (kind === 'phone') {
      rr(g, cx - 4, cy - 8, 8, 16, 2); g.stroke();
      ln(g, cx, cy - 1, cx, cy - 6, 1.2); ln(g, cx, cy - 4, cx + 2, cy - 4, 1.2);
    }
    g.restore();
  }

  function veraPose() { return breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), 0); }
  function maxPose() { return breathe(P({ hF: [10, -58], hB: [-4, -50], head: [-3, -114] }), 0); }

  // ---------- сцены ----------

  SC['as10-intro'] = {
    dur: 7,
    width: 380,
    label: 'Вера и Максим представляют последний урок модуля: оператор связи, телефон и роутер.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -105, MX = 105;
      let vera = breathe(P({ hF: [14, -66], hB: [-4, -52], head: [3, -114] }), t);
      let max = breathe(P({ hF: [10, -58], hB: [-4, -50], head: [-3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const phK = T < 0 ? 0.9 : E.back(seg(T, 0.5, 0.9)) * fade;
      phoneAntenna(g, -56, -114, phK, T < 0 ? 0.9 : seg(T, 1.4, 1.8));
      const roK = T < 0 ? 0.9 : E.back(seg(T, 1.8, 2.2)) * fade;
      router(g, 34, -108, roK);
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        const talkV = seg(T, 0.3, 0.6) * (1 - seg(T, 1.6, 1.9));
        const mV = Math.abs(Math.sin(T * 10)) * 1.4 * talkV;
        vera = Object.assign({}, vera, { head: [vera.head[0] + mV * 0.4, vera.head[1] - mV] });
      }
      text(g, 'спор с оператором связи', 0, -126, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      fig(g, max, MX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : fade);
      sparks(g, 10, -100, seg(T, 1.8, 2.4), 10, 5);
    },
  };

  SC['as10-istoriya'] = {
    dur: 8,
    width: 380,
    label: 'Виктория находит в детализации платную подписку, которую не заказывала.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const HX = -104;
      let vik = breathe(P({ hF: [14, -66], hB: [-4, -52], head: [4, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const dK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      detailList(g, 24, -112, dK, T < 0 ? 2 : 2);
      const sayK = T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.5)) * (1 - seg(T, 4.8, 5.1)) * fade;
      bubble(g, -8, -112, 'что за услуга?', sayK, { tail: -30, size: 8 });
      if (T < 0) {
        vik = mix(vik, P({ head: [7, -113] }, vik), pulse(t, 6, 2, 2));
      } else {
        vik = mix(vik, P({ hF: [24, -96], head: [7, -113] }, vik), E.soft(seg(T, 1.4, 1.9)) * (1 - E.soft(seg(T, 3.8, 4.2))));
      }
      fig(g, vik, HX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, HX, 'Виктория', T < 0 ? 0.9 : fade);
      text(g, 'детализация — зеркало', 24, -128, 8, C.muted);
      sparks(g, 52, -96, seg(T, 2.2, 2.8), 10, 5);
    },
  };

  SC['as10-oshibka'] = {
    dur: 7,
    width: 380,
    label: 'Ошибка Виктории: «деньги не вернём» принято за приговор.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const HX = -104;
      let vik = breathe(P({ hF: [10, -58], hB: [-4, -52], head: [4, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const phK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      phoneAntenna(g, 2, -112, phK, 0);
      const crossK = T < 0 ? 0.9 : seg(T, 1.4, 1.8);
      if (crossK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, crossK) * fade;
        g.strokeStyle = RED; g.lineWidth = 2.2;
        ln(g, 34, -104, 46, -92, 2.2, RED);
        ln(g, 46, -104, 34, -92, 2.2, RED);
        g.restore();
      }
      const sayK = T < 0 ? 0.9 : E.back(seg(T, 1.8, 2.1)) * (1 - seg(T, 4.4, 4.7)) * fade;
      bubble(g, -8, -112, 'это не приговор', sayK, { tail: -30, size: 8 });
      if (T < 0) {
        vik = mix(vik, P({ head: [7, -113] }, vik), pulse(t, 6, 2, 2));
      } else {
        vik = mix(vik, P({ head: [-4, -113], chest: [-1, -90] }, vik), E.soft(seg(T, 1.2, 1.7)) * (1 - E.soft(seg(T, 3.6, 4.0))));
      }
      fig(g, vik, HX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, HX, 'Виктория', T < 0 ? 0.9 : fade);
      text(g, 'первый раунд можно выиграть', 0, -128, 8, C.muted);
    },
  };

  SC['as10-norma-126'] = {
    dur: 8,
    width: 380,
    label: 'Права абонента: расторжение в любой момент и перерасчёт.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const docK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      claimDoc(g, 34, -116, docK, 0, 0);
      const tags = ['расторжение', 'перерасчёт'];
      for (let i = 0; i < 2; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 1.6 + i * 0.6, 1.95 + i * 0.6)) * fade;
        tag(g, -8 + i * 64, -30, 56, tags[i], k, 7);
        tickBadge(g, -8 + i * 64 + 30, -30, T < 0 ? 0.9 : seg(T, 1.9 + i * 0.6, 2.2 + i * 0.6) * fade, 7);
      }
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera), E.soft(seg(T, 1.4, 1.9)) * (1 - E.soft(seg(T, 4.2, 4.6))));
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      text(g, 'права абонента', 0, -128, 8, C.muted);
    },
  };

  SC['as10-rastorzhenie'] = {
    dur: 7,
    width: 380,
    label: 'Расторгнуть договор можно без неустойки, предоплата возвращается.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const docK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      claimDoc(g, 4, -116, docK, 0, 0);
      const tickK = T < 0 ? 0.9 : seg(T, 2.0, 2.4) * fade;
      tickBadge(g, 58, -112, tickK, 9);
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 2.6, 3.0)) * fade;
      tag(g, 84, -50, 76, 'деньги назад', tagK, 7);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera), E.soft(seg(T, 1.4, 1.9)) * (1 - E.soft(seg(T, 3.8, 4.2))));
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      text(g, 'уходить можно без штрафа', 0, -128, 8, C.muted);
      sparks(g, 58, -116, seg(T, 2.0, 2.6), 10, 5);
    },
  };

  SC['as10-norma-tarif'] = {
    dur: 7,
    width: 380,
    label: 'Одностороннее повышение тарифа: от него можно отказаться без неустойки.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      tag(g, -4, -100, 64, 'тариф', tagK, 8);
      // стрелка вверх
      const arK = T < 0 ? 0.9 : seg(T, 1.2, 1.6);
      if (arK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, arK) * fade;
        g.strokeStyle = C.ink; g.lineWidth = 1.8;
        g.beginPath(); g.moveTo(40, -72); g.lineTo(40, -108); g.stroke();
        g.beginPath(); g.moveTo(33, -100); g.lineTo(40, -108); g.lineTo(47, -100); g.stroke();
        g.restore();
      }
      const crossK = T < 0 ? 0.9 : seg(T, 1.8, 2.2);
      if (crossK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, crossK) * fade;
        g.strokeStyle = RED; g.lineWidth = 2.4;
        ln(g, 16, -92, 40, -68, 2.4, RED);
        ln(g, 40, -92, 16, -68, 2.4, RED);
        g.restore();
      }
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera), E.soft(seg(T, 1.4, 1.9)) * (1 - E.soft(seg(T, 3.8, 4.2))));
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      text(g, 'можно отказаться', 0, -128, 8, C.muted);
      sparks(g, 16, -76, seg(T, 1.8, 2.4), 10, 5);
    },
  };

  SC['as10-uslugi'] = {
    dur: 7,
    width: 380,
    label: 'Ищем лишние строки в детализации: подписки и сервисы.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const dK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      detailList(g, -8, -112, dK, 2);
      const sayK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 1.9)) * (1 - seg(T, 4.2, 4.5)) * fade;
      bubble(g, 44, -112, 'лишняя строка', sayK, { tail: -30, size: 8 });
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera), E.soft(seg(T, 1.2, 1.7)) * (1 - E.soft(seg(T, 3.8, 4.2))));
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      text(g, 'что искать в детализации', 0, -128, 8, C.muted);
    },
  };

  SC['as10-dokazatelstva'] = {
    dur: 7,
    width: 380,
    label: 'Скриншоты и переписка — доказательства в споре.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const phK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      smartphone(g, -8, -110, phK);
      const tickK = T < 0 ? 0.9 : seg(T, 1.6, 2.0) * fade;
      tickBadge(g, 40, -104, tickK, 8);
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade;
      tag(g, 84, -50, 76, 'сохранить след', tagK, 7);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera), E.soft(seg(T, 1.2, 1.7)) * (1 - E.soft(seg(T, 3.8, 4.2))));
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      text(g, 'скриншот с датой — доказательство', 0, -128, 8, C.muted);
      sparks(g, 40, -108, seg(T, 1.6, 2.2), 10, 5);
    },
  };

  SC['as10-skorost'] = {
    dur: 7,
    width: 380,
    label: 'Скорость «до»: спидометр и реалистичные ожидания от договора.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const gK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      gauge(g, 16, -104, gK, T < 0 ? 0.7 : seg(T, 1.4, 2.2));
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade;
      tag(g, 84, -60, 64, 'до мегабит', tagK, 7);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera), E.soft(seg(T, 1.2, 1.7)) * (1 - E.soft(seg(T, 3.8, 4.2))));
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      text(g, 'скорость «до» — это граница', 0, -128, 8, C.muted);
    },
  };

  SC['as10-profilaktika'] = {
    dur: 7.5,
    width: 380,
    label: 'Три привычки: смотреть счёт, читать смс, не жать «согласен» на автомате.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const habits = ['смотри счёт', 'читай смс', 'не на автомате'];
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.5 + i * 0.6, 0.85 + i * 0.6)) * fade;
        if (k <= 0) { continue; }
        tag(g, -8, -40 - i * 32, 92, habits[i], k, 7);
        tickBadge(g, 48, -40 - i * 32, T < 0 ? 0.9 : seg(T, 0.9 + i * 0.6, 1.2 + i * 0.6) * fade, 7);
      }
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera), E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 4.2, 4.6))));
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      text(g, 'три привычки', 0, -128, 8, C.muted);
      sparks(g, 48, -112, seg(T, 2.6, 3.2), 10, 5);
    },
  };

  SC['as10-algoritm'] = {
    dur: 8,
    width: 380,
    label: 'Алгоритм для Виктории: факты, обращение, претензия, жалоба.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -120;
      let vera = breathe(P({ hF: [12, -70], hB: [-4, -52], head: [3, -114] }), t);
      const steps = ['факты', 'обращение', 'претензия', 'жалоба'];
      const xs = [-78, -26, 26, 78];
      const ys = [-50, -66, -82, -98];
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      if (T >= 0) {
        const at = [2.6, 3.3, 4.0, 4.7];
        let lift = 0;
        for (let i = 0; i < 4; i++) {
          const p = (T - at[i]) / 0.6;
          if (p > 0 && p < 1) { lift = Math.max(lift, Math.sin(Math.PI * p)); }
        }
        vera = mix(vera, P({ hF: [26, -104], head: [6, -115] }, vera), lift * 0.9);
      }
      for (let i = 0; i < 4; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.5 + i * 0.55, 0.85 + i * 0.55)) * fade;
        if (k <= 0) { continue; }
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, xs[i] - 26, ys[i] - 13, 52, 26, 5);
        inkFill(g, C.paper, 1.5);
        text(g, steps[i], xs[i], ys[i] + 3, 7.5, C.ink);
        g.restore();
      }
      tickBadge(g, 78, -112, T < 0 ? 0.9 : seg(T, 5.4, 5.8) * fade, 8);
      text(g, 'алгоритм возврата', 0, -128, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 78, -118, seg(T, 5.4, 6.0), 12, 5);
    },
  };

  SC['as10-prompt'] = {
    dur: 8,
    width: 380,
    label: 'Промпт о списаниях летит к роботу; робот готовит претензию оператору.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -120, RX = 78;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      let bot = breathe(P({ hF: [8, -56], hB: [-4, -50], head: [2, -116] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      let docK = 0, doneK = 0;
      const fly = T < 0 ? 0 : E.soft(seg(T, 0.6, 1.7));
      const cardK = T < 0 ? 0.9 : (E.back(seg(T, 0.2, 0.5)) * (1 - seg(T, 1.6, 2.0))) * fade;
      if (cardK > 0) {
        const cx = -70 + 120 * fly, cy = -98 - 20 * Math.sin(Math.PI * fly);
        promptCard(g, cx, cy, cardK, 'промпт: списания');
      }
      if (T >= 0) {
        bot = mix(bot, P({ head: [-4, -112], chest: [-1, -90] }, bot), E.soft(seg(T, 1.9, 2.3)) * (1 - E.soft(seg(T, 3.0, 3.4))));
        docK = seg(T, 3.1, 3.7) * fade;
        doneK = seg(T, 4.4, 4.8) * fade;
        vera = mix(vera, P({ head: [7, -113] }, vera), E.soft(seg(T, 3.2, 3.6)) * (1 - E.soft(seg(T, 5.2, 5.6))));
      } else {
        docK = 0.9; doneK = 0.9;
      }
      claimDoc(g, -34, -116, docK, 0, doneK);
      if (docK > 0.5) text(g, 'претензия готова', -6, -40, 6, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      fig(g, bot, RX, 0, { sx: -1, ink: ORG, far: ORG_FAR, bot: { glow: doneK, blink: true, happy: doneK > 0.3 } });
      sparks(g, -24, -122, seg(T, 4.4, 5.0), 10, 5);
    },
  };

  SC['as10-roskomnadzor'] = {
    dur: 7.5,
    width: 380,
    label: 'Жалобу в Роскомнадзор тоже готовит ИИ: конверт уходит к надзорному органу.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -120, RX = 78;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      let bot = breathe(P({ hF: [8, -56], hB: [-4, -50], head: [2, -116] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const envK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      envelope(g, -30, -104, envK, 0);
      const shK = T < 0 ? 0.9 : E.back(seg(T, 2.0, 2.4)) * fade;
      shield(g, 6, -112, shK);
      if (T >= 0) {
        bot = mix(bot, P({ head: [-4, -112] }, bot), E.soft(seg(T, 1.8, 2.2)) * (1 - E.soft(seg(T, 2.9, 3.3))));
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      fig(g, bot, RX, 0, { sx: -1, ink: ORG, far: ORG_FAR, bot: { glow: shK, blink: true, happy: shK > 0.3 } });
      text(g, 'жалоба в надзорный орган', 0, -128, 8, C.muted);
      sparks(g, 6, -120, seg(T, 2.0, 2.6), 10, 5);
    },
  };

  SC['as10-proverka'] = {
    dur: 7.5,
    width: 380,
    label: 'Три проверки претензии: нормативка, сроки и суммы, реквизиты.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const docK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      claimDoc(g, -58, -118, docK, 0, 0);
      const magK = T < 0 ? 0 : E.back(seg(T, 0.8, 1.1)) * fade;
      if (magK > 0) {
        const stops = [[-30, -96], [-30, -84], [-30, -72]];
        const mi = T < 0 ? 0 : Math.min(2, Math.floor(Math.max(0, T - 1.1) / 0.6));
        magnifier(g, stops[mi][0] + 14, stops[mi][1], magK);
      }
      const checks = ['нормативка', 'сроки и суммы', 'реквизиты'];
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 1.2 + i * 0.7, 1.55 + i * 0.7)) * fade;
        if (k <= 0) { continue; }
        const cy = -104 + i * 26;
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, 26, cy - 10, 96, 20, 4); inkFill(g, C.paper, 1.4);
        text(g, checks[i], 74, cy + 3, 7, C.ink);
        g.restore();
        tickBadge(g, 114, cy - 10, T < 0 ? 0.9 : seg(T, 1.5 + i * 0.7, 1.8 + i * 0.7) * fade, 7);
      }
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera), E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.6, 4.0))));
      }
      text(g, 'проверяем ответ нейросети', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 74, -40, seg(T, 3.4, 4.0), 12, 6);
    },
  };

  SC['as10-praktika'] = {
    dur: 7,
    width: 380,
    label: 'Задание: отправить промпт и проверить черновик по трём пунктам.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const wK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      g.save();
      g.globalAlpha = Math.min(1, wK);
      rr(g, -10, -110, 96, 74, 5); inkFill(g, C.paper, 1.5);
      g.fillStyle = '#efe7df'; g.fillRect(-8, -108, 92, 11);
      g.strokeStyle = C.ink; g.lineWidth = 1.1; g.strokeRect(-8, -108, 92, 11);
      text(g, 'ИИ-чат', 38, -99, 6.5, C.soft);
      rr(g, 4, -90, 60, 13, 4); inkFill(g, C.butterSoft || '#fdf0e7', 1.1);
      text(g, 'промпт отправлен', 34, -79.5, 6.5, C.ink);
      g.restore();
      const tickK = T < 0 ? 0.9 : seg(T, 2.6, 3.0) * fade;
      tickBadge(g, 86, -106, tickK, 8);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera), E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.8, 4.2))));
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      text(g, 'попробуйте сами', 0, -128, 8, C.muted);
      sparks(g, 86, -110, seg(T, 2.6, 3.2), 10, 5);
    },
  };

  SC['as10-bridge'] = {
    dur: 7,
    width: 380,
    label: 'Итог модуля: банк, страховая, оператор — одна логика, и переход к тесту.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -105, MX = 105;
      let vera = breathe(P({ hF: [14, -66], hB: [-4, -52], head: [3, -114] }), t);
      let max = breathe(P({ hF: [10, -58], hB: [-4, -50], head: [-3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const kinds = ['bank', 'policy', 'phone'];
      const xs = [-60, 0, 60];
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.5 + i * 0.55, 0.85 + i * 0.55)) * fade;
        if (k <= 0) { continue; }
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, xs[i] - 17, -104, 34, 28, 4); inkFill(g, C.paper, 1.4);
        g.restore();
        miniIcon(g, xs[i], -90, kinds[i]);
      }
      const tickK = T < 0 ? 0.9 : seg(T, 2.4, 2.8) * fade;
      tickBadge(g, 0, -70, tickK, 9);
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      }
      text(g, 'итог модуля — тест', 0, -126, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      fig(g, max, MX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : fade);
      sparks(g, 0, -74, seg(T, 2.4, 3.0), 12, 6);
    },
  };
})();
