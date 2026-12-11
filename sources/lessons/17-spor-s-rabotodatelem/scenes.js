// Урок 17 «Спор с работодателем»: шестнадцать сцен (последний урок курса).
// Ведущие: Вера (эксперт, ink) и Максим (вопрошатель, ink). Героиня — Ксения (ink).
// ИИ — оранжевый робот (только в сцене про промпт). Все герои вымышленные.
// Load after stick.js: <stick-scene scene="as17-intro" play="view"></stick-scene>
(function () {
  const SC = (window.SCENES = window.SCENES || {});
  const R = window.RIG;
  const { C, E, P, mix, fig, inkFill, rr, ln, text, seg, breathe, pulse, bubble, tickBadge, sparks } = R;

  const ORG = '#d97757', ORG_FAR = '#e8b7a3';      // робот-ИИ (единственный цветной персонаж)
  const INK = C.ink, INK_FAR = C.far;              // Вера, Максим, Ксения — чернильные
  const AMBER = C.amber || '#b45309';

  // бейдж с именем ведущего (единый стандарт курса)
  function nameBadge(g, x, name, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x - 17, -11, 34, 11, 3); inkFill(g, C.paper, 1.2);
    text(g, name, x, -2.8, 6, C.ink);
    g.restore();
  }

  // плашка-подпись
  function tag(g, cx, cy, w, s, k, size) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, cx - w / 2, cy - 9, w, 18, 4); inkFill(g, C.paper, 1.4);
    text(g, s, cx, cy + (size || 7) * 0.35, size || 7, C.ink);
    g.restore();
  }

  // окно-браузер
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

  // трудовая книжка
  function trudBook(g, x, y, k) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, 38, 50, 3); inkFill(g, C.paper, 1.5);
    text(g, 'трудовая', x + 19, y + 20, 6, C.ink);
    text(g, 'книжка', x + 19, y + 30, 6, C.ink);
    ln(g, x + 6, y + 40, x + 32, y + 40, 1.1);
    g.restore();
  }

  // расчётный лист (строки + подсвеченная строка)
  function paySlip(g, x, y, k, lit) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    rr(g, x, y, 62, 54, 3); inkFill(g, C.paper, 1.5);
    const rows = ['зарплата', 'отпуск', 'итог'];
    for (let i = 0; i < 3; i++) {
      const yy = y + 14 + i * 14;
      const on = Math.max(0, Math.min(1, lit - i));
      if (on > 0.3) { rr(g, x + 6, yy - 7, 50, 12, 3); inkFill(g, C.butter, 1.1); }
      text(g, rows[i], x + 16, yy + 2, 6.5, on > 0.5 ? C.ink : C.soft, 'left');
      ln(g, x + 34, yy, x + 56, yy, 1.1);
    }
    g.restore();
  }

  // щит с галочкой (защита прав)
  function shield(g, x, y, k, tick) {
    if (k <= 0) { return; }
    g.save();
    g.globalAlpha = Math.min(1, k);
    g.beginPath();
    g.moveTo(x - 20, y - 22); g.lineTo(x + 20, y - 22); g.lineTo(x + 20, y + 4);
    g.lineTo(x, y + 20); g.lineTo(x - 20, y + 4); g.closePath();
    inkFill(g, C.paper, 1.6);
    if (tick > 0) {
      g.strokeStyle = C.ink; g.lineWidth = 1.8;
      g.beginPath(); g.moveTo(x - 8, y - 6); g.lineTo(x - 2, y + 0); g.lineTo(x + 10, y - 12); g.stroke();
    }
    g.restore();
  }

  // позы
  function veraPose() { return breathe(P({ hF: [12, -64], hB: [-4, -52], head: [3, -114] }), 0); }
  function maxPose() { return breathe(P({ hF: [10, -58], hB: [-4, -50], head: [-3, -114] }), 0); }
  function kseniaPose() { return breathe(P({ hF: [10, -58], hB: [-4, -50], head: [2, -114] }), 0); }

  // ---------- сцены ----------

  SC['as17-intro'] = {
    dur: 7,
    width: 380,
    label: 'Вера и Максим представляют Ксению; последний урок — полный набор инструментов.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116, MX = 116;
      let vera = breathe(veraPose(), t);
      let max = breathe(maxPose(), t);
      let sayK = 0;
      if (T < 0) {
        vera = mix(vera, P({ head: [6, -113] }, vera), pulse(t, 6, 2, 2));
      } else {
        const fade = 1 - seg(T, this.dur - 0.45, this.dur);
        sayK = E.back(seg(T, 2.2, 2.5)) * (1 - seg(T, 4.8, 5.1)) * fade;
        const talk = seg(T, 0.3, 0.6) * (1 - seg(T, 1.8, 2.1));
        const m = Math.abs(Math.sin(T * 10)) * 1.4 * talk;
        vera = Object.assign({}, vera, { head: [vera.head[0] + m * 0.4, vera.head[1] - m] });
      }
      // ряд карточек-инструментов
      const tools = ['претензия', 'жалоба', 'суд'];
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.5 + i * 0.5, 0.85 + i * 0.5)) * (1 - seg(T, this.dur - 0.45, this.dur));
        if (k <= 0) { continue; }
        const cx = -48 + i * 48;
        g.save(); g.globalAlpha = Math.min(1, k);
        rr(g, cx - 22, -100, 44, 20, 4); inkFill(g, C.paper, 1.3);
        text(g, tools[i], cx, -86.5, 6.5, C.ink);
        g.restore();
      }
      text(g, 'спор с работодателем', 0, -122, 9, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      fig(g, max, MX, 0, { sx: -1, ink: INK, far: INK_FAR });
      bubble(g, -30, -114, 'полный набор инструментов', sayK, { tail: -30, size: 8 });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : 1 - seg(T, this.dur - 0.45, this.dur));
      nameBadge(g, MX, 'Максим', T < 0 ? 0.9 : 1 - seg(T, this.dur - 0.45, this.dur));
    },
  };

  SC['as17-istoriya'] = {
    dur: 8,
    width: 380,
    label: 'История Ксении: трудовую книжку отдали, а расчёт — нет.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const KX = -116;
      let ksenia = breathe(kseniaPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      trudBook(g, -50, -118, T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade);
      // пустой расчётный лист — денег нет
      const slipK = T < 0 ? 0.9 : E.back(seg(T, 1.3, 1.7)) * fade;
      if (slipK > 0) {
        g.save(); g.globalAlpha = Math.min(1, slipK);
        rr(g, 20, -112, 52, 40, 3); inkFill(g, C.paper, 1.4);
        text(g, 'расчёт', 46, -96, 6, C.ink);
        ln(g, 26, -86, 66, -86, 1.1);
        ln(g, 26, -78, 58, -78, 1.1);
        g.restore();
      }
      const crossK = T < 0 ? 0 : seg(T, 2.4, 2.9) * fade;
      if (crossK > 0) {
        g.save(); g.globalAlpha = Math.min(1, crossK);
        ln(g, 16, -114, 76, -70, 2.2, '#b91c1c');
        ln(g, 76, -114, 16, -70, 2.2, '#b91c1c');
        g.restore();
      }
      let sayK = 0;
      if (T >= 0) {
        sayK = E.back(seg(T, 3.2, 3.5)) * (1 - seg(T, 6.0, 6.3)) * fade;
        ksenia = mix(ksenia, P({ hF: [22, -96], head: [5, -113] }, ksenia),
          E.soft(seg(T, 0.9, 1.3)) * (1 - E.soft(seg(T, 2.6, 3.0))));
      }
      text(g, 'книжку отдали, деньги — нет', 0, -40, 7, C.muted);
      fig(g, ksenia, KX, 0, { sx: 1, ink: INK, far: INK_FAR });
      bubble(g, -10, -114, 'прошло десять дней', sayK, { tail: -26, size: 8 });
      nameBadge(g, KX, 'Ксения', T < 0 ? 0.9 : fade);
    },
  };

  SC['as17-vyplaty'] = {
    dur: 7.5,
    width: 380,
    label: 'Что положено при увольнении: остаток зарплаты и компенсация за отпуск.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const lit = T < 0 ? 3 : Math.max(0, Math.min(3, (T - 0.8) / 0.7));
      paySlip(g, -88, -116, T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade, lit);
      const doneK = T < 0 ? 0.9 : seg(T, 3.0, 3.4) * fade;
      tickBadge(g, -30, -112, doneK, 9);
      const tK = T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade;
      tag(g, 56, -108, 100, 'в день увольнения', tK, 7);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.6, 2.0)) * (1 - E.soft(seg(T, 4.2, 4.6))));
      }
      text(g, 'зарплата и отпуск — полностью', 0, -40, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, -30, -118, seg(T, 3.0, 3.6), 10, 5);
    },
  };

  SC['as17-oshibka'] = {
    dur: 7.5,
    width: 380,
    label: 'Ошибка Ксении: ждать молча вместо того, чтобы заявить право.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const KX = -116;
      let ksenia = breathe(kseniaPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      // часы (ожидание)
      const clK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      if (clK > 0) {
        g.save(); g.globalAlpha = Math.min(1, clK);
        g.beginPath(); g.arc(-40, -96, 20, 0, Math.PI * 2); inkFill(g, C.paper, 1.5);
        ln(g, -40, -96, -40, -82, 1.6);
        ln(g, -40, -96, -30, -96, 1.4);
        g.restore();
      }
      const crossK = T < 0 ? 0 : seg(T, 1.6, 2.1) * fade;
      if (crossK > 0) {
        g.save(); g.globalAlpha = Math.min(1, crossK);
        ln(g, -54, -110, -26, -82, 2.2, '#b91c1c');
        ln(g, -26, -110, -54, -82, 2.2, '#b91c1c');
        g.restore();
      }
      const tK = T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade;
      tag(g, 52, -104, 104, 'ждать — не выход', tK, 7);
      const t2K = T < 0 ? 0.9 : E.back(seg(T, 3.0, 3.4)) * fade;
      tag(g, 52, -78, 104, 'заявляй право', t2K, 7);
      if (T >= 0) {
        ksenia = mix(ksenia, P({ head: [5, -113] }, ksenia), E.soft(seg(T, 1.6, 2.0)) * (1 - E.soft(seg(T, 3.8, 4.2))));
      }
      text(g, 'права надо заявлять', 0, -40, 7, C.muted);
      fig(g, ksenia, KX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, KX, 'Ксения', T < 0 ? 0.9 : fade);
    },
  };

  SC['as17-zayavlenie'] = {
    dur: 7.5,
    width: 380,
    label: 'Заявление об увольнении в двух экземплярах с отметкой о приёме.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      // два листа
      const k1 = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      const k2 = T < 0 ? 0.9 : E.back(seg(T, 1.2, 1.6)) * fade;
      if (k1 > 0) {
        g.save(); g.globalAlpha = Math.min(1, k1);
        rr(g, -64, -112, 40, 50, 3); inkFill(g, C.paper, 1.5);
        for (let i = 0; i < 3; i++) ln(g, -58, -98 + i * 10, -30, -98 + i * 10, 1.1);
        g.restore();
      }
      if (k2 > 0) {
        g.save(); g.globalAlpha = Math.min(1, k2);
        rr(g, -18, -108, 40, 50, 3); inkFill(g, C.paper, 1.5);
        for (let i = 0; i < 3; i++) ln(g, -12, -94 + i * 10, 16, -94 + i * 10, 1.1);
        // отметка о приёме — круглая печать
        g.strokeStyle = AMBER; g.lineWidth = 1.5;
        g.beginPath(); g.arc(10, -70, 7, 0, Math.PI * 2); g.stroke();
        g.beginPath(); g.arc(10, -70, 4, 0, Math.PI * 2); g.stroke();
        g.restore();
      }
      const tK = T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade;
      tag(g, 52, -100, 100, 'отметка о приёме', tK, 7);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.8, 2.2)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      text(g, 'два экземпляра', 0, -40, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as17-st140'] = {
    dur: 7.5,
    width: 380,
    label: 'Статья сто сорок: все суммы выплачиваются в день увольнения.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      // карточка статьи
      const cK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      if (cK > 0) {
        g.save(); g.globalAlpha = Math.min(1, cK);
        rr(g, -80, -116, 80, 44, 4); inkFill(g, C.paper, 1.5);
        text(g, 'статья сто сорок', -40, -100, 7, C.ink);
        text(g, 'расчёт — в день увольнения', -40, -86, 6.5, C.soft);
        g.restore();
      }
      const doneK = T < 0 ? 0.9 : seg(T, 2.2, 2.6) * fade;
      tickBadge(g, 40, -106, doneK, 9);
      const tK = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      tag(g, 56, -80, 96, 'зарплата и отпуск разом', tK, 7);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.6, 2.0)) * (1 - E.soft(seg(T, 4.2, 4.6))));
      }
      text(g, 'не выплатили — нарушили закон', 0, -40, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 40, -112, seg(T, 2.2, 2.8), 10, 5);
    },
  };

  SC['as17-st236'] = {
    dur: 7.5,
    width: 380,
    label: 'Компенсация за задержку: проценты набегают за каждый день.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const cK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      if (cK > 0) {
        g.save(); g.globalAlpha = Math.min(1, cK);
        rr(g, -80, -116, 88, 44, 4); inkFill(g, C.paper, 1.5);
        text(g, 'компенсация за задержку', -36, -100, 7, C.ink);
        text(g, 'проценты за каждый день', -36, -86, 6.5, C.soft);
        g.restore();
      }
      // капающие монеты-капли
      const dropK = T < 0 ? 0.9 : E.back(seg(T, 1.6, 2.0)) * fade;
      if (dropK > 0) {
        g.save(); g.globalAlpha = Math.min(1, dropK);
        for (let i = 0; i < 3; i++) {
          g.beginPath(); g.arc(42, -106 + i * 10, 3, 0, Math.PI * 2);
          g.fillStyle = C.butter; g.fill();
          g.strokeStyle = C.ink; g.lineWidth = 1; g.stroke();
        }
        g.restore();
      }
      const doneK = T < 0 ? 0.9 : seg(T, 2.6, 3.0) * fade;
      tickBadge(g, 60, -80, doneK, 8);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.8, 2.2)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      text(g, 'дольше ждёшь — больше копится', 0, -40, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as17-raschet'] = {
    dur: 7.5,
    width: 380,
    label: 'Таблица расчёта по дням: долг, ставка, дни — ИИ подставит и посчитает.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      // таблица
      const tblK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      if (tblK > 0) {
        g.save(); g.globalAlpha = Math.min(1, tblK);
        rr(g, -84, -116, 76, 58, 3); inkFill(g, C.paper, 1.5);
        // шапка
        ln(g, -84, -100, -8, -100, 1.2);
        ln(g, -58, -116, -58, -58, 1);
        ln(g, -30, -116, -30, -58, 1);
        text(g, 'дни', -71, -92, 6, C.soft);
        text(g, 'проценты', -44, -92, 6, C.soft);
        for (let i = 0; i < 3; i++) {
          const yy = -84 + i * 10;
          ln(g, -84, yy, -8, yy, 1);
          const on = T < 0 ? 0.9 : Math.max(0, Math.min(1, (T - 1.2 - i * 0.5) / 0.4));
          if (on > 0.3) { rr(g, -38, yy - 6, 24, 10, 2); inkFill(g, C.butter, 1); }
        }
        g.restore();
      }
      const tK = T < 0 ? 0.9 : E.back(seg(T, 2.0, 2.4)) * fade;
      tag(g, 52, -106, 96, 'ИИ посчитает', tK, 7);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.8, 2.2)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      text(g, 'формулу сверь сам', 0, -40, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as17-st392'] = {
    dur: 7.5,
    width: 380,
    label: 'Сроки: три месяца — общий, один месяц — по увольнению, один год — по зарплате.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const rows = [
        ['общий спор', 'три месяца'],
        ['увольнение', 'один месяц'],
        ['невыплата зарплаты', 'один год'],
      ];
      for (let i = 0; i < 3; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.4 + i * 0.6, 0.75 + i * 0.6)) * fade;
        if (k <= 0) { continue; }
        const cy = -106 + i * 24;
        g.save(); g.globalAlpha = Math.min(1, k);
        rr(g, -20, cy - 9, 90, 18, 4); inkFill(g, C.paper, 1.3);
        text(g, rows[i][0], 24, cy + 3, 6.5, C.ink);
        g.restore();
        g.save(); g.globalAlpha = Math.min(1, k);
        rr(g, 44, cy - 9, 72, 18, 4); inkFill(g, i === 2 ? C.butter : C.butterSoft || '#fdf0e7', 1.3);
        text(g, rows[i][1], 80, cy + 3, 6.5, C.ink);
        g.restore();
      }
      if (T >= 0) {
        vera = mix(vera, P({ hF: [26, -108], head: [6, -115] }, vera),
          E.soft(seg(T, 1.6, 2.0)) * (1 - E.soft(seg(T, 4.6, 5.0))));
      }
      text(g, 'по зарплате — целый год', 0, -40, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as17-algoritm'] = {
    dur: 8,
    width: 380,
    label: 'Четыре шага: зафиксировать, требование, инспекция, суд.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -120;
      let vera = breathe(veraPose(), t);
      const steps = ['фиксация', 'требование', 'инспекция', 'суд'];
      const xs = [-84, -28, 28, 84];
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      for (let i = 0; i < 4; i++) {
        const k = T < 0 ? 0.9 : E.back(seg(T, 0.4 + i * 0.55, 0.75 + i * 0.55)) * fade;
        if (k <= 0) { continue; }
        g.save(); g.globalAlpha = Math.min(1, k);
        rr(g, xs[i] - 26, -86, 52, 24, 5); inkFill(g, C.paper, 1.4);
        text(g, steps[i], xs[i], -70, 6.5, C.ink);
        g.restore();
      }
      if (T >= 0) {
        const at = [0.4, 1.15, 1.9, 2.65];
        let lift = 0;
        for (let i = 0; i < 4; i++) {
          const p = (T - at[i]) / 0.6;
          if (p > 0 && p < 1) { lift = Math.max(lift, Math.sin(Math.PI * p)); }
        }
        vera = mix(vera, P({ hF: [24, -110], head: [6, -115] }, vera), lift * 0.85);
      }
      const doneK = T < 0 ? 0 : seg(T, 5.4, 5.8) * fade;
      tickBadge(g, 84, -100, doneK, 9);
      text(g, 'от дешёвого к сложному', 0, -38, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 84, -106, seg(T, 5.4, 6.0), 12, 5);
    },
  };

  SC['as17-prompt'] = {
    dur: 8,
    width: 380,
    label: 'Робот составляет требование о выплате с компенсацией по промпту.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -118, RX = 70;
      let vera = breathe(veraPose(), t);
      let bot = breathe(P({ hF: [8, -56], hB: [-4, -50], head: [2, -116] }), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const wK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      browserWin(g, -60, -112, 104, 84, 'ИИ-чат', wK);
      if (wK > 0) {
        g.save(); g.globalAlpha = Math.min(1, wK) * 0.9;
        rr(g, -52, -94, 88, 40, 4); inkFill(g, C.butterSoft || '#fdf0e7', 1.1);
        text(g, 'требование', -8, -84, 6, C.ink);
        text(g, 'о выплате', -8, -74, 6, C.ink);
        text(g, 'с компенсацией', -8, -64, 6, C.soft);
        g.restore();
      }
      let docK = 0, doneK = 0;
      if (T >= 0) {
        bot = mix(bot, P({ head: [-4, -112], chest: [-1, -90] }, bot),
          E.soft(seg(T, 1.6, 2.0)) * (1 - E.soft(seg(T, 3.2, 3.6))));
        docK = seg(T, 3.3, 3.9) * fade;
        doneK = seg(T, 4.5, 4.9) * fade;
      } else {
        docK = 0.9; doneK = 0.9;
      }
      // готовое требование
      if (docK > 0) {
        g.save(); g.globalAlpha = Math.min(1, docK);
        rr(g, 88, -112, 40, 52, 3); inkFill(g, C.paper, 1.5);
        text(g, 'требование', 108, -100, 6, C.ink);
        for (let i = 0; i < 3; i++) ln(g, 94, -90 + i * 10, 122, -90 + i * 10, 1.1);
        g.restore();
        tickBadge(g, 120, -118, doneK, 7);
      }
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      fig(g, bot, RX, 0, { sx: -1, ink: ORG, far: ORG_FAR, bot: { glow: doneK, blink: true, happy: doneK > 0.3 } });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 108, -118, seg(T, 4.5, 5.1), 10, 5);
    },
  };

  SC['as17-inspekciya'] = {
    dur: 7.5,
    width: 380,
    label: 'Следующая ступень — трудовая инспекция: жалоба через портал онлайн.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const wK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      browserWin(g, -40, -112, 88, 70, 'онлайнинспекция', wK);
      if (wK > 0) {
        g.save(); g.globalAlpha = Math.min(1, wK) * 0.9;
        for (let i = 0; i < 3; i++) ln(g, -34, -92 + i * 10, 38, -92 + i * 10, 1.1);
        rr(g, -28, -64, 56, 12, 3); inkFill(g, C.butter, 1);
        text(g, 'отправить', 0, -54, 6, C.ink);
        g.restore();
      }
      const tK = T < 0 ? 0.9 : E.back(seg(T, 1.8, 2.2)) * fade;
      tag(g, 56, -110, 96, 'ответ — тридцать дней', tK, 7);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.8, 2.2)) * (1 - E.soft(seg(T, 4.4, 4.8))));
      }
      text(g, 'жалоба онлайн — бесплатно', 0, -40, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
    },
  };

  SC['as17-gosposhlina'] = {
    dur: 7,
    width: 380,
    label: 'Работник освобождён от госпошлины: судиться о зарплате можно бесплатно.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      const shK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      shield(g, -40, -92, shK, T < 0 ? 0.9 : seg(T, 1.8, 2.2) * fade);
      const tK = T < 0 ? 0.9 : E.back(seg(T, 1.4, 1.8)) * fade;
      tag(g, 58, -108, 92, 'госпошлина — ноль', tK, 7);
      const t2K = T < 0 ? 0.9 : E.back(seg(T, 2.4, 2.8)) * fade;
      tag(g, 58, -82, 100, 'судись бесплатно', t2K, 7);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.6, 2.0)) * (1 - E.soft(seg(T, 4.0, 4.4))));
      }
      text(g, 'денежный барьер не остановит', 0, -40, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, -40, -122, seg(T, 1.8, 2.4), 10, 5);
    },
  };

  SC['as17-rezultat'] = {
    dur: 7.5,
    width: 380,
    label: 'Деньги переведены: Ксении хватило знания закона и одного грамотного документа.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const KX = -116;
      let ksenia = breathe(kseniaPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      // конверт с деньгами
      const envK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      if (envK > 0) {
        g.save(); g.globalAlpha = Math.min(1, envK);
        rr(g, -20, -112, 52, 36, 3); inkFill(g, C.paper, 1.5);
        g.beginPath(); g.moveTo(-20, -112); g.lineTo(6, -92); g.lineTo(32, -112); g.stroke();
        g.strokeStyle = C.ink; g.lineWidth = 1.1; g.stroke();
        g.restore();
      }
      const doneK = T < 0 ? 0.9 : seg(T, 1.8, 2.3) * fade;
      tickBadge(g, 8, -90, doneK, 9);
      let sayK = 0;
      if (T >= 0) {
        sayK = E.back(seg(T, 2.6, 2.9)) * (1 - seg(T, 5.2, 5.5)) * fade;
        ksenia = mix(ksenia, P({ head: [6, -113] }, ksenia), E.soft(seg(T, 1.8, 2.2)) * (1 - E.soft(seg(T, 4.0, 4.4))));
      }
      const tK = T < 0 ? 0.9 : E.back(seg(T, 2.2, 2.6)) * fade;
      tag(g, 60, -104, 96, 'деньги перевели', tK, 7);
      text(g, 'знание — это рычаг', 0, -40, 7, C.muted);
      fig(g, ksenia, KX, 0, { sx: 1, ink: INK, far: INK_FAR });
      bubble(g, -12, -114, 'даже без юриста и суда', sayK, { tail: -22, size: 8 });
      nameBadge(g, KX, 'Ксения', T < 0 ? 0.9 : fade);
      sparks(g, 60, -116, seg(T, 2.2, 2.8), 12, 5);
    },
  };

  SC['as17-praktika'] = {
    dur: 6.5,
    width: 380,
    label: 'Задание ученику: составить требование по промпту и посчитать компенсацию с ИИ.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      // лист требования
      const docK = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      if (docK > 0) {
        g.save(); g.globalAlpha = Math.min(1, docK);
        rr(g, -56, -112, 42, 52, 3); inkFill(g, C.paper, 1.4);
        for (let i = 0; i < 4; i++) ln(g, -50, -100 + i * 10, -20, -100 + i * 10, 1.1);
        g.restore();
      }
      // ручка
      const penK = T < 0 ? 0.9 : E.back(seg(T, 1.2, 1.6)) * fade;
      if (penK > 0) {
        g.save(); g.globalAlpha = Math.min(1, penK);
        ln(g, -10, -76, -2, -90, 2, C.ink);
        g.beginPath(); g.moveTo(-2, -90); g.lineTo(0, -95); g.lineTo(3, -91); g.closePath();
        g.fillStyle = C.ink; g.fill();
        g.restore();
      }
      const tK = T < 0 ? 0.9 : E.back(seg(T, 1.8, 2.2)) * fade;
      tag(g, 56, -106, 92, 'твоё требование', tK, 7.5);
      text(g, 'посчитай компенсацию с ИИ', 0, -42, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, 56, -118, seg(T, 1.8, 2.4), 10, 5);
    },
  };

  SC['as17-mostik'] = {
    dur: 7,
    width: 380,
    label: 'Переход к итогу: тест по всем урокам и финальный практический кейс.',
    draw(g, S) {
      const T = S.on ? S.u * this.dur : -1;
      const t = S.t;
      const AX = -116;
      let vera = breathe(veraPose(), t);
      const fade = T < 0 ? 1 : 1 - seg(T, this.dur - 0.45, this.dur);
      // два испытания
      const c1K = T < 0 ? 0.9 : E.back(seg(T, 0.3, 0.7)) * fade;
      const c2K = T < 0 ? 0.9 : E.back(seg(T, 1.3, 1.7)) * fade;
      if (c1K > 0) {
        g.save(); g.globalAlpha = Math.min(1, c1K);
        rr(g, -72, -108, 68, 24, 4); inkFill(g, C.paper, 1.4);
        text(g, 'итоговый тест', -38, -92, 7, C.ink);
        g.restore();
      }
      if (c2K > 0) {
        g.save(); g.globalAlpha = Math.min(1, c2K);
        rr(g, 12, -108, 68, 24, 4); inkFill(g, C.paper, 1.4);
        text(g, 'финальный кейс', 46, -92, 7, C.ink);
        g.restore();
      }
      const doneK = T < 0 ? 0.9 : seg(T, 2.4, 2.8) * fade;
      tickBadge(g, -4, -74, doneK, 9);
      if (T >= 0) {
        vera = mix(vera, P({ hF: [24, -96], head: [7, -113] }, vera),
          E.soft(seg(T, 1.8, 2.2)) * (1 - E.soft(seg(T, 4.2, 4.6))));
      }
      text(g, 'все промпты — в библиотеке', 0, -40, 7, C.muted);
      fig(g, vera, AX, 0, { sx: 1, ink: INK, far: INK_FAR });
      nameBadge(g, AX, 'Вера', T < 0 ? 0.9 : fade);
      sparks(g, -4, -80, seg(T, 2.4, 3.0), 12, 5);
    },
  };
})();
