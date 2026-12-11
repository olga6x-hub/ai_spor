// Урок 9 «Отказ в страховой выплате»: шестнадцать сцен про ОСАГО.
// Ведущие: Вера (эксперт, ink) и Максим (вопрошатель, ink). Герой истории — Сергей.
// ИИ — оранжевый робот, только в сценах про промпт/чат. Мир: x ∈ [−164, +164], y ∈ [−139, 0].
// Load after stick.js: <stick-scene scene="as9-intro" play="view"></stick-scene>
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

  function policyDoc(g, x, y, k, crossK, tickK) {
    if (k <= 0) { return; }
    const w = 54, h = 70;
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 4); inkFill(g, C.paper, 1.5);
    rr(g, x + 8, y + 7, w - 16, 8, 2); inkFill(g, '#efe7df', 1);
    g.strokeStyle = C.ink; g.lineWidth = 1.1;
    g.beginPath();
    g.moveTo(x + w / 2, y + 22); g.lineTo(x + w / 2 + 6, y + 26); g.lineTo(x + w / 2 + 6, y + 31);
    g.lineTo(x + w / 2, y + 35); g.lineTo(x + w / 2 - 6, y + 31); g.lineTo(x + w / 2 - 6, y + 26);
    g.closePath(); g.stroke();
    for (let i = 0; i < 4; i++) ln(g, x + 7, y + 42 + i * 7, x + w - 7 - (i % 2) * 6, y + 42 + i * 7, 1.1);
    if (crossK > 0) {
      g.globalAlpha = Math.min(1, k) * Math.min(1, crossK);
      g.strokeStyle = RED; g.lineWidth = 2.2;
      ln(g, x + 4, y + 4, x + w - 4, y + h - 4, 2.2, RED);
      ln(g, x + w - 4, y + 4, x + 4, y + h - 4, 2.2, RED);
    }
    g.restore();
    if (tickK > 0) tickBadge(g, x + w - 2, y + 6, tickK, 8);
  }

  function calendar(g, x, y, k, markK, crossK) {
    if (k <= 0) { return; }
    const w = 44, h = 42;
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 4); inkFill(g, C.paper, 1.5);
    rr(g, x + 4, y + 4, w - 8, 7, 2); inkFill(g, '#efe7df', 1);
    for (let i = 0; i < 2; i++) {
      g.beginPath(); g.arc(x + 10 + i * (w - 20), y - 1, 2, 0, Math.PI * 2);
      g.strokeStyle = C.ink; g.lineWidth = 1; g.stroke();
    }
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      g.strokeStyle = C.soft; g.lineWidth = 0.7;
      g.strokeRect(x + 7 + c * 9, y + 15 + r * 9, 7, 6);
    }
    if (markK > 0) {
      g.globalAlpha = Math.min(1, k) * Math.min(1, markK);
      g.fillStyle = C.butter;
      g.fillRect(x + 7 + 1 * 9, y + 15 + 1 * 9, 7, 6);
      g.strokeStyle = C.ink; g.lineWidth = 1; g.strokeRect(x + 7 + 1 * 9, y + 15 + 1 * 9, 7, 6);
      g.globalAlpha = Math.min(1, k);
    }
    if (crossK > 0) {
      g.globalAlpha = Math.min(1, k) * Math.min(1, crossK);
      g.strokeStyle = RED; g.lineWidth = 2.2;
      ln(g, x + 2, y + 2, x + w - 2, y + h - 2, 2.2, RED);
      ln(g, x + w - 2, y + 2, x + 2, y + h - 2, 2.2, RED);
    }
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

  // автомобиль сбоку; dentK — вмятина на крыле
  function car(g, x, y, k, dentK) {
    if (k <= 0) { return; }
    const w = 88, h = 30;
    g.save();
    g.globalAlpha = Math.min(1, k);
    g.beginPath();
    g.moveTo(x, y + h);
    g.lineTo(x + 6, y + h * 0.45);
    g.lineTo(x + 18, y + h * 0.3);
    g.lineTo(x + 34, y);
    g.lineTo(x + 58, y);
    g.lineTo(x + 70, y + h * 0.35);
    g.lineTo(x + w, y + h * 0.45);
    g.lineTo(x + w, y + h);
    g.closePath();
    inkFill(g, C.paper, 1.6);
    rr(g, x + 22, y + 5, 14, 10, 2); inkFill(g, '#f4f4f4', 1);
    rr(g, x + 40, y + 5, 12, 10, 2); inkFill(g, '#f4f4f4', 1);
    for (const wx of [x + 22, x + 62]) {
      g.beginPath(); g.arc(wx, y + h, 7, 0, Math.PI * 2);
      g.fillStyle = C.ink; g.fill();
      g.beginPath(); g.arc(wx, y + h, 3, 0, Math.PI * 2);
      g.fillStyle = C.paper; g.fill();
    }
    if (dentK > 0) {
      g.globalAlpha = Math.min(1, k) * Math.min(1, dentK);
      g.strokeStyle = C.ink; g.lineWidth = 1.6;
      g.beginPath(); g.arc(x + 76, y + h * 0.62, 8, 0.4, 2.2); g.stroke();
      g.beginPath(); g.moveTo(x + 70, y + h * 0.5); g.lineTo(x + 74, y + h * 0.55); g.stroke();
    }
    g.restore();
  }

  // смартфон (для фото)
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

  // калькулятор
  function calculator(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 30, h = 42;
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 4); inkFill(g, C.paper, 1.5);
    rr(g, x + 4, y + 4, w - 8, 8, 2); inkFill(g, '#f4f4f4', 1);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      g.strokeStyle = C.soft; g.lineWidth = 0.7;
      g.strokeRect(x + 4 + c * 7.3, y + 16 + r * 7, 6, 6);
    }
    g.restore();
  }

  // весы правосудия
  function scales(g, x, y, k, tilt) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    g.strokeStyle = C.ink; g.lineWidth = 1.4;
    const ox = Math.sin(tilt || 0) * 3;
    ln(g, x, y, x + ox, y - 18, 1.4);
    ln(g, x + ox, y - 15, x - 20, y - 4, 1.2);
    ln(g, x + ox, y - 15, x + 20, y - 4, 1.2);
    g.beginPath(); g.arc(x - 22, y, 6, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(x + 22, y, 6, 0, Math.PI * 2); g.stroke();
    g.restore();
  }

  // папка с документами
  function folder(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 40, h = 28;
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y + 4, w, h - 4, 3); inkFill(g, C.paper, 1.5);
    g.beginPath();
    g.moveTo(x, y + 8); g.lineTo(x + 10, y + 8); g.lineTo(x + 12, y); g.lineTo(x + 22, y);
    g.lineTo(x + 22, y + 8); g.lineTo(x + w, y + 8);
    g.strokeStyle = C.ink; g.lineWidth = 1.2; g.stroke();
    g.restore();
  }

  function veraPose() { return breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), 0); }
  function maxPose() { return breathe(P({ hF: [10, -58], hB: [-4, -50], head: [-3, -114] }), 0); }

  // ---------- сцены ----------

  SC['as9-intro'] = {
    dur: 7,
    width: 380,
    label: 'Вера и Максим представляют урок про отказ в страховой выплате; полис с крестом и автомобиль.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -105, MX = 105;
      let vera = breathe(P({ hF: [14, -66], hB: [-4, -52], head: [3, -114] }), t);
      let max = breathe(P({ hF: [10, -58], hB: [-4, -50], head: [-3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const polK = T < 0 ? 0.9 : E.back(seg(T, 0.5, 0.9)) * fade;
      policyDoc(g, -56, -112, polK, T < 0 ? 0.9 : seg(T, 1.4, 1.8), 0);
      const carK = T < 0 ? 0.9 : E.back(seg(T, 1.9, 2.3)) * fade;
      car(g, 12, -96, carK, 0);
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        const talkV = seg(T, 0.3, 0.6) * (1 - seg(T, 1.6, 1.9));
        const mV = Math.abs(Math.sin(T * 10)) * 1.4 * talkV;
        vera = Object.assign({}, vera, { head: [vera.head[0] + mV * 0.4, vera.head[1] - mV] });
      }
      text(g, 'отказ в выплате', 0, -126, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      fig(g, max, MX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : fade);
      sparks(g, -2, -104, seg(T, 1.4, 2.0), 10, 5);
    },
  };

  SC['as9-istoriya'] = {
    dur: 8,
    width: 380,
    label: 'Сергей попал в аварию: автомобиль с вмятиной на крыле.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const HX = -106;
      let serg = breathe(P({ hF: [16, -66], hB: [-4, -52], head: [4, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const carK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      car(g, 16, -96, carK, T < 0 ? 0.9 : seg(T, 1.6, 2.0));
      const sayK = T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.5)) * (1 - seg(T, 4.6, 4.9)) * fade;
      bubble(g, -16, -112, 'помяло крыло', sayK, { tail: -34, size: 8 });
      if (T < 0) {
        serg = mix(serg, P({ head: [7, -113] }, serg), pulse(t, 6, 2, 2));
      } else {
        serg = mix(serg, P({ hF: [24, -96], head: [7, -113] }, serg), E.soft(seg(T, 1.4, 1.9)) * (1 - E.soft(seg(T, 3.8, 4.2))));
      }
      fig(g, serg, HX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, HX, 'Сергей', T < 0 ? 0.9 : fade);
      text(g, 'авария без пострадавших', 16, -128, 8, C.muted);
      sparks(g, 100, -90, seg(T, 1.6, 2.2), 10, 5);
    },
  };

  SC['as9-podacha'] = {
    dur: 7.5,
    width: 380,
    label: 'Зафиксировать всё: смартфон с фотографиями и заявление с отметкой о приёме.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const HX = -116;
      let serg = breathe(P({ hF: [10, -58], hB: [-4, -52], head: [4, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const phK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      smartphone(g, -14, -110, phK);
      const docK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      claimDoc(g, 40, -114, docK, 0, T < 0 ? 0.9 : seg(T, 2.4, 2.8));
      if (T >= 0) {
        serg = mix(serg, P({ hF: [24, -96], head: [7, -113] }, serg), E.soft(seg(T, 1.4, 1.9)) * (1 - E.soft(seg(T, 3.8, 4.2))));
      }
      fig(g, serg, HX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, HX, 'Сергей', T < 0 ? 0.9 : fade);
      text(g, 'фото и отметка о приёме', 10, -128, 8, C.muted);
      sparks(g, 94, -120, seg(T, 2.4, 3.0), 10, 5);
    },
  };

  SC['as9-oshibka'] = {
    dur: 7,
    width: 380,
    label: 'Ошибка Сергея: отказ принят как приговор — конверт с крестом.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const HX = -104;
      let serg = breathe(P({ hF: [10, -58], hB: [-4, -52], head: [4, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const envK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      envelope(g, 6, -106, envK, T < 0 ? 0.9 : seg(T, 1.4, 1.8));
      const sayK = T < 0 ? 0.9 : E.back(seg(T, 1.8, 2.1)) * (1 - seg(T, 4.4, 4.7)) * fade;
      bubble(g, -6, -112, 'это приговор', sayK, { tail: -34, size: 8 });
      if (T < 0) {
        serg = mix(serg, P({ head: [7, -113] }, serg), pulse(t, 6, 2, 2));
      } else {
        serg = mix(serg, P({ head: [-4, -113], chest: [-1, -90] }, serg), E.soft(seg(T, 1.2, 1.7)) * (1 - E.soft(seg(T, 3.6, 4.0))));
      }
      fig(g, serg, HX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, HX, 'Сергей', T < 0 ? 0.9 : fade);
      text(g, 'отказ — не финал', 0, -128, 8, C.muted);
    },
  };

  SC['as9-norma-srok'] = {
    dur: 8,
    width: 380,
    label: 'Срок выплаты по ОСАГО: календарь с отмеченным днём и полис.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const calK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      calendar(g, -12, -114, calK, T < 0 ? 0.9 : seg(T, 1.2, 1.6), 0);
      const polK = T < 0 ? 0.9 : E.back(seg(T, 1.8, 2.2)) * fade;
      policyDoc(g, 56, -120, polK, 0, 0);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera), E.soft(seg(T, 1.6, 2.0)) * (1 - E.soft(seg(T, 4.2, 4.6))));
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      text(g, 'срок выплаты — дни по закону', 0, -130, 8, C.muted);
    },
  };

  SC['as9-norma-neustoyka'] = {
    dur: 8,
    width: 380,
    label: 'Неустойка: калькулятор и растущая полоска долга за каждый день.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const calcK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      calculator(g, -30, -104, calcK);
      const barK = T < 0 ? 0.9 : seg(T, 1.6, 3.6);
      if (barK > 0) {
        const gh = 36 * Math.min(1, barK);
        g.save();
        g.globalAlpha = Math.min(1, fade);
        g.fillStyle = C.butter;
        g.fillRect(50, -92 - gh, 14, gh);
        g.strokeStyle = C.ink; g.lineWidth = 1.2;
        g.strokeRect(50, -128, 14, 36);
        g.restore();
      }
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera), E.soft(seg(T, 1.4, 1.9)) * (1 - E.soft(seg(T, 4.2, 4.6))));
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      text(g, 'неустойка растёт каждый день', 0, -130, 8, C.muted);
      sparks(g, 57, -104, seg(T, 3.4, 4.0), 10, 5);
    },
  };

  SC['as9-finupln'] = {
    dur: 8,
    width: 380,
    label: 'Финансовый уполномоченный: щит с галочкой, обязательный шаг до суда.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const shK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      shield(g, 10, -118, shK);
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      tag(g, 84, -96, 60, 'до суда', tagK, 7.5);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera), E.soft(seg(T, 1.4, 1.9)) * (1 - E.soft(seg(T, 4.2, 4.6))));
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      text(g, 'финансовый уполномоченный', 0, -128, 8, C.muted);
      sparks(g, 10, -124, seg(T, 1.6, 2.2), 10, 5);
    },
  };

  SC['as9-reshenie'] = {
    dur: 7,
    width: 380,
    label: 'Решение уполномоченного: весы склоняются в пользу потребителя.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const scK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      scales(g, 20, -108, scK, T < 0 ? 0.4 : seg(T, 1.6, 2.4));
      const tickK = T < 0 ? 0.9 : seg(T, 2.6, 3.0) * fade;
      tickBadge(g, 84, -96, tickK, 9);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera), E.soft(seg(T, 1.2, 1.7)) * (1 - E.soft(seg(T, 3.8, 4.2))));
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      text(g, 'решение в вашу пользу', 0, -128, 8, C.muted);
      sparks(g, 84, -100, seg(T, 2.6, 3.2), 10, 5);
    },
  };

  SC['as9-pochemu-otkaz'] = {
    dur: 7,
    width: 380,
    label: 'Понять причину отказа: конверт с туманным текстом под лупой.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const envK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      envelope(g, -28, -104, envK, 0);
      const magK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      magnifier(g, 20, -94, magK);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera), E.soft(seg(T, 1.2, 1.7)) * (1 - E.soft(seg(T, 3.8, 4.2))));
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      text(g, 'требуйте ясности', 0, -128, 8, C.muted);
      sparks(g, 20, -100, seg(T, 1.6, 2.2), 10, 5);
    },
  };

  SC['as9-dokumenty'] = {
    dur: 7,
    width: 380,
    label: 'Собрать документы: папка, полис, справка и фотографии.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const folK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      folder(g, -6, -112, folK);
      const polK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      policyDoc(g, 58, -116, polK, 0, 0);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera), E.soft(seg(T, 1.2, 1.7)) * (1 - E.soft(seg(T, 3.8, 4.2))));
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      text(g, 'бумаги — половина дела', 20, -128, 8, C.muted);
    },
  };

  SC['as9-algoritm'] = {
    dur: 8,
    width: 380,
    label: 'Порядок спора: претензия, финансовый уполномоченный, суд.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -120;
      let vera = breathe(P({ hF: [12, -70], hB: [-4, -52], head: [3, -114] }), t);
      const steps = ['претензия', 'уполномоченный', 'суд'];
      const xs = [-56, 0, 56];
      const ys = [-50, -70, -90];
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      if (T >= 0) {
        const at = [2.7, 3.5, 4.3];
        let lift = 0;
        for (let i = 0; i < 3; i++) {
          const p = (T - at[i]) / 0.6;
          if (p > 0 && p < 1) { lift = Math.max(lift, Math.sin(Math.PI * p)); }
        }
        vera = mix(vera, P({ hF: [26, -104], head: [6, -115] }, vera), lift * 0.9);
      }
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.5 + i * 0.6, 0.85 + i * 0.6)) * fade;
        if (k <= 0) { continue; }
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, xs[i] - 34, ys[i] - 13, 68, 26, 5);
        inkFill(g, C.paper, 1.5);
        text(g, steps[i], xs[i], ys[i] + 3, 7.5, C.ink);
        g.restore();
      }
      tickBadge(g, 56, -104, T < 0 ? 0.9 : seg(T, 5.0, 5.4) * fade, 8);
      text(g, 'претензия, потом суд', 0, -128, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 56, -110, seg(T, 5.0, 5.6), 12, 5);
    },
  };

  SC['as9-prompt'] = {
    dur: 8,
    width: 380,
    label: 'Промпт о выплате летит к роботу; робот готовит претензию с неустойкой.',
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
        promptCard(g, cx, cy, cardK, 'промпт: выплата');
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

  SC['as9-kasko'] = {
    dur: 8,
    width: 380,
    label: 'КАСКО защищено другим законом: весы и полис с галочкой.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const polK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      policyDoc(g, 44, -116, polK, 0, T < 0 ? 0.9 : seg(T, 2.0, 2.4));
      const scK = T < 0 ? 0.9 : E.back(seg(T, 1.2, 1.6)) * fade;
      scales(g, -24, -100, scK, 0);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera), E.soft(seg(T, 1.4, 1.9)) * (1 - E.soft(seg(T, 4.2, 4.6))));
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      text(g, 'КАСКО — другой закон', 0, -128, 8, C.muted);
      sparks(g, 96, -122, seg(T, 2.0, 2.6), 10, 5);
    },
  };

  SC['as9-proverka'] = {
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

  SC['as9-praktika'] = {
    dur: 7,
    width: 380,
    label: 'Задание: отправить промпт в чат и пересчитать неустойку самому.',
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
      rr(g, 4, -90, 64, 13, 4); inkFill(g, C.butterSoft || '#fdf0e7', 1.1);
      text(g, 'претензия готова', 36, -79.5, 6.5, C.ink);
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

  SC['as9-bridge'] = {
    dur: 7,
    width: 380,
    label: 'Дальше: спор с оператором связи, история Виктории и телефон с антенной.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -105, MX = 105;
      let vera = breathe(P({ hF: [14, -66], hB: [-4, -52], head: [3, -114] }), t);
      let max = breathe(P({ hF: [10, -58], hB: [-4, -50], head: [-3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const phK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      g.save();
      g.globalAlpha = Math.min(1, phK);
      rr(g, -14, -110, 30, 46, 6); inkFill(g, C.paper, 1.6);
      rr(g, -10, -103, 22, 32, 3); inkFill(g, '#f4f4f4', 1.1);
      g.strokeStyle = C.ink; g.lineWidth = 1.2;
      ln(g, 1, -110, 1, -118, 1.2);
      g.restore();
      const sayK = T < 0 ? 0.9 : E.back(seg(T, 2.0, 2.3)) * (1 - seg(T, 4.6, 4.9)) * fade;
      bubble(g, 36, -112, 'дальше: оператор', sayK, { tail: -30, size: 8 });
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      fig(g, max, MX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : fade);
      text(g, 'урок десять — спор с оператором', 0, -128, 8, C.muted);
    },
  };
})();
