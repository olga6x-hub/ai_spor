// Урок 5 «Перерасчёт за некачественные услуги ЖКХ»: пятнадцать сцен.
// Ведущие: Вера (эксперт, ink) и Максим (вопрошатель, ink). Героиня — Светлана.
// ИИ — оранжевый робот (только в сцене промпта). Фон — лист претензии.
// Load after stick.js: <stick-scene scene="as5-intro" play="view"></stick-scene>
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

  // ---------- пропы урока 5 ----------

  // квитанция ЖКХ: шапка, строки, подсвеченная строка «горячая вода»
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
      text(g, 'горячая вода', x + w / 2, y + 45.5, 6, C.ink);
    }
    g.restore();
  }

  // термометр: трубка, насечки, красный столбик; bandK — подсветка полосы «норма»
  function thermometer(g, x, y, k, bandK) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x - 4, y, 8, 58, 4); inkFill(g, C.paper, 1.4);
    g.beginPath(); g.arc(x, y + 64, 8, 0, Math.PI * 2);
    g.fillStyle = C.paper; g.fill();
    g.strokeStyle = C.ink; g.lineWidth = 1.4; g.stroke();
    for (let i = 0; i < 6; i++) ln(g, x + 2, y + 10 + i * 8, x + 7, y + 10 + i * 8, 1);
    if (bandK > 0) {
      g.globalAlpha = Math.min(1, k) * 0.7 * Math.min(1, bandK);
      rr(g, x - 6, y + 6, 12, 12, 2); inkFill(g, C.butterSoft || '#fdf0e7', 1);
      g.globalAlpha = Math.min(1, k);
    }
    // красный столбик — холодная вода, не дотягивает до нормы
    g.globalAlpha = Math.min(1, k);
    g.fillStyle = '#b91c1c';
    rr(g, x - 2, y + 44, 4, 16, 2); g.fill();
    g.beginPath(); g.arc(x, y + 64, 5, 0, Math.PI * 2); g.fill();
    g.restore();
  }

  // кран с изливом; dripK — падающая капля
  function faucet(g, x, y, k, dripK) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    ln(g, x - 16, y - 16, x, y, 3);
    ln(g, x, y, x + 18, y, 3);
    ln(g, x + 18, y, x + 18, y + 12, 3);
    if (dripK > 0) {
      g.globalAlpha = Math.min(1, k) * Math.min(1, dripK);
      g.beginPath(); g.arc(x + 18, y + 20, 3.2, 0, Math.PI * 2);
      g.fillStyle = C.sky; g.fill();
      g.strokeStyle = C.ink; g.lineWidth = 1; g.stroke();
    }
    g.restore();
  }

  // лист претензии / акт (общий документ с печатью и галочкой)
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

  // плашка с красным крестом (ошибка / миф)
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

  // смартфон (для звонка в диспетчерскую)
  function phoneIcon(g, x, y, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    const w = 24, h = 40;
    rr(g, x - w / 2, y - h / 2, w, h, 5); inkFill(g, C.paper, 1.4);
    rr(g, x - w / 2 + 3, y - h / 2 + 5, w - 6, h - 16, 2); inkFill(g, '#f4f4f4', 1);
    g.restore();
  }

  // позы
  function veraPose(t) { return breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t); }
  function maxPose(t) { return breathe(P({ hF: [10, -58], hB: [-4, -50], head: [-3, -114] }), t); }
  function svetaPose(t) { return breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), t); }

  // ---------- сцены ----------

  SC['as5-intro'] = {
    dur: 7,
    width: 380,
    label: 'Вера и Максим представляются; на столе термометр и квитанция ЖКХ за горячую воду.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -105, MX = 105;
      let vera = veraPose(t);
      let max = maxPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const recK = T < 0 ? 0.9 : E.back(seg(T, 0.5, 0.9)) * fade;
      const thK = T < 0 ? 0.9 : E.back(seg(T, 1.2, 1.6)) * fade;
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        const talkV = seg(T, 0.3, 0.6) * (1 - seg(T, 2.0, 2.3));
        const mV = Math.abs(Math.sin(T * 10)) * 1.4 * talkV;
        vera = Object.assign({}, vera, { head: [vera.head[0] + mV * 0.4, vera.head[1] - mV] });
        max = mix(max, P({ head: [-6, -113] }, max), E.soft(seg(T, 2.2, 2.6)) * (1 - E.soft(seg(T, 4.0, 4.4))));
      }
      receiptDoc(g, -44, -116, recK, 0.9);
      thermometer(g, 34, -114, thK, 0);
      text(g, 'перерасчёт за услуги ЖКХ', 0, -128, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      fig(g, max, MX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : fade);
      bubble(g, -24, -114, 'защищаем свои деньги', T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.6)) * (1 - seg(T, 2.6, 2.9)) * fade, { tail: -30, size: 8 });
    },
  };

  SC['as5-istoriya'] = {
    dur: 7.5,
    width: 380,
    label: 'Светлана открывает кран, из него течёт еле тёплая вода, а квитанция пришла за полную горячую воду.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const SX = -112;
      let sveta = svetaPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const fK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const recK = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      const dripK = T < 0 ? 0.6 : 0.55 + 0.45 * Math.sin(t * 3);
      if (T >= 0) {
        sveta = mix(sveta, P({ hF: [40, -96], head: [10, -116], hB: [-4, -54] }, sveta),
          E.soft(seg(T, 0.8, 1.3)) * (1 - E.soft(seg(T, 3.0, 3.4))));
      }
      faucet(g, 4, -72, fK, dripK);
      receiptDoc(g, 78, -116, recK, 0.9);
      text(g, 'еле тёплая вода — плата как за кипяток', 0, -128, 7.5, C.muted);
      fig(g, sveta, SX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, SX, 'Светлана', T < 0 ? 0.9 : fade);
      if (T < 0) {
        sveta = mix(sveta, P({ head: [6, -113] }, sveta), pulse(t, 6, 2, 2));
      }
      sparks(g, 22, -52, T < 0 ? 0 : seg(T, 2.4, 2.9), 8, 4);
    },
  };

  SC['as5-oshibka'] = {
    dur: 7,
    width: 380,
    label: 'Три ошибки Светланы: жаловалась на словах, не замерила температуру, не добилась акта.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const errs = ['жалоба на словах', 'без замера', 'без акта'];
      const ys = [-62, -84, -106];
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [40, -100], head: [10, -116], hB: [-4, -54] }, vera),
          E.soft(seg(T, 0.5, 1.0)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.8 + i * 0.55, 1.15 + i * 0.55)) * fade;
        crossTag(g, -20, ys[i], 92, errs[i], k, 7);
      }
      text(g, 'три ошибки Светланы', 0, -128, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as5-norma'] = {
    dur: 7.5,
    width: 380,
    label: 'Норма горячей воды: от шестидесяти до семидесяти пяти градусов, допустимые отклонения днём и ночью.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const thK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const bandK = T < 0 ? 0.9 : E.back(seg(T, 1.2, 1.5)) * fade;
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 4.2, 4.6))));
      }
      thermometer(g, -28, -116, thK, bandK);
      const dK = T < 0 ? 0.9 : E.back(seg(T, 2.0, 2.4)) * fade;
      const nK = T < 0 ? 0.9 : E.back(seg(T, 2.6, 3.0)) * fade;
      tag(g, 52, -104, 84, 'норма воды', T < 0 ? 0.9 : E.back(seg(T, 1.2, 1.5)) * fade, 7);
      tag(g, 52, -60, 84, 'днём — небольшое', dK, 7);
      tag(g, 52, -36, 84, 'ночью — чуть больше', nK, 7);
      text(g, 'норма горячей воды', 0, -128, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as5-pereraschyot'] = {
    dur: 7,
    width: 380,
    label: 'За холодную воду плата снижается; чем холоднее, тем больше перерасчёт.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const recK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const arK = T < 0 ? 0.9 : E.back(seg(T, 1.2, 1.6)) * fade;
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [40, -100], head: [10, -116], hB: [-4, -54] }, vera),
          E.soft(seg(T, 0.8, 1.2)) * (1 - E.soft(seg(T, 3.6, 4.0))));
      }
      receiptDoc(g, -36, -116, recK, 0.9);
      if (arK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, arK);
        ln(g, 48, -66, 48, -34, 2.4);
        g.beginPath(); g.moveTo(40, -42); g.lineTo(48, -34); g.lineTo(56, -42);
        g.strokeStyle = '#b91c1c'; g.lineWidth = 2.4; g.stroke();
        g.restore();
      }
      tag(g, 70, -78, 76, 'плата ниже', T < 0 ? 0.9 : E.back(seg(T, 2.0, 2.4)) * fade, 7.5);
      text(g, 'холодная вода — плата снижается', 0, -128, 7.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as5-mify'] = {
    dur: 7,
    width: 380,
    label: 'Развеиваем сомнения: перерасчёт — не копейки и не напрасная возня.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const MX = 116;
      let max = maxPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      if (T < 0) {
        max = mix(max, P({ head: [-6, -113] }, max), pulse(t, 6, 2, 2));
      } else {
        max = mix(max, P({ hF: [40, -100], head: [-10, -116] }, max),
          E.soft(seg(T, 0.5, 1.0)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      crossTag(g, -34, -66, 88, 'это копейки', T < 0 ? 0.9 : E.back(seg(T, 0.6, 1.0)) * fade, 7.5);
      crossTag(g, -34, -40, 112, 'всё равно не поможет', T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade, 7.5);
      tag(g, 16, -104, 88, 'это ваше право', T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade, 7.5);
      text(g, 'сомнения не должны останавливать', 0, -128, 7.5, C.muted);
      fig(g, max, MX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : fade);
    },
  };

  SC['as5-algoritm'] = {
    dur: 8,
    width: 380,
    label: 'Четыре шага: фиксация, акт, заявление, жалоба в жилинспекцию.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const MX = 126;
      let max = maxPose(t);
      const steps = ['фиксация', 'акт', 'заявление', 'инспекция'];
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
      text(g, 'алгоритм перерасчёта', 0, -128, 8, C.muted);
      fig(g, max, MX, 0, { sx: -1, ink: INK, far: INK_FAR });
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : fade);
      sparks(g, xs[3] + 40, ys[3] - 20, seg(T, 5.4, 6.0), 10, 5);
    },
  };

  SC['as5-fiksatsiya'] = {
    dur: 7.5,
    width: 380,
    label: 'Шаг первый: звонок в аварийно-диспетчерскую службу и замер температуры термометром.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const SX = -116;
      let sveta = svetaPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const phK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const thK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      if (T < 0) {
        sveta = mix(sveta, P({ head: [6, -113] }, sveta), pulse(t, 6, 2, 2));
      } else {
        sveta = mix(sveta, P({ hF: [40, -100], head: [10, -116], hB: [-4, -54] }, sveta),
          E.soft(seg(T, 1.2, 1.7)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      phoneIcon(g, -40, -104, phK);
      thermometer(g, 40, -116, thK, 0);
      tag(g, 10, -40, 100, 'номер заявки и время', T < 0 ? 0.9 : E.back(seg(T, 2.6, 3.0)) * fade, 7);
      text(g, 'фиксация: звонок и замер', 0, -128, 7.5, C.muted);
      fig(g, sveta, SX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, SX, 'Светлана', T < 0 ? 0.9 : fade);
    },
  };

  SC['as5-akt'] = {
    dur: 7,
    width: 380,
    label: 'Акт о некачественной услуге: его составляет компания, подписывают обе стороны.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = veraPose(t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const docK = T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade;
      const stampK = T < 0 ? 0.9 : seg(T, 2.0, 2.4) * fade;
      const sigK = T < 0 ? 0.9 : E.back(seg(T, 2.6, 3.0)) * fade;
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        vera = mix(vera, P({ hF: [40, -100], head: [10, -116], hB: [-4, -54] }, vera),
          E.soft(seg(T, 1.0, 1.4)) * (1 - E.soft(seg(T, 4.2, 4.6))));
      }
      claimDoc(g, -36, -116, docK, stampK, 0);
      tag(g, 60, -100, 84, 'подпись ваша', T < 0 ? 0.9 : E.back(seg(T, 1.2, 1.6)) * fade, 7);
      tag(g, 60, -74, 84, 'и компании', sigK, 7);
      tag(g, 60, -48, 84, 'замечания впишите', T < 0 ? 0.9 : E.back(seg(T, 3.2, 3.6)) * fade, 7);
      text(g, 'акт о некачественной услуге', 0, -128, 7.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as5-prompt'] = {
    dur: 8,
    width: 380,
    label: 'Робот в ИИ-чате печатает заявление о перерасчёте по готовому промпту.',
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
      if (docK > 0.5) text(g, 'заявление готово', 60, -32, 6, C.muted);
      fig(g, bot, RX, 0, { sx: -1, ink: ORG, far: ORG_FAR, bot: { glow: doneK, blink: true, happy: doneK > 0.3 } });
      sparks(g, 56, -122, seg(T, 3.6, 4.2), 10, 5);
    },
  };

  SC['as5-check'] = {
    dur: 7.5,
    width: 380,
    label: 'Три проверки ответа нейросети: ссылка на норму, реквизиты, цифры и сроки.',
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
      const checks = ['ссылка на норму', 'реквизиты', 'цифры и сроки'];
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 1.2 + i * 0.7, 1.55 + i * 0.7)) * fade;
        if (k <= 0) { continue; }
        const cy = -102 + i * 24;
        g.save();
        g.globalAlpha = Math.min(1, k);
        rr(g, 26, cy - 10, 92, 20, 4); inkFill(g, C.paper, 1.4);
        text(g, checks[i], 72, cy + 3, 7, C.ink);
        g.restore();
        tickBadge(g, 112, cy - 10, T < 0 ? 0.9 : seg(T, 1.5 + i * 0.7, 1.8 + i * 0.7) * fade, 7);
      }
      text(g, 'проверяем ответ нейросети', 0, -130, 8, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 72, -36, seg(T, 3.4, 4.0), 10, 5);
    },
  };

  SC['as5-praktika'] = {
    dur: 7,
    width: 380,
    label: 'Практика: взять свою квитанцию, замерить температуру и собрать свой промпт.',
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
      receiptDoc(g, -76, -116, T < 0 ? 0.9 : E.back(seg(T, 0.4, 0.8)) * fade, 0.9);
      thermometer(g, -12, -116, T < 0 ? 0.9 : E.back(seg(T, 1.2, 1.6)) * fade, 0);
      tag(g, 56, -104, 76, 'свой промпт', T < 0 ? 0.9 : E.back(seg(T, 2.0, 2.4)) * fade, 7.5);
      tag(g, 56, -66, 88, 'без риска', T < 0 ? 0.9 : E.back(seg(T, 2.6, 3.0)) * fade, 7);
      text(g, 'практика: свой случай', 0, -128, 7.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as5-eskalatsiya'] = {
    dur: 7,
    width: 380,
    label: 'Жалоба в государственную жилищную инспекцию, срок рассмотрения тридцать дней.',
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
      claimDoc(g, -56, -116, docK, 0, 0);
      // щит инспекции
      const shK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      if (shK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, shK);
        g.beginPath();
        g.moveTo(56, -118); g.lineTo(88, -118); g.lineTo(88, -92);
        g.lineTo(72, -78); g.lineTo(56, -92); g.closePath();
        inkFill(g, C.butterSoft || '#fdf0e7', 1.6);
        g.strokeStyle = C.ink; g.lineWidth = 1.6;
        g.beginPath(); g.moveTo(63, -103); g.lineTo(70, -96); g.lineTo(82, -110); g.stroke();
        g.restore();
      }
      tag(g, 74, -56, 84, 'срок — тридцать дней', T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade, 7);
      text(g, 'жалоба в жилинспекцию', 0, -128, 7.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as5-otkaz'] = {
    dur: 7,
    width: 380,
    label: 'Письменный отказ компании — тоже документ, который работает на вас.',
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
      tag(g, 26, -88, 76, 'отказ', T < 0 ? 0.9 : E.back(seg(T, 1.2, 1.6)) * fade, 8);
      const doneK = T < 0 ? 0 : seg(T, 2.6, 3.0) * fade;
      tickBadge(g, 72, -48, doneK, 9);
      tag(g, 72, -30, 88, 'работает на вас', T < 0 ? 0.9 : E.back(seg(T, 2.8, 3.2)) * fade, 7);
      text(g, 'отказ — тоже документ', 0, -128, 7.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 72, -54, seg(T, 2.6, 3.2), 10, 5);
    },
  };

  SC['as5-bridge'] = {
    dur: 7,
    width: 380,
    label: 'Мостик к уроку шесть: Николай и договор управления.',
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
        vera = mix(vera, P({ hF: [-6, -96], head: [-6, -113] }, vera),
          E.soft(seg(T, 0.9, 1.3)) * (1 - E.soft(seg(T, 3.4, 3.8))));
      }
      claimDoc(g, -60, -116, docK, 0, 0);
      // дом
      if (T < 0 || T > 0.5) {
        g.save();
        g.globalAlpha = (T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8))) * fade;
        g.strokeStyle = C.ink; g.lineWidth = 1.5;
        g.strokeRect(30, -74, 44, 30);
        g.beginPath(); g.moveTo(24, -74); g.lineTo(52, -92); g.lineTo(80, -74); g.stroke();
        g.strokeRect(48, -56, 9, 12);
        g.restore();
      }
      const arK = T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade;
      if (arK > 0) {
        g.save();
        g.globalAlpha = Math.min(1, arK);
        g.setLineDash([4, 4]);
        ln(g, 84, -60, 118, -60, 1.6);
        g.setLineDash([]);
        g.beginPath(); g.moveTo(118, -60); g.lineTo(108, -65); g.moveTo(118, -60); g.lineTo(108, -55);
        g.strokeStyle = C.ink; g.lineWidth = 1.6; g.stroke();
        g.restore();
      }
      text(g, 'дальше — спор с управляющей компанией', 0, -128, 7.5, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };
})();
