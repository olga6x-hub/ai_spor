// Урок 13 «Задержка или отмена рейса»: шестнадцать сцен.
// Ведущие: Вера (эксперт, ink) и Максим (вопрошатель, ink). Герои — Алёна и Виктор (ink).
// ИИ — оранжевый робот (только в сценах про промпт/чат).
// Load after stick.js: <stick-scene scene="as13-intro" play="view"></stick-scene>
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

  // табло вылета
  function tablo(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 82, h = 48;
    g.save(); g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 4); inkFill(g, C.paper, 1.5);
    rr(g, x + 7, y + 7, w - 14, 7, 2); inkFill(g, '#efe7df', 1);
    text(g, 'вылет', x + w / 2, y + 10, 6, C.soft);
    for (let i = 0; i < 3; i++) ln(g, x + 7, y + 20 + i * 8, x + w - 7 - (i % 2) * 9, y + 20 + i * 8, 1.1);
    g.restore();
  }

  // чемодан
  function chemodan(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 44, h = 32;
    g.save(); g.globalAlpha = Math.min(1, k);
    ln(g, x + 8, y, x + 8, y - 7, 1.4);
    ln(g, x + 36, y, x + 36, y - 7, 1.4);
    ln(g, x + 8, y - 7, x + 36, y - 7, 1.4);
    rr(g, x, y, w, h, 5); inkFill(g, C.paper, 1.5);
    ln(g, x + 4, y + 14, x + w - 4, y + 14, 1.1);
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

  // стакан напитка
  function napitok(g, x, y, k) {
    if (k <= 0) { return; }
    g.save(); g.globalAlpha = Math.min(1, k);
    g.beginPath();
    g.moveTo(x - 6, y - 16); g.lineTo(x + 6, y - 16); g.lineTo(x + 4, y); g.lineTo(x - 4, y); g.closePath();
    inkFill(g, C.paper, 1.3);
    ln(g, x - 5, y - 11, x + 5, y - 11, 1);
    g.restore();
  }

  // тарелка с едой
  function eda(g, x, y, k) {
    if (k <= 0) { return; }
    g.save(); g.globalAlpha = Math.min(1, k);
    g.beginPath(); g.arc(x, y, 9, 0, Math.PI * 2); inkFill(g, C.paper, 1.4);
    g.beginPath(); g.arc(x, y, 4, 0, Math.PI * 2); g.fillStyle = C.butter; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 1; g.stroke();
    g.restore();
  }

  // гостиница
  function hotel(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 42, h = 32;
    g.save(); g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 3); inkFill(g, C.paper, 1.5);
    text(g, 'гостиница', x + w / 2, y + 9, 6, C.soft);
    ln(g, x + 6, y + h - 6, x + w - 6, y + h - 6, 1.2);
    rr(g, x + 6, y + h - 14, 10, 8, 2); inkFill(g, C.paper, 1);
    g.restore();
  }

  // справка о задержке
  function spravka(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 54, h = 40;
    g.save(); g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 3); inkFill(g, C.paper, 1.5);
    rr(g, x + 7, y + 7, w - 14, 7, 2); inkFill(g, '#efe7df', 1);
    text(g, 'справка', x + w / 2, y + 9.5, 6, C.soft);
    for (let i = 0; i < 2; i++) ln(g, x + 7, y + 20 + i * 7, x + w - 7 - (i % 2) * 8, y + 20 + i * 7, 1.1);
    g.restore();
  }

  // самолёт
  function plane(g, x, y, k) {
    if (k <= 0) { return; }
    g.save(); g.globalAlpha = Math.min(1, k);
    ln(g, x - 22, y + 4, x + 22, y - 4, 1.6);
    ln(g, x - 6, y, x - 16, y + 8, 1.3);
    ln(g, x + 4, y - 2, x + 14, y + 6, 1.3);
    ln(g, x - 22, y + 4, x - 28, y + 8, 1.3);
    g.restore();
  }

  // поезд (для мостика)
  function train(g, x, y, k) {
    if (k <= 0) { return; }
    const w = 60, h = 26;
    g.save(); g.globalAlpha = Math.min(1, k);
    rr(g, x, y, w, h, 4); inkFill(g, C.paper, 1.5);
    for (let i = 0; i < 3; i++) { rr(g, x + 6 + i * 16, y + 5, 10, 8, 2); inkFill(g, '#f4f4f4', 1); }
    g.beginPath(); g.arc(x + 12, y + h, 5, 0, Math.PI * 2); g.strokeStyle = C.ink; g.lineWidth = 1.3; g.stroke();
    g.beginPath(); g.arc(x + 44, y + h, 5, 0, Math.PI * 2); g.stroke();
    rr(g, x + 6, y - 8, 8, 8, 2); inkFill(g, C.paper, 1.2);
    g.restore();
  }

  function veraPose(t) { return breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t); }
  function maxPose(t) { return breathe(P({ hF: [10, -58], hB: [-4, -50], head: [-3, -114] }), t); }
  function botPose(t) { return breathe(P({ hF: [8, -56], hB: [-4, -50], head: [2, -116] }), t); }

  // ---------- сцены ----------

  SC['as13-intro'] = {
    dur: 7,
    width: 380,
    label: 'Вера и Максим представляются; табло вылета со статусом задержка и чемодан.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -110, MX = 110;
      let vera = veraPose(t);
      let max = maxPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const tbK = T < 0 ? 0.9 : E.back(seg(T, 0.5, 0.9)) * fade;
      const warnK = T < 0 ? 0.9 : E.back(seg(T, 1.5, 1.9)) * fade;
      const chK = T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade;
      if (T >= 0) {
        const talk = seg(T, 0.3, 0.6) * (1 - seg(T, 1.6, 1.9));
        const m = Math.abs(Math.sin(T * 10)) * 1.4 * talk;
        vera = Object.assign({}, vera, { head: [vera.head[0] + m * 0.4, vera.head[1] - m] });
        max = mix(max, P({ head: [-6, -113] }, max), E.soft(seg(T, 2.0, 2.4)) * (1 - E.soft(seg(T, 3.2, 3.6))));
      }
      tablo(g, -52, -116, tbK);
      warnPill(g, -30, -76, 'задержка', warnK, 7);
      chemodan(g, 44, -110, chK);
      text(g, 'аэропорт: задержка рейса', 0, -30, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      fig(g, max, MX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : fade);
    },
  };

  SC['as13-story1'] = {
    dur: 7.5,
    width: 380,
    label: 'Алёна и Виктор у табло: рейс переносят, потом отменяют; чемодан стоит рядом.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -70, VX = 70;
      let alena = veraPose(t);
      let viktor = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const tbK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      const warnK = T < 0 ? 0.9 : E.back(seg(T, 1.0, 1.4)) * fade;
      const cancelK = T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade;
      const chK = T < 0 ? 0.9 : E.back(seg(T, 3.0, 3.4)) * fade;
      if (T >= 0) {
        alena = mix(alena, P({ head: [6, -113] }, alena), E.soft(seg(T, 1.4, 1.8)) * (1 - E.soft(seg(T, 2.4, 2.8))));
        viktor = mix(viktor, P({ head: [-6, -113] }, viktor), E.soft(seg(T, 1.6, 2.0)) * (1 - E.soft(seg(T, 2.6, 3.0))));
      }
      tablo(g, -10, -120, tbK);
      warnPill(g, -10, -80, 'задержка', warnK, 7);
      warnPill(g, -10, -56, 'отмена', cancelK, 7);
      chemodan(g, 46, -44, chK);
      text(g, 'рейс всё переносят', 0, -130, 8, C.muted);
      fig(g, alena, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      fig(g, viktor, VX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Алёна', T < 0 ? 0.9 : fade);
      nameBadge(g, VX, 'Виктор', T < 0 ? 0.9 : fade);
    },
  };

  SC['as13-story2'] = {
    dur: 7.5,
    width: 380,
    label: 'Ошибка героев: сидят и ждут молча, не требуют ни напитков, ни еды.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -70, VX = 70;
      let alena = veraPose(t);
      let viktor = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const nK = T < 0 ? 0.9 : E.back(seg(T, 0.5, 0.9)) * fade;
      const eK = T < 0 ? 0.9 : E.back(seg(T, 1.2, 1.6)) * fade;
      const crossK = T < 0 ? 0.9 : seg(T, 2.2, 2.8) * fade;
      if (T >= 0) {
        alena = mix(alena, P({ head: [5, -112] }, alena), E.soft(seg(T, 0.6, 1.0)) * (1 - E.soft(seg(T, 2.0, 2.4))));
      }
      napitok(g, -30, -110, nK);
      eda(g, 4, -112, eK);
      if (crossK > 0) {
        g.save(); g.globalAlpha = Math.min(1, crossK) * 0.9;
        ln(g, -36, -126, -24, -94, 2.2, RED);
        ln(g, -24, -126, -36, -94, 2.2, RED);
        ln(g, -3, -122, 11, -102, 2.2, RED);
        ln(g, 11, -122, -3, -102, 2.2, RED);
        g.restore();
      }
      text(g, 'ждали молча — без еды', 0, -130, 8, C.muted);
      fig(g, alena, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      fig(g, viktor, VX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Алёна', T < 0 ? 0.9 : fade);
      nameBadge(g, VX, 'Виктор', T < 0 ? 0.9 : fade);
    },
  };

  SC['as13-fap'] = {
    dur: 7.5,
    width: 380,
    label: 'Права по часам: напитки, горячее питание, гостиница — обязанность авиакомпании.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const items = ['напитки', 'питание', 'гостиница'];
      const ys = [-106, -78, -50];
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.6 + i * 0.7, 0.95 + i * 0.7)) * fade;
        if (k <= 0) { continue; }
        warnPill(g, 10, ys[i], items[i], k, 7.5);
      }
      if (T >= 0) {
        vera = mix(vera, P({ hF: [26, -100], head: [7, -113] }, vera),
          E.soft(seg(T, 1.2, 1.6)) * (1 - E.soft(seg(T, 3.8, 4.2))));
      }
      text(g, 'что положено пассажиру', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as13-kompensacia'] = {
    dur: 7.5,
    width: 380,
    label: 'Штраф за задержку и убытки: билет и жёлтая плашка «штраф за часы».',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const bK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const pillK = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.8, 4.2))));
      }
      bilet(g, -20, -118, bK);
      warnPill(g, 46, -112, 'штраф за часы', pillK, 7);
      tag(g, 36, -60, 92, 'убытки тоже взыщут', tagK, 7);
      text(g, 'компенсация за задержку', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as13-bilet'] = {
    dur: 7,
    width: 380,
    label: 'Возврат билета: полный возврат или другой рейс — выбор за пассажиром.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const bK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const doneK = T < 0 ? 0.9 : seg(T, 1.4, 1.8) * fade;
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.4, 3.8))));
      }
      bilet(g, -16, -118, bK);
      tickBadge(g, 18, -106, doneK, 8);
      tag(g, 40, -60, 86, 'или другой рейс', tagK, 7);
      text(g, 'возврат билета', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as13-algoritm'] = {
    dur: 7.5,
    width: 380,
    label: 'Четыре шага: зафиксировать время, отметка, питание, сохранить чеки.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -122;
      let vera = veraPose(t);
      const steps = ['время', 'отметка', 'питание', 'чеки'];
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

  SC['as13-spravka'] = {
    dur: 7,
    width: 380,
    label: 'Фиксация задержки: справка на стойке или фото табло — всё это доказательства.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const spK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const tbK = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.4, 3.8))));
      }
      spravka(g, -14, -118, spK);
      tablo(g, 44, -116, tbK);
      tag(g, 44, -62, 96, 'фото табло тоже работает', tagK, 6.5);
      text(g, 'фиксируем задержку', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as13-bagazh'] = {
    dur: 7,
    width: 380,
    label: 'Потеря багажа: чемодан уехал, оформляем акт на стойке розыска.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const chK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.2, 1.6)) * (1 - E.soft(seg(T, 3.2, 3.6))));
      }
      chemodan(g, -16, -108, chK);
      // вопросительный знак — чемодан потерян
      const qK = T < 0 ? 0.9 : E.back(seg(T, 1.0, 1.4)) * fade;
      if (qK > 0) {
        g.save(); g.globalAlpha = Math.min(1, qK);
        g.beginPath(); g.arc(20, -118, 8, 0, Math.PI * 2); g.fillStyle = C.butter; g.fill();
        g.strokeStyle = C.ink; g.lineWidth = 1.4; g.stroke();
        text(g, '?', 20, -114.5, 11, C.ink);
        g.restore();
      }
      tag(g, 40, -62, 92, 'акт на стойке розыска', tagK, 7);
      text(g, 'чемодан потерялся', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as13-prompt'] = {
    dur: 8,
    width: 380,
    label: 'Карточка промпта летит к роботу, робот выдаёт претензию к авиакомпании с галочкой.',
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
      text(g, 'претензия к авиакомпании', 66, -32, 6, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      fig(g, bot, RX, 0, { sx: -1, ink: ORG, far: ORG_FAR, bot: { glow: doneK, blink: true, happy: doneK > 0.3 } });
      sparks(g, 100, -122, seg(T, 4.5, 5.1), 10, 5);
    },
  };

  SC['as13-prompt2'] = {
    dur: 7,
    width: 380,
    label: 'Меняем задачу: вместо задержки — пропажа багажа, претензия о компенсации.',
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
        text(g, 'задержка рейса', 88, -100, 7, C.ink);
        g.restore();
      }
      if (k2 > 0 && a2 > 0) {
        g.save(); g.globalAlpha = Math.min(1, k2) * a2;
        rr(g, 48, -112, 82, 20, 4); inkFill(g, C.paper, 1.4);
        text(g, 'пропажа багажа', 89, -100, 7, C.ink);
        g.restore();
      }
      text(g, 'меняем задачу', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      fig(g, bot, RX, 0, { sx: -1, ink: ORG, far: ORG_FAR, bot: { blink: true } });
      sparks(g, 89, -92, seg(T, 2.1, 2.7), 10, 5);
    },
  };

  SC['as13-rosaviatsia'] = {
    dur: 7,
    width: 380,
    label: 'Росавиация и Роспотребнадзор: жалоба на перевозчика, маршрут по нарастающей.',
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
      tag(g, 44, -108, 84, 'Росавиация', t1, 7);
      tag(g, 44, -80, 96, 'Роспотребнадзор', t2, 7);
      text(g, 'надзор за перевозчиком', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as13-check'] = {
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

  SC['as13-razvyazka'] = {
    dur: 7,
    width: 380,
    label: 'Авиакомпания вернула деньги за билеты и компенсировала расходы на еду.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -70, VX = 70;
      let alena = veraPose(t);
      let viktor = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const bK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const doneK = T < 0 ? 0.9 : seg(T, 1.6, 2.0) * fade;
      const sayK = T < 0 ? 0 : E.back(seg(T, 2.4, 2.7)) * (1 - seg(T, 5.2, 5.5)) * fade;
      if (T >= 0) {
        alena = mix(alena, P({ head: [6, -113] }, alena), E.soft(seg(T, 0.6, 1.0)) * (1 - E.soft(seg(T, 1.8, 2.2))));
      }
      bilet(g, -20, -116, bK);
      tickBadge(g, 14, -104, doneK, 8);
      text(g, 'деньги вернулись', -20, -36, 7, C.muted);
      fig(g, alena, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      fig(g, viktor, VX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Алёна', T < 0 ? 0.9 : fade);
      nameBadge(g, VX, 'Виктор', T < 0 ? 0.9 : fade);
      bubble(g, -60, -114, 'билеты вернули', sayK, { tail: -10, size: 8 });
      sparks(g, 12, -110, seg(T, 1.6, 2.2), 10, 5);
    },
  };

  SC['as13-praktika'] = {
    dur: 7,
    width: 380,
    label: 'Практика: табло и билет как факты, промпт отправляется в ИИ-чат.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116, RX = 52;
      let vera = veraPose(t);
      let bot = botPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const tbK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const cardK = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      const doneK = T < 0 ? 0.9 : seg(T, 2.4, 2.8) * fade;
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 3.6, 4.0))));
      }
      tablo(g, -60, -118, tbK);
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

  SC['as13-bridge'] = {
    dur: 7,
    width: 380,
    label: 'Мостик к уроку про поезд: поезд дальнего следования, стрелка дальше.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -112, MX = 112;
      let vera = veraPose(t);
      let max = maxPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const trK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const tagK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      const arK = T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade;
      train(g, -64, -108, trK);
      tag(g, 24, -112, 74, 'поезд', tagK, 7);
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
      text(g, 'дальше — поезд', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      fig(g, max, MX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : fade);
    },
  };
})();
