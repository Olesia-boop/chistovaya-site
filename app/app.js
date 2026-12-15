(function () {
  const STORAGE_KEY = "chistovaya_shift_app_v2";
  const WEB_LEADS_KEY = "chistovaya_web_leads_v1";

  function createDefaultChecklist() {
    return [
      { id: "cl1", zone: "Комнаты и полы", text: "Убрана пыль с полов, углов и плинтусов стройпылесосом", done: false, addedBy: null },
      { id: "cl2", zone: "Комнаты и полы", text: "Удалены следы краски, шпаклёвки, клея и скотча", done: false, addedBy: null },
      { id: "cl3", zone: "Комнаты и полы", text: "Протёрты двери, наличники, ручки, розетки и выключатели", done: false, addedBy: null },
      { id: "cl4", zone: "Комнаты и полы", text: "Обеспылены радиаторы, трубы и светильники", done: false, addedBy: null },

      { id: "cl5", zone: "Окна и балконы", text: "Стёкла вымыты с двух сторон без разводов и царапин", done: false, addedBy: null },
      { id: "cl6", zone: "Окна и балконы", text: "Очищены рамы, уплотнители и оконная фурнитура", done: false, addedBy: null },
      { id: "cl7", zone: "Окна и балконы", text: "Снята защитная плёнка и следы скотча с профилей", done: false, addedBy: null },
      { id: "cl8", zone: "Окна и балконы", text: "Чистые откосы и подоконники", done: false, addedBy: null },

      { id: "cl9", zone: "Санузлы", text: "Плитка и швы очищены от строительной пыли и затирки", done: false, addedBy: null },
      { id: "cl10", zone: "Санузлы", text: "Ванна / душ, унитаз и смесители чистые без повреждений", done: false, addedBy: null },
      { id: "cl11", zone: "Санузлы", text: "Зеркала и стеклянные перегородки отполированы", done: false, addedBy: null },
      { id: "cl12", zone: "Санузлы", text: "Полотенцесушитель, вытяжка и полки без пыли", done: false, addedBy: null },

      { id: "cl13", zone: "Кухня и финал", text: "Обеспылены фасады, фартук, столешница и техника", done: false, addedBy: null },
      { id: "cl14", zone: "Кухня и финал", text: "Протёрты шкафы и ящики внутри (если без вещей)", done: false, addedBy: null },
      { id: "cl15", zone: "Кухня и финал", text: "Собран и вынесен мелкий строительный мусор", done: false, addedBy: null },
      { id: "cl16", zone: "Кухня и финал", text: "Инвентарь и химия собраны, свет и вода перекрыты", done: false, addedBy: null }
    ];
  }

  const SEED_DATA = {
    leads: [
      {
        id: "l1",
        createdAt: "Сегодня, 14:20",
        source: "Калькулятор на сайте",
        name: "Руслан",
        phone: "+7 (917) 882-14-30",
        type: "Квартира",
        area: 68,
        estimate: "14 900 ₽ — 16 700 ₽",
        suggestedPrice: 15500,
        comment: "ЖК Весна, 4 створки окон, снятие плёнки. Хотим заехать в субботу.",
        status: "new" // new | visit | converted | rejected
      },
      {
        id: "l2",
        createdAt: "Сегодня, 11:05",
        source: "Форма контактов",
        name: "Елена (дизайнер)",
        phone: "+7 (960) 315-90-12",
        type: "Коттедж",
        area: 145,
        estimate: "По оценке",
        suggestedPrice: 28000,
        comment: "Коттедж в Салмачах, сдача заказчику 20 декабря. Много панорамных окон.",
        status: "visit"
      }
    ],
    cleaners: [
      { id: "c1", name: "Алина Сафина", phone: "+7 (917) 234-11-22", source: "Авито", level: "Бригадир", shiftsDone: 18, rating: 5.0, earnedMonth: 49500 },
      { id: "c2", name: "Марат Валиев", phone: "+7 (960) 551-84-09", source: "Профи.ру", level: "Проверенный", shiftsDone: 11, rating: 4.9, earnedMonth: 36000 },
      { id: "c3", name: "Гульназ Каримова", phone: "+7 (927) 402-77-15", source: "Рекомендация", level: "Проверенный", shiftsDone: 9, rating: 4.9, earnedMonth: 27000 },
      { id: "c4", name: "Диана Морозова", phone: "+7 (987) 619-33-40", source: "Авито", level: "Новичок", shiftsDone: 2, rating: 4.8, earnedMonth: 9000 }
    ],
    orders: [
      {
        id: "o1",
        district: "ЖК Арт Сити · Советский р-н",
        address: "ул. Николая Ершова, 62Д, под. 2, кв. 142",
        datetime: "Завтра, 09:00",
        type: "Квартира",
        area: 74,
        slots: 3,
        clientPrice: 21500,
        payPerCleaner: 4500,
        expenses: 1500,
        defects: ["Прикипевшая плёнка", "Чёрная матовая сантехника"],
        notes: "5 створок окон + снятие плёнки. Чёрная матовая сантехника — строго без кислоты!",
        status: "open", // open | done
        responses: [
          { cleanerId: "c1", status: "approved", confirmedExit: true },
          { cleanerId: "c2", status: "approved", confirmedExit: false },
          { cleanerId: "c4", status: "pending", confirmedExit: false }
        ],
        checklist: createDefaultChecklist().map((item, idx) =>
          idx < 4 ? { ...item, done: true } : item
        )
      },
      {
        id: "o2",
        district: "ЖК Savin House · Ново-Савиновский",
        address: "ул. Алексея Козина, 2, кв. 88",
        datetime: "18 дек, 10:00",
        type: "Квартира",
        area: 52,
        slots: 2,
        clientPrice: 13800,
        payPerCleaner: 4000,
        expenses: 900,
        defects: ["Царапины на стёклах"],
        notes: "Стандартная пыль после ремонта, керамогранит + ламинат, 3 окна.",
        status: "open",
        responses: [{ cleanerId: "c3", status: "pending", confirmedExit: false }],
        checklist: createDefaultChecklist()
      }
    ]
  };

  let db = loadData();
  syncWebsiteLeads();

  let currentRole = "manager"; // 'manager' | 'cleaner'
  let currentTab = "leads";
  let activeCleanerId = db.cleaners[0]?.id;
  let activeChecklistOrderId = null;

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return JSON.parse(JSON.stringify(SEED_DATA));
  }

  function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  }

  // Pull real leads submitted from index.html / v2.html / v3.html in the same browser
  function syncWebsiteLeads() {
    try {
      const raw = localStorage.getItem(WEB_LEADS_KEY);
      if (!raw) return;
      const incoming = JSON.parse(raw);
      if (!Array.isArray(incoming) || incoming.length === 0) return;
      let added = 0;
      incoming.forEach((item) => {
        if (!db.leads.some((l) => l.id === item.id)) {
          db.leads.unshift(item);
          added++;
        }
      });
      if (added > 0) saveData();
    } catch (e) {}
  }

  function formatMoney(n) {
    return new Intl.NumberFormat("ru-RU").format(Math.round(n)) + " ₽";
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 3200);
  }

  function getCleaner(id) {
    return db.cleaners.find((c) => c.id === id);
  }

  function approvedCount(order) {
    return order.responses.filter((r) => r.status === "approved").length;
  }

  function calcOrderEconomy(order) {
    const fot = order.payPerCleaner * order.slots;
    const exp = order.expenses || 0;
    const profit = (order.clientPrice || 0) - fot - exp;
    const margin = order.clientPrice > 0 ? Math.round((profit / order.clientPrice) * 100) : 0;
    return { fot, exp, profit, margin };
  }

  function checklistProgress(order) {
    const list = order.checklist || [];
    const total = list.length;
    const done = list.filter((i) => i.done).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { done, total, pct };
  }

  function renderCleanerPicker() {
    const picker = document.getElementById("cleaner-picker");
    const sel = document.getElementById("active-cleaner-select");
    if (!picker || !sel) return;

    if (currentRole === "cleaner") {
      picker.style.display = "flex";
      sel.innerHTML = db.cleaners
        .map(
          (c) =>
            `<option value="${c.id}" ${c.id === activeCleanerId ? "selected" : ""}>${c.name} (${c.level})</option>`
        )
        .join("");
    } else {
      picker.style.display = "none";
    }
  }

  function renderBottomNav() {
    const nav = document.getElementById("bottom-nav");
    if (!nav) return;

    const newLeadsCount = db.leads.filter((l) => l.status === "new").length;

    const items =
      currentRole === "manager"
        ? [
            { id: "leads", label: "Заявки", icon: "📥", badge: newLeadsCount },
            { id: "orders", label: "Заказы", icon: "📋", badge: 0 },
            { id: "cleaners", label: "Клинеры", icon: "👥", badge: 0 },
            { id: "stats", label: "Сводка", icon: "📊", badge: 0 }
          ]
        : [
            { id: "feed", label: "Доступные", icon: "✨", badge: 0 },
            { id: "myshifts", label: "Мои смены", icon: "🗓", badge: 0 },
            { id: "income", label: "Доход", icon: "💰", badge: 0 }
          ];

    nav.classList.toggle("bottom-nav--3", items.length === 3);

    if (!items.some((i) => i.id === currentTab)) {
      currentTab = items[0].id;
    }

    nav.innerHTML = items
      .map(
        (item) => `
      <button type="button" class="nav-item ${currentTab === item.id ? "is-active" : ""}" data-nav-tab="${item.id}">
        ${item.badge > 0 ? `<span class="nav-badge">${item.badge}</span>` : ""}
        <span style="font-size: 1.05rem;">${item.icon}</span>
        <span>${item.label}</span>
      </button>
    `
      )
      .join("");

    nav.querySelectorAll("[data-nav-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentTab = btn.dataset.navTab;
        render();
      });
    });
  }

  // --- MANAGER: LEADS ---
  function renderManagerLeads() {
    const statusLabels = {
      new: { text: "Новая заявка", cls: "pill--open" },
      visit: { text: "Назначен выезд", cls: "pill--warn" },
      converted: { text: "Переведена в заказ", cls: "pill--full" },
      rejected: { text: "Отказ", cls: "" }
    };

    const html =
      db.leads.length === 0
        ? `<div class="empty-state">Заявок пока нет. Оставьте тестовую заявку на сайте «Чистовой», и она появится здесь!</div>`
        : db.leads
            .map((lead) => {
              const st = statusLabels[lead.status] || statusLabels.new;
              const telClean = lead.phone.replace(/\D/g, "");
              return `
                <article class="card">
                  <div class="card__top">
                    <div>
                      <h3 class="card__title">${lead.name || "Клиент с сайта"}</h3>
                      <div class="card__sub">${lead.createdAt} · ${lead.source}</div>
                    </div>
                    <span class="pill ${st.cls}">${st.text}</span>
                  </div>

                  <div class="meta-row">
                    <a href="tel:+${telClean}" class="meta-chip" style="font-weight:700;color:var(--sapphire-deep);">📞 ${lead.phone}</a>
                    ${lead.type ? `<span class="meta-chip">${lead.type}${lead.area ? ` · ${lead.area} м²` : ""}</span>` : ""}
                    ${lead.estimate ? `<span class="meta-chip tabular">${lead.estimate}</span>` : ""}
                  </div>

                  ${lead.comment ? `<div class="address-box">${lead.comment}</div>` : ""}

                  ${
                    lead.status !== "converted"
                      ? `
                    <div class="actions-row">
                      ${
                        lead.status === "new"
                          ? `<button type="button" class="btn btn--ghost btn--sm" data-lead-visit="${lead.id}">Назначить выезд</button>`
                          : ""
                      }
                      <button type="button" class="btn btn--primary btn--sm" data-lead-convert="${lead.id}">Перенести в заказ →</button>
                      ${
                        lead.status !== "rejected"
                          ? `<button type="button" class="btn btn--danger btn--sm" style="flex:0;" data-lead-reject="${lead.id}" title="Отказ">×</button>`
                          : ""
                      }
                    </div>
                  `
                      : ""
                  }
                </article>
              `;
            })
            .join("");

    return `
      <div class="section-header">
        <h1>Заявки с сайта (${db.leads.length})</h1>
      </div>
      <p style="margin: 0 0 14px; font-size: 0.83rem; color: var(--ink-muted);">
        Любая заявка, отправленная с сайта «Чистовой» в этом браузере, автоматически попадает сюда.
      </p>
      ${html}
    `;
  }

  // --- MANAGER: ORDERS ---
  function renderManagerOrders() {
    const cardsHtml = db.orders
      .map((order) => {
        const appCnt = approvedCount(order);
        const isFull = appCnt >= order.slots;
        const isDone = order.status === "done";
        const econ = calcOrderEconomy(order);
        const prog = checklistProgress(order);

        const responsesHtml =
          order.responses.length === 0
            ? `<div style="font-size: 0.82rem; color: var(--ink-muted);">Пока нет откликов. Переключитесь в режим «Клинер», чтобы протестировать отклик.</div>`
            : order.responses
                .map((resp) => {
                  const cl = getCleaner(resp.cleanerId);
                  if (!cl) return "";
                  let actions = "";
                  if (resp.status === "pending" && !isDone) {
                    actions = `
                      <button type="button" class="btn btn--ok btn--sm" data-approve="${order.id}:${cl.id}">Утвердить</button>
                      <button type="button" class="btn btn--danger btn--sm" data-reject="${order.id}:${cl.id}">×</button>
                    `;
                  } else if (resp.status === "approved") {
                    actions = `
                      <span class="pill pill--full">${resp.confirmedExit ? "✓ Выход подтверждён" : "Утверждён"}</span>
                      ${!isDone ? `<button type="button" class="btn btn--ghost btn--sm" data-reject="${order.id}:${cl.id}">×</button>` : ""}
                    `;
                  } else {
                    actions = `<span class="pill" style="background:#f1f5f9;color:#64748b;">Отклонён</span>`;
                  }
                  return `
                    <div class="applicant-row">
                      <div class="applicant-info">
                        <strong>${cl.name}</strong>
                        <small>${cl.level} · ★ ${cl.rating} · ${cl.source}</small>
                      </div>
                      <div class="applicant-actions">${actions}</div>
                    </div>
                  `;
                })
                .join("");

        return `
          <article class="card">
            <div class="card__top">
              <div>
                <h3 class="card__title">${order.district}</h3>
                <div class="card__sub">${order.datetime} · ${order.type} ${order.area} м²</div>
              </div>
              <div class="pay-badge tabular">${formatMoney(order.clientPrice)}</div>
            </div>

            <div class="meta-row">
              <span class="pill ${isDone ? "pill--full" : isFull ? "pill--full" : "pill--open"}">
                ${isDone ? "✓ Объект сдан" : isFull ? `Бригада собрана (${appCnt}/${order.slots})` : `Набор: ${appCnt}/${order.slots}`}
              </span>
              <span class="meta-chip tabular">Клинеру: ${formatMoney(order.payPerCleaner)}</span>
            </div>

            <!-- Manager-only Economy -->
            <div class="econ-box">
              <div><small>ФОТ (${order.slots} чел.)</small><strong class="tabular">${formatMoney(econ.fot)}</strong></div>
              <div><small>Расходы</small><strong class="tabular">${formatMoney(econ.exp)}</strong></div>
              <div><small>Прибыль (${econ.margin}%)</small><strong class="tabular profit-ok">${formatMoney(econ.profit)}</strong></div>
            </div>

            <div class="address-box">
              <strong>Точный адрес:</strong> ${order.address}
              ${order.defects?.length ? `<br/><strong>Акт ДО:</strong> ${order.defects.join(", ")}` : ""}
            </div>

            ${order.notes ? `<div class="note-box">${order.notes}</div>` : ""}

            <div class="actions-row">
              <button type="button" class="btn btn--ice btn--sm" data-open-checklist="${order.id}">
                ✓ Чек-лист (${prog.done}/${prog.total})
              </button>
              ${
                !isDone
                  ? `<button type="button" class="btn btn--ok btn--sm" data-complete-order="${order.id}">Сдать объект</button>`
                  : ""
              }
            </div>

            <div class="applicants">
              <div class="applicants__title">Отклики клинеров (${order.responses.length})</div>
              ${responsesHtml}
            </div>
          </article>
        `;
      })
      .join("");

    return `
      <div class="section-header">
        <h1>Заказы (${db.orders.length})</h1>
        <button type="button" class="btn btn--primary btn--sm" id="open-order-modal">+ Новый заказ</button>
      </div>
      ${cardsHtml}
    `;
  }

  // --- MANAGER: CLEANERS ---
  function renderManagerCleaners() {
    const listHtml = db.cleaners
      .map(
        (c) => `
      <article class="card">
        <div class="card__top">
          <div>
            <h3 class="card__title">${c.name}</h3>
            <div class="card__sub">${c.phone} · Источник: ${c.source}</div>
          </div>
          <span class="pill pill--level">${c.level}</span>
        </div>
        <div class="meta-row">
          <span class="meta-chip">★ ${c.rating}</span>
          <span class="meta-chip">Смен: ${c.shiftsDone}</span>
          <span class="meta-chip tabular">За месяц: ${formatMoney(c.earnedMonth)}</span>
        </div>
      </article>
    `
      )
      .join("");

    return `
      <div class="section-header">
        <h1>База клинеров (${db.cleaners.length})</h1>
        <button type="button" class="btn btn--primary btn--sm" id="open-cleaner-modal">+ Добавить</button>
      </div>
      <p style="margin: 0 0 14px; font-size: 0.85rem; color: var(--ink-muted);">
        Закрытый список проверенных исполнителей с Авито, Профи.ру и рекомендаций.
      </p>
      ${listHtml}
    `;
  }

  // --- MANAGER: STATS ---
  function renderManagerStats() {
    const totalRevenue = db.orders.reduce((s, o) => s + (o.clientPrice || 0), 0);
    const totalFOT = db.orders.reduce((s, o) => s + o.payPerCleaner * o.slots, 0);
    const totalExp = db.orders.reduce((s, o) => s + (o.expenses || 0), 0);
    const totalProfit = totalRevenue - totalFOT - totalExp;
    const avgMargin = totalRevenue > 0 ? Math.round((totalProfit / totalRevenue) * 100) : 0;
    const doneCount = db.orders.filter((o) => o.status === "done").length;

    return `
      <div class="section-header"><h1>Финансы и сводка</h1></div>
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-card__val tabular">${formatMoney(totalRevenue)}</div>
          <div class="kpi-card__lbl">Выручка</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card__val tabular" style="color:#15803d;">${formatMoney(totalProfit)}</div>
          <div class="kpi-card__lbl">Прибыль (${avgMargin}%)</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card__val tabular">${doneCount} / ${db.orders.length}</div>
          <div class="kpi-card__lbl">Сдано объектов</div>
        </div>
      </div>
      <div class="card">
        <h3 class="card__title">Структура расходов по заказам</h3>
        <div class="meta-row" style="margin-top: 12px;">
          <span class="meta-chip tabular">ФОТ бригадам: <strong>${formatMoney(totalFOT)}</strong></span>
          <span class="meta-chip tabular">Химия и логистика: <strong>${formatMoney(totalExp)}</strong></span>
          <span class="meta-chip tabular">Новых заявок: <strong>${db.leads.filter((l) => l.status === "new").length}</strong></span>
        </div>
      </div>
    `;
  }

  // --- CLEANER: FEED ---
  function renderCleanerFeed() {
    const cleaner = getCleaner(activeCleanerId);
    const available = db.orders.filter((o) => {
      if (o.status === "done") return false;
      const resp = o.responses.find((r) => r.cleanerId === cleaner.id);
      const isFull = approvedCount(o) >= o.slots;
      return !isFull || Boolean(resp);
    });

    const cardsHtml =
      available.length === 0
        ? `<div class="empty-state">Свободных смен в Казани сейчас нет.</div>`
        : available
            .map((order) => {
              const appCnt = approvedCount(order);
              const left = Math.max(0, order.slots - appCnt);
              const resp = order.responses.find((r) => r.cleanerId === cleaner.id);

              let actionBtn = `<button type="button" class="btn btn--primary btn--full" data-apply="${order.id}">Откликнуться на смену</button>`;
              if (resp?.status === "pending") {
                actionBtn = `<button type="button" class="btn btn--ghost btn--full" data-cancel-apply="${order.id}">Отклик отправлен · Отозвать</button>`;
              } else if (resp?.status === "approved") {
                actionBtn = `<div class="pill pill--full" style="width:100%;justify-content:center;padding:10px;">✓ Вы утверждены на этот объект</div>`;
              } else if (resp?.status === "rejected") {
                actionBtn = `<div class="pill" style="width:100%;justify-content:center;padding:10px;background:#f1f5f9;color:#64748b;">Руководитель выбрал другой состав</div>`;
              }

              return `
                <article class="card">
                  <div class="card__top">
                    <div>
                      <h3 class="card__title">${order.district}</h3>
                      <div class="card__sub">${order.datetime}</div>
                    </div>
                    <div class="pay-badge tabular">${formatMoney(order.payPerCleaner)}</div>
                  </div>

                  <div class="meta-row">
                    <span class="meta-chip">${order.type} · ${order.area} м²</span>
                    <span class="pill ${left > 0 ? "pill--open" : "pill--full"}">
                      ${left > 0 ? `Свободно мест: ${left} из ${order.slots}` : "Набор закрыт"}
                    </span>
                  </div>

                  <div class="address-box ${resp?.status === "approved" ? "" : "address-box--locked"}">
                    ${
                      resp?.status === "approved"
                        ? `<strong>Точный адрес:</strong> ${order.address}`
                        : "🔒 Точный адрес откроется сразу после утверждения руководителем"
                    }
                  </div>

                  ${order.notes ? `<div class="note-box">${order.notes}</div>` : ""}

                  <div style="margin-top: 12px;">${actionBtn}</div>
                </article>
              `;
            })
            .join("");

    return `<div class="section-header"><h1>Свободные смены</h1></div>${cardsHtml}`;
  }

  // --- CLEANER: MY SHIFTS ---
  function renderCleanerMyShifts() {
    const cleaner = getCleaner(activeCleanerId);
    const mine = db.orders.filter((o) => o.responses.some((r) => r.cleanerId === cleaner.id));

    if (mine.length === 0) {
      return `
        <div class="section-header"><h1>Мои смены</h1></div>
        <div class="empty-state">Вы пока не откликались на заказы. Перейдите во вкладку «Доступные».</div>
      `;
    }

    const html = mine
      .map((order) => {
        const resp = order.responses.find((r) => r.cleanerId === cleaner.id);
        const prog = checklistProgress(order);
        const isDone = order.status === "done";
        const statusBadge = isDone
          ? `<span class="pill pill--full">✓ Смена завершена</span>`
          : resp.status === "approved"
          ? `<span class="pill pill--full">Утверждено</span>`
          : resp.status === "pending"
          ? `<span class="pill pill--warn">На рассмотрении</span>`
          : `<span class="pill" style="background:#f1f5f9;color:#64748b;">Отклонено</span>`;

        return `
          <article class="card">
            <div class="card__top">
              <div>
                <h3 class="card__title">${order.district}</h3>
                <div class="card__sub">${order.datetime} · ${order.type} ${order.area} м²</div>
              </div>
              <div class="pay-badge tabular">${formatMoney(order.payPerCleaner)}</div>
            </div>

            <div class="meta-row">${statusBadge}</div>

            ${
              resp.status === "approved"
                ? `
              <div class="address-box">
                <strong>Точный адрес:</strong> ${order.address}
                ${order.defects?.length ? `<br/><strong>Акт ДО:</strong> ${order.defects.join(", ")}` : ""}
              </div>
              ${order.notes ? `<div class="note-box">${order.notes}</div>` : ""}
              <div class="actions-row">
                <button type="button" class="btn btn--ice btn--sm" data-open-checklist="${order.id}">
                  ✓ Чек-лист (${prog.done}/${prog.total})
                </button>
                ${
                  !isDone && !resp.confirmedExit
                    ? `<button type="button" class="btn btn--ok btn--sm" data-confirm-exit="${order.id}">Подтвердить выход</button>`
                    : ""
                }
              </div>
            `
                : `<div class="address-box address-box--locked">Ожидайте подтверждения от руководителя</div>`
            }
          </article>
        `;
      })
      .join("");

    return `<div class="section-header"><h1>Мои смены (${mine.length})</h1></div>${html}`;
  }

  // --- CLEANER: INCOME ---
  function renderCleanerIncome() {
    const c = getCleaner(activeCleanerId);
    return `
      <div class="section-header"><h1>Мой профиль и доход</h1></div>
      <div class="card">
        <div class="card__top">
          <div>
            <h3 class="card__title">${c.name}</h3>
            <div class="card__sub">${c.phone}</div>
          </div>
          <span class="pill pill--level">${c.level}</span>
        </div>
        <div class="kpi-grid" style="margin-top: 14px; margin-bottom: 0;">
          <div class="kpi-card">
            <div class="kpi-card__val tabular">${formatMoney(c.earnedMonth)}</div>
            <div class="kpi-card__lbl">За месяц</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-card__val tabular">${c.shiftsDone}</div>
            <div class="kpi-card__lbl">Смен всего</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-card__val tabular">★ ${c.rating}</div>
            <div class="kpi-card__lbl">Рейтинг</div>
          </div>
        </div>
      </div>
    `;
  }

  // --- CHECKLIST MODAL (SHARED MANAGER + APPROVED CLEANER) ---
  function renderChecklistModal(orderId) {
    activeChecklistOrderId = orderId;
    const order = db.orders.find((o) => o.id === orderId);
    const body = document.getElementById("checklist-sheet-body");
    const modal = document.getElementById("checklist-modal");
    if (!order || !body || !modal) return;

    const prog = checklistProgress(order);
    const zones = ["Комнаты и полы", "Окна и балконы", "Санузлы", "Кухня и финал", "Доп. замечания на объекте"];

    const zonesHtml = zones
      .map((zone) => {
        const items = (order.checklist || []).filter((i) => i.zone === zone);
        if (items.length === 0) return "";
        return `
          <div class="cl-zone">
            <div class="cl-zone__title">${zone}</div>
            ${items
              .map(
                (item) => `
              <label class="cl-item ${item.done ? "is-done" : ""}">
                <input type="checkbox" data-toggle-cl="${item.id}" ${item.done ? "checked" : ""} />
                <div>
                  <div class="cl-item__text">${item.text}</div>
                  ${item.addedBy ? `<span class="cl-item__author">+ ${item.addedBy}</span>` : ""}
                </div>
              </label>
            `
              )
              .join("")}
          </div>
        `;
      })
      .join("");

    body.innerHTML = `
      <div class="sheet__head">
        <h2>Чек-лист приёмки</h2>
        <button type="button" class="sheet__close" id="close-checklist-btn">×</button>
      </div>
      <div style="font-size: 0.84rem; color: var(--ink-muted); margin-bottom: 12px;">
        <strong>${order.district}</strong> · ${order.address}
      </div>

      ${
        order.defects?.length
          ? `<div class="note-box" style="margin-bottom: 14px;"><strong>Акт ДО (дефекты строителей):</strong> ${order.defects.join(", ")}</div>`
          : ""
      }

      <div class="progress-wrap">
        <div class="progress-head">
          <span>Готовность объекта</span>
          <span class="tabular">${prog.done} из ${prog.total} (${prog.pct}%)</span>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width:${prog.pct}%"></div></div>
      </div>

      ${zonesHtml}

      <form class="add-cl-box form-grid" id="add-checklist-item-form">
        <div style="font-size: 0.82rem; font-weight: 700; color: var(--sapphire-deep);">
          + Добавить пункт (если что-то заметили на объекте)
        </div>
        <select name="zone" class="input">
          <option value="Доп. замечания на объекте">Доп. замечания на объекте</option>
          <option value="Комнаты и полы">Комнаты и полы</option>
          <option value="Окна и балконы">Окна и балконы</option>
          <option value="Санузлы">Санузлы</option>
          <option value="Кухня и финал">Кухня и финал</option>
        </select>
        <input type="text" name="text" class="input" placeholder="Например: оттереть силикон на лоджии" required />
        <button type="submit" class="btn btn--primary btn--sm btn--full">Добавить в чек-лист</button>
      </form>

      ${
        currentRole === "manager" && order.status !== "done"
          ? `<button type="button" class="btn btn--ok btn--full" style="margin-top: 14px;" id="checklist-complete-btn">✓ Объект принят — сдать клиенту</button>`
          : ""
      }
    `;

    modal.classList.add("is-open");

    document.getElementById("close-checklist-btn")?.addEventListener("click", () => {
      modal.classList.remove("is-open");
    });

    body.querySelectorAll("[data-toggle-cl]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const item = order.checklist.find((i) => i.id === cb.dataset.toggleCl);
        if (item) item.done = cb.checked;
        saveData();
        renderChecklistModal(orderId);
        render();
      });
    });

    document.getElementById("add-checklist-item-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const text = fd.get("text").toString().trim();
      const zone = fd.get("zone").toString();
      if (!text) return;
      const author =
        currentRole === "manager"
          ? "Добавил руководитель"
          : `Добавил клинер: ${getCleaner(activeCleanerId)?.name || "Исполнитель"}`;

      order.checklist.push({
        id: "cl" + Date.now(),
        zone,
        text,
        done: false,
        addedBy: author
      });
      saveData();
      showToast("Пункт добавлен в чек-лист объекта");
      renderChecklistModal(orderId);
      render();
    });

    document.getElementById("checklist-complete-btn")?.addEventListener("click", () => {
      completeOrder(orderId);
      modal.classList.remove("is-open");
    });
  }

  function completeOrder(orderId) {
    const order = db.orders.find((o) => o.id === orderId);
    if (!order || order.status === "done") return;
    order.status = "done";
    order.responses
      .filter((r) => r.status === "approved")
      .forEach((r) => {
        const cl = getCleaner(r.cleanerId);
        if (cl) {
          cl.shiftsDone += 1;
          cl.earnedMonth += order.payPerCleaner;
        }
      });
    saveData();
    showToast("Объект сдан! Прибыль зафиксирована, клинерам начислена оплата");
    render();
  }

  function updateFormMarginPreview() {
    const form = document.getElementById("new-order-form");
    const box = document.getElementById("form-margin-preview");
    if (!form || !box) return;
    const clientPrice = Number(form.elements.clientPrice.value) || 0;
    const pay = Number(form.elements.payPerCleaner.value) || 0;
    const slots = Number(form.elements.slots.value) || 1;
    const exp = Number(form.elements.expenses.value) || 0;
    const fot = pay * slots;
    const profit = clientPrice - fot - exp;
    const margin = clientPrice > 0 ? Math.round((profit / clientPrice) * 100) : 0;

    box.innerHTML = `
      <div><small>ФОТ бригады</small><strong class="tabular">${formatMoney(fot)}</strong></div>
      <div><small>Чистая прибыль</small><strong class="tabular ${profit >= 0 ? "profit-ok" : ""}">${formatMoney(profit)}</strong></div>
      <div><small>Маржа</small><strong class="tabular ${margin >= 25 ? "profit-ok" : ""}">${margin}%</strong></div>
    `;
  }

  function openOrderModalFromLead(lead) {
    const modal = document.getElementById("order-modal");
    const form = document.getElementById("new-order-form");
    const title = document.getElementById("order-modal-title");
    if (!modal || !form) return;

    form.reset();
    document.querySelectorAll("#defect-tags .tag-toggle").forEach((t) => t.classList.remove("is-selected"));

    if (lead) {
      title.textContent = `Заказ из заявки (${lead.name || "Клиент"})`;
      form.elements.leadId.value = lead.id;
      form.elements.type.value = ["Квартира", "Коттедж", "Коммерция"].includes(lead.type) ? lead.type : "Квартира";
      form.elements.area.value = lead.area || 65;
      form.elements.clientPrice.value = lead.suggestedPrice || 14500;
      form.elements.notes.value = lead.comment || "";
    } else {
      title.textContent = "Новый заказ для бригады";
      form.elements.leadId.value = "";
    }

    updateFormMarginPreview();
    modal.classList.add("is-open");
  }

  function bindDynamicEvents() {
    document.getElementById("open-order-modal")?.addEventListener("click", () => openOrderModalFromLead(null));
    document.getElementById("open-cleaner-modal")?.addEventListener("click", () => {
      document.getElementById("cleaner-modal").classList.add("is-open");
    });

    // Lead actions
    document.querySelectorAll("[data-lead-visit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lead = db.leads.find((l) => l.id === btn.dataset.leadVisit);
        if (lead) lead.status = "visit";
        saveData();
        showToast("Статус обновлён: Назначен выезд на оценку");
        render();
      });
    });

    document.querySelectorAll("[data-lead-reject]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lead = db.leads.find((l) => l.id === btn.dataset.leadReject);
        if (lead) lead.status = "rejected";
        saveData();
        showToast("Заявка отмечена как отказ");
        render();
      });
    });

    document.querySelectorAll("[data-lead-convert]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lead = db.leads.find((l) => l.id === btn.dataset.leadConvert);
        if (lead) openOrderModalFromLead(lead);
      });
    });

    // Checklist & Complete order
    document.querySelectorAll("[data-open-checklist]").forEach((btn) => {
      btn.addEventListener("click", () => renderChecklistModal(btn.dataset.openChecklist));
    });

    document.querySelectorAll("[data-complete-order]").forEach((btn) => {
      btn.addEventListener("click", () => completeOrder(btn.dataset.completeOrder));
    });

    // Approve / Reject cleaner
    document.querySelectorAll("[data-approve]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [orderId, cleanerId] = btn.dataset.approve.split(":");
        const order = db.orders.find((o) => o.id === orderId);
        if (!order) return;
        if (approvedCount(order) >= order.slots) {
          showToast("Все места на этот заказ уже заняты");
          return;
        }
        const resp = order.responses.find((r) => r.cleanerId === cleanerId);
        if (resp) resp.status = "approved";
        saveData();
        showToast("Клинер утверждён — ему открылись адрес и чек-лист");
        render();
      });
    });

    document.querySelectorAll("[data-reject]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [orderId, cleanerId] = btn.dataset.reject.split(":");
        const order = db.orders.find((o) => o.id === orderId);
        const resp = order?.responses.find((r) => r.cleanerId === cleanerId);
        if (resp) {
          resp.status = "rejected";
          resp.confirmedExit = false;
        }
        saveData();
        showToast("Отклик отклонён");
        render();
      });
    });

    // Cleaner actions
    document.querySelectorAll("[data-apply]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const order = db.orders.find((o) => o.id === btn.dataset.apply);
        if (!order) return;
        if (!order.responses.some((r) => r.cleanerId === activeCleanerId)) {
          order.responses.push({ cleanerId: activeCleanerId, status: "pending", confirmedExit: false });
          saveData();
          showToast("Отклик отправлен руководителю!");
          render();
        }
      });
    });

    document.querySelectorAll("[data-cancel-apply]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const order = db.orders.find((o) => o.id === btn.dataset.cancelApply);
        if (!order) return;
        order.responses = order.responses.filter((r) => r.cleanerId !== activeCleanerId);
        saveData();
        showToast("Отклик отозван");
        render();
      });
    });

    document.querySelectorAll("[data-confirm-exit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const order = db.orders.find((o) => o.id === btn.dataset.confirmExit);
        const resp = order?.responses.find((r) => r.cleanerId === activeCleanerId);
        if (resp) {
          resp.confirmedExit = true;
          saveData();
          showToast("Выход подтверждён — ждём вас на объекте!");
          render();
        }
      });
    });
  }

  function render() {
    renderCleanerPicker();
    renderBottomNav();

    const root = document.getElementById("app-content");
    if (!root) return;

    if (currentRole === "manager") {
      if (currentTab === "leads") root.innerHTML = renderManagerLeads();
      else if (currentTab === "orders") root.innerHTML = renderManagerOrders();
      else if (currentTab === "cleaners") root.innerHTML = renderManagerCleaners();
      else root.innerHTML = renderManagerStats();
    } else {
      if (currentTab === "feed") root.innerHTML = renderCleanerFeed();
      else if (currentTab === "myshifts") root.innerHTML = renderCleanerMyShifts();
      else root.innerHTML = renderCleanerIncome();
    }

    bindDynamicEvents();
  }

  function initStaticHandlers() {
    document.querySelectorAll("[data-role]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentRole = btn.dataset.role;
        document.querySelectorAll("[data-role]").forEach((b) => b.classList.toggle("is-active", b === btn));
        currentTab = currentRole === "manager" ? "leads" : "feed";
        render();
      });
    });

    document.getElementById("active-cleaner-select")?.addEventListener("change", (e) => {
      activeCleanerId = e.target.value;
      render();
    });

    document.getElementById("reset-demo-btn")?.addEventListener("click", () => {
      db = JSON.parse(JSON.stringify(SEED_DATA));
      localStorage.removeItem(WEB_LEADS_KEY);
      saveData();
      showToast("Демо-данные сброшены");
      render();
    });

    document.querySelectorAll("[data-close-sheet]").forEach((btn) => {
      btn.addEventListener("click", () => btn.closest(".modal-backdrop").classList.remove("is-open"));
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.classList.remove("is-open");
      });
    });

    document.querySelectorAll("#defect-tags .tag-toggle").forEach((btn) => {
      btn.addEventListener("click", () => btn.classList.toggle("is-selected"));
    });

    ["clientPrice", "payPerCleaner", "slots", "expenses"].forEach((name) => {
      document.querySelector(`#new-order-form [name="${name}"]`)?.addEventListener("input", updateFormMarginPreview);
    });

    // Submit New Order
    document.getElementById("new-order-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const leadId = fd.get("leadId").toString();
      const defects = Array.from(document.querySelectorAll("#defect-tags .tag-toggle.is-selected")).map(
        (b) => b.dataset.defect
      );

      const newOrder = {
        id: "o" + Date.now(),
        district: fd.get("district").toString().trim(),
        address: fd.get("address").toString().trim(),
        datetime: fd.get("datetime").toString().trim(),
        type: fd.get("type").toString(),
        area: Number(fd.get("area")),
        slots: Number(fd.get("slots")),
        clientPrice: Number(fd.get("clientPrice")),
        payPerCleaner: Number(fd.get("payPerCleaner")),
        expenses: Number(fd.get("expenses")) || 0,
        defects,
        notes: fd.get("notes").toString().trim(),
        status: "open",
        responses: [],
        checklist: createDefaultChecklist()
      };

      db.orders.unshift(newOrder);

      if (leadId) {
        const lead = db.leads.find((l) => l.id === leadId);
        if (lead) lead.status = "converted";
      }

      saveData();
      e.target.reset();
      document.getElementById("order-modal").classList.remove("is-open");
      currentTab = "orders";
      showToast("Заказ опубликован — клинеры видят его в ленте!");
      render();
    });

    // Submit New Cleaner
    document.getElementById("new-cleaner-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      db.cleaners.unshift({
        id: "c" + Date.now(),
        name: fd.get("name").toString().trim(),
        phone: fd.get("phone").toString().trim(),
        source: fd.get("source").toString(),
        level: fd.get("level").toString(),
        shiftsDone: 0,
        rating: 5.0,
        earnedMonth: 0
      });
      saveData();
      e.target.reset();
      document.getElementById("cleaner-modal").classList.remove("is-open");
      showToast("Клинер добавлен в закрытую базу");
      render();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initStaticHandlers();
    render();
  });
})();
