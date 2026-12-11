// Урок 8 «Спор с банком»: шестнадцать сцен про навязанную страховку и комиссии.
// Ведущие: Вера (эксперт, ink) и Максим (вопрошатель, ink). Герой истории — Екатерина.
// ИИ — оранжевый робот, только в сценах про промпт/чат. Мир: x ∈ [−164, +164], y ∈ [−139, 0].
// Load after stick.js: <stick-scene scene="as8-intro" play="view"></stick-scene>
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, fig, inkFill, rr, ln, text, seg, breathe, pulse, bubble, tickBadge, sparks } = R;

  const ORG = '#d97757', ORG_FAR = '#e8b7a3';            // робот-ИИ (единственный цветной персонаж)
  const INK = C.ink, INK_FAR = C.far;                    // все люди — чернильные
  const AMBER = C.amber || '#b45309';
  const RED = '#b91c1c';

  // ---------- общие пропы ----------

  // бейдж с именем у ног ведущего — единый стандарт курса
  function nameBadge(g, x, name, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x - 17, -11, 34, 11, 3); inkFill(g, C.paper, 1.2);
    text(g, name, x, -2.8, 6, C.ink);
    g.restore();
  }

  // лист претензии: шапка-полоса, строки текста; stampK — печать, doneK — галочка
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

  // банковская карта: чип, полоса, строки; badK — красный крест
  function bankCard(g, x, y, k, badK) {
    if (k <= 0) { return; }
    const w = 52, h = 32;
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 5); inkFill(g, C.paper, 1.5);
    rr(g, x + 8, y + 7, 10, 8, 2); inkFill(g, '#efe7df', 1);
    ln(g, x + 24, y + 7, x + w - 8, y + 7, 1.2);
    ln(g, x + 8, y + 20, x + w - 14, y + 20, 1);
    ln(g, x + 8, y + 24, x + w - 20, y + 24, 1);
    if (badK > 0) {
      g.globalAlpha = Math.min(1, k) * Math.min(1, badK);
      g.strokeStyle = RED; g.lineWidth = 2.2;
      g.beginPath(); g.moveTo(x + w - 16, y + 12); g.lineTo(x + w - 5, y + 23);
      g.moveTo(x + w - 5, y + 12); g.lineTo(x + w - 16, y + 23); g.stroke();
    }
    g.restore();
  }

  // полис: документ с шапкой-щитом; crossK — крест, tickK — галочка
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

  // календарь: сетка дней, одна отмеченная ячейка (цифр нет); crossK — крест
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

  // конверт с письмом; crossK — крест (отказ)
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

  // щит надзорного органа с галочкой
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

  // лупа
  function magnifier(g, x, y, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    g.beginPath(); g.arc(x, y, 9, 0, Math.PI * 2);
    g.strokeStyle = C.ink; g.lineWidth = 1.6; g.stroke();
    ln(g, x + 7, y + 7, x + 13, y + 13, 1.8);
    g.restore();
  }

  // карточка промпта (летит к роботу)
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

  // мини-иконки тем модуля (в карточке 34×28)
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

  // позы ведущих и героя
  function veraPose() { return breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), 0); }
  function maxPose() { return breathe(P({ hF: [10, -58], hB: [-4, -50], head: [-3, -114] }), 0); }

  // ---------- сцены ----------

  SC['as8-intro'] = {
    dur: 7,
    width: 380,
    label: 'Вера и Максим представляют модуль «Финансы и связь»; всплывают темы: банк, полис, телефон.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -105, MX = 105;
      let vera = breathe(P({ hF: [14, -66], hB: [-4, -52], head: [3, -114] }), t);
      let max = breathe(P({ hF: [10, -58], hB: [-4, -50], head: [-3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const kinds = ['bank', 'policy', 'phone'];
      const xs = [-60, 0, 60];
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        const talkV = seg(T, 0.3, 0.6) * (1 - seg(T, 1.6, 1.9));
        const mV = Math.abs(Math.sin(T * 10)) * 1.4 * talkV;
        vera = Object.assign({}, vera, { head: [vera.head[0] + mV * 0.4, vera.head[1] - mV] });
        max = mix(max, P({ head: [-6, -113] }, max), E.soft(seg(T, 2.0, 2.4)) * (1 - E.soft(seg(T, 3.2, 3.6))));
      }
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.5 + i * 0.55, 0.85 + i * 0.55)) * fade;
        if (k <= 0) { continue; }
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, xs[i] - 17, -104, 34, 28, 4); inkFill(g, C.paper, 1.4);
        g.restore();
        miniIcon(g, xs[i], -90, kinds[i]);
      }
      text(g, 'модуль «Финансы и связь»', 0, -126, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      fig(g, max, MX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : fade);
      sparks(g, 0, -62, seg(T, 3.4, 4.0), 12, 6);
    },
  };

  SC['as8-istoriya'] = {
    dur: 8,
    width: 380,
    label: 'Екатерина подписывает кредитные бумаги не читая; в договор вшита строка «страхование жизни».',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const HX = -92;
      let kat = breathe(P({ hF: [30, -92], hB: [-4, -52], head: [6, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const docK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const cardK = T < 0 ? 0.9 : E.back(seg(T, 1.2, 1.6)) * fade;
      const lineK = T < 0 ? 0.9 : E.back(seg(T, 2.0, 2.4)) * fade;
      claimDoc(g, 28, -116, docK, 0, 0);
      if (lineK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, lineK);
        g.fillStyle = C.butter;
        g.fillRect(34, -48, 44, 9);
        g.strokeStyle = C.ink; g.lineWidth = 1; g.strokeRect(34, -48, 44, 9);
        text(g, 'страхование', 56, -40, 6.5, C.ink);
        g.restore();
      }
      bankCard(g, 44, -34, cardK, 0);
      if (T < 0) {
        kat = mix(kat, P({ head: [8, -113] }, kat), pulse(t, 6, 2, 2));
      } else {
        kat = mix(kat, P({ hF: [34, -88], head: [8, -113] }, kat), E.soft(seg(T, 2.2, 2.7)) * (1 - E.soft(seg(T, 4.6, 5.0))));
      }
      fig(g, kat, HX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, HX, 'Екатерина', T < 0 ? 0.9 : fade);
      text(g, 'кредит + страховка', 40, -128, 8, C.muted);
      sparks(g, 56, -52, seg(T, 2.0, 2.6), 10, 5);
    },
  };

  SC['as8-oshibka'] = {
    dur: 7,
    width: 380,
    label: 'Екатерина неделю тянет, а окно периода охлаждения закрывается.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const HX = -96;
      let kat = breathe(P({ hF: [10, -58], hB: [-4, -52], head: [4, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const calK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      calendar(g, 40, -114, calK, T < 0 ? 0.9 : seg(T, 1.4, 1.8), 0);
      const sayK = T < 0 ? 0.9 : E.back(seg(T, 1.8, 2.1)) * (1 - seg(T, 4.6, 4.9)) * fade;
      bubble(g, 0, -112, 'поздно дёргаться', sayK, { tail: -30, size: 8 });
      if (T < 0) {
        kat = mix(kat, P({ head: [7, -113] }, kat), pulse(t, 6, 2, 2));
      } else {
        kat = mix(kat, P({ head: [-4, -113], chest: [-1, -90] }, kat), E.soft(seg(T, 1.2, 1.7)) * (1 - E.soft(seg(T, 3.8, 4.2))));
      }
      fig(g, kat, HX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, HX, 'Екатерина', T < 0 ? 0.9 : fade);
      text(g, 'время уходит', 40, -128, 8, C.muted);
    },
  };

  SC['as8-norma-ohlagdenie'] = {
    dur: 8,
    width: 380,
    label: 'Период охлаждения: отмечен день на календаре, полис с галочкой «передумал».',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const calK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      calendar(g, -10, -116, calK, T < 0 ? 0.9 : seg(T, 1.2, 1.6), 0);
      const polK = T < 0 ? 0.9 : E.back(seg(T, 1.8, 2.2)) * fade;
      const tickK = T < 0 ? 0.9 : seg(T, 3.0, 3.4) * fade;
      policyDoc(g, 58, -120, polK, 0, tickK);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera), E.soft(seg(T, 1.6, 2.0)) * (1 - E.soft(seg(T, 4.2, 4.6))));
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      text(g, 'передумать можно', 0, -130, 8, C.muted);
      sparks(g, 112, -126, seg(T, 3.0, 3.6), 10, 5);
    },
  };

  SC['as8-norma-komissiya'] = {
    dur: 8,
    width: 380,
    label: 'Навязанная комиссия: карта с крестом, лист претензии по статье закона.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const cardK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      bankCard(g, -14, -104, cardK, T < 0 ? 0.9 : seg(T, 1.6, 2.0));
      const docK = T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade;
      claimDoc(g, 56, -116, docK, 0, 0);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera), E.soft(seg(T, 2.0, 2.4)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      text(g, 'навязанная платная услуга', 20, -128, 8, C.muted);
      sparks(g, -10, -110, seg(T, 1.6, 2.2), 10, 5);
    },
  };

  SC['as8-algoritm'] = {
    dur: 8,
    width: 380,
    label: 'Алгоритм возврата: срок, адресат, заявление, отправка.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -120;
      let vera = breathe(P({ hF: [12, -70], hB: [-4, -52], head: [3, -114] }), t);
      const steps = ['срок', 'адресат', 'заявление', 'отправка'];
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

  SC['as8-polis'] = {
    dur: 7,
    width: 380,
    label: 'Что искать в полисе: название страховой, номер, сумма премии.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const polK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      policyDoc(g, 12, -116, polK, 0, 0);
      const tags = ['страховая', 'номер', 'премия'];
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 1.6 + i * 0.6, 1.95 + i * 0.6)) * fade;
        tag(g, -96 + i * 62, -26, 56, tags[i], k, 7.5);
      }
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera), E.soft(seg(T, 1.2, 1.6)) * (1 - E.soft(seg(T, 4.0, 4.4))));
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      text(g, 'что искать в полисе', 12, -128, 8, C.muted);
      sparks(g, 12, -122, seg(T, 1.6, 2.2), 10, 5);
    },
  };

  SC['as8-schet'] = {
    dur: 7,
    width: 380,
    label: 'Считаем календарные дни: выходные съедают срок так же, как будни.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const calK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      calendar(g, -8, -112, calK, T < 0 ? 0.9 : seg(T, 1.4, 1.8), 0);
      const sayK = T < 0 ? 0.9 : E.back(seg(T, 1.8, 2.1)) * (1 - seg(T, 4.6, 4.9)) * fade;
      bubble(g, 40, -112, 'с запасом', sayK, { tail: -30, size: 8 });
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera), E.soft(seg(T, 1.2, 1.6)) * (1 - E.soft(seg(T, 3.8, 4.2))));
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      text(g, 'дни считаем подряд', 0, -128, 8, C.muted);
    },
  };

  SC['as8-esli-proshlo'] = {
    dur: 7,
    width: 380,
    label: 'Если срок прошёл: календарь перечёркнут, остаётся путь через статью закона.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const calK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      calendar(g, -30, -112, calK, 0, T < 0 ? 0.9 : seg(T, 1.4, 1.8));
      const docK = T < 0 ? 0.9 : E.back(seg(T, 2.0, 2.4)) * fade;
      claimDoc(g, 44, -116, docK, 0, 0);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera), E.soft(seg(T, 1.8, 2.2)) * (1 - E.soft(seg(T, 4.0, 4.4))));
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      text(g, 'срок прошёл — но не всё', 10, -128, 8, C.muted);
    },
  };

  SC['as8-prompt'] = {
    dur: 8,
    width: 380,
    label: 'Промпт о страховке летит к роботу; робот выдаёт заявление о возврате премии.',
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
        promptCard(g, cx, cy, cardK, 'промпт: страховка');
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
      if (docK > 0.5) text(g, 'заявление готово', -6, -40, 6, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      fig(g, bot, RX, 0, { sx: -1, ink: ORG, far: ORG_FAR, bot: { glow: doneK, blink: true, happy: doneK > 0.3 } });
      sparks(g, -24, -122, seg(T, 4.4, 5.0), 10, 5);
    },
  };

  SC['as8-prompt-komissiya'] = {
    dur: 7.5,
    width: 380,
    label: 'Второй промпт про комиссию летит к роботу; робот готовит претензию банку.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -120, RX = 78;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      let bot = breathe(P({ hF: [8, -56], hB: [-4, -50], head: [2, -116] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      let docK = 0, doneK = 0;
      const cardK = T < 0 ? 0.9 : (E.back(seg(T, 0.2, 0.5)) * (1 - seg(T, 1.5, 1.9))) * fade;
      if (cardK > 0) {
        const fly = T < 0 ? 0 : E.soft(seg(T, 0.6, 1.6));
        const cx = -70 + 118 * fly, cy = -98 - 20 * Math.sin(Math.PI * fly);
        promptCard(g, cx, cy, cardK, 'промпт: комиссия');
      }
      bankCard(g, -60, -52, T < 0 ? 0.9 : seg(T, 0.4, 0.8) * fade, 0);
      if (T >= 0) {
        bot = mix(bot, P({ head: [-4, -112] }, bot), E.soft(seg(T, 1.8, 2.2)) * (1 - E.soft(seg(T, 2.9, 3.3))));
        docK = seg(T, 3.0, 3.6) * fade;
        doneK = seg(T, 4.2, 4.6) * fade;
      } else {
        docK = 0.9; doneK = 0.9;
      }
      claimDoc(g, -34, -116, docK, 0, doneK);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      fig(g, bot, RX, 0, { sx: -1, ink: ORG, far: ORG_FAR, bot: { glow: doneK, blink: true, happy: doneK > 0.3 } });
      sparks(g, -24, -122, seg(T, 4.2, 4.8), 10, 5);
    },
  };

  SC['as8-proverka'] = {
    dur: 7.5,
    width: 380,
    label: 'Лупа проверяет заявление; загораются три проверки: нормативка, сроки и суммы, реквизиты.',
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

  SC['as8-escalaciya'] = {
    dur: 7,
    width: 380,
    label: 'Жалоба в Банк России: конверт уходит, появляется щит надзорного органа.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const envK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      envelope(g, -30, -104, envK, 0);
      const shK = T < 0 ? 0.9 : E.back(seg(T, 2.0, 2.4)) * fade;
      shield(g, 84, -112, shK);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera), E.soft(seg(T, 1.6, 2.0)) * (1 - E.soft(seg(T, 4.2, 4.6))));
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      text(g, 'жалоба в Банк России', 0, -128, 8, C.muted);
      sparks(g, 84, -120, seg(T, 2.0, 2.6), 10, 5);
    },
  };

  SC['as8-zhaloba-cb'] = {
    dur: 7.5,
    width: 380,
    label: 'Жалобу в Банк России тоже готовит ИИ: промпт к роботу, робот печатает жалобу.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -120, RX = 78;
      let vera = breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t);
      let bot = breathe(P({ hF: [8, -56], hB: [-4, -50], head: [2, -116] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      let docK = 0, doneK = 0;
      const cardK = T < 0 ? 0.9 : (E.back(seg(T, 0.2, 0.5)) * (1 - seg(T, 1.5, 1.9))) * fade;
      if (cardK > 0) {
        const fly = T < 0 ? 0 : E.soft(seg(T, 0.6, 1.6));
        const cx = -70 + 118 * fly, cy = -98 - 20 * Math.sin(Math.PI * fly);
        promptCard(g, cx, cy, cardK, 'промпт: жалоба');
      }
      if (T >= 0) {
        bot = mix(bot, P({ head: [-4, -112] }, bot), E.soft(seg(T, 1.8, 2.2)) * (1 - E.soft(seg(T, 2.9, 3.3))));
        docK = seg(T, 3.0, 3.6) * fade;
        doneK = seg(T, 4.2, 4.6) * fade;
      } else {
        docK = 0.9; doneK = 0.9;
      }
      claimDoc(g, -34, -116, docK, 0, doneK);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      fig(g, bot, RX, 0, { sx: -1, ink: ORG, far: ORG_FAR, bot: { glow: doneK, blink: true, happy: doneK > 0.3 } });
      sparks(g, -24, -122, seg(T, 4.2, 4.8), 10, 5);
    },
  };

  SC['as8-praktika'] = {
    dur: 7,
    width: 380,
    label: 'Задание: открыть чат, отправить промпт и проверить черновик.',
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

  SC['as8-bridge'] = {
    dur: 7,
    width: 380,
    label: 'Дальше: страховая отказала в выплате, история Сергея с автомобилем.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -105, MX = 105;
      let vera = breathe(P({ hF: [14, -66], hB: [-4, -52], head: [3, -114] }), t);
      let max = breathe(P({ hF: [10, -58], hB: [-4, -50], head: [-3, -114] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const polK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      policyDoc(g, -60, -114, polK, T < 0 ? 0.9 : seg(T, 1.6, 2.0), 0);
      const sayK = T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.5)) * (1 - seg(T, 4.6, 4.9)) * fade;
      bubble(g, 40, -112, 'дальше: страховая', sayK, { tail: -30, size: 8 });
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      fig(g, max, MX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : fade);
      text(g, 'урок девять — отказ в выплате', 0, -128, 8, C.muted);
    },
  };
})();
