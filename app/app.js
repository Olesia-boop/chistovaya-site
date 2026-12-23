(function () {
  const STORAGE_KEY = "chistovaya_shift_app_v5";
  const WEB_LEADS_KEY = "chistovaya_web_leads_v1";

  const CHECKLIST_TEMPLATES = {
    Квартира: [
      { zone: "Комнаты и полы", text: "Убрана пыль с полов, углов и плинтусов стройпылесосом" },
      { zone: "Комнаты и полы", text: "Удалены следы краски, шпаклёвки, клея и скотча" },
      { zone: "Комнаты и полы", text: "Протёрты двери, наличники, ручки, розетки и выключатели" },
      { zone: "Комнаты и полы", text: "Обеспылены радиаторы, трубы и светильники" },

      { zone: "Окна и балконы", text: "Стёкла вымыты с двух сторон без разводов и царапин" },
      { zone: "Окна и балконы", text: "Очищены рамы, уплотнители и оконная фурнитура" },
      { zone: "Окна и балконы", text: "Снята защитная плёнка и следы скотча с профилей" },
      { zone: "Окна и балконы", text: "Чистые откосы, подоконники и балконная зона" },

      { zone: "Санузлы", text: "Плитка и швы очищены от строительной пыли и затирки" },
      { zone: "Санузлы", text: "Ванна / душ, унитаз и смесители чистые без повреждений" },
      { zone: "Санузлы", text: "Зеркала и стеклянные перегородки отполированы" },
      { zone: "Санузлы", text: "Полотенцесушитель, вытяжка и полки без пыли" },

      { zone: "Кухня и финал", text: "Обеспылены фасады, фартук, столешница и техника" },
      { zone: "Кухня и финал", text: "Протёрты шкафы и ящики внутри (при отсутствии вещей)" },
      { zone: "Кухня и финал", text: "Собран и вынесен мелкий строительный мусор" },
      { zone: "Кухня и финал", text: "Инвентарь и химия собраны, свет и вода перекрыты" }
    ],

    Коттедж: [
      { zone: "Этажи, лестницы и перила", text: "Обеспылены полы, плинтусы и стыки на всех этажах" },
      { zone: "Этажи, лестницы и перила", text: "Очищены ступени, балясины, перила и стеклянные ограждения" },
      { zone: "Этажи, лестницы и перила", text: "Удалены следы краски, клея, шпаклёвки и затирки" },
      { zone: "Этажи, лестницы и перила", text: "Протёрты двери, розетки, выключатели и светильники (включая высокий свет)" },

      { zone: "Панорамные окна и входная группа", text: "Вымыто панорамное остекление и рамы без разводов и царапин" },
      { zone: "Панорамные окна и входная группа", text: "Снята прикипевшая защитная плёнка с профилей и откосов" },
      { zone: "Панорамные окна и входная группа", text: "Очищена входная дверь, тамбур, пороги и террасная дверь" },

      { zone: "Санузлы (все этажи)", text: "Плитка и керамогранит очищены от налёта и затирки" },
      { zone: "Санузлы (все этажи)", text: "Деликатная очистка сантехники, ванн, душевых и смесителей" },
      { zone: "Санузлы (все этажи)", text: "Зеркала, стекло и вытяжки без разводов и пыли" },

      { zone: "Кухня, котельная и финал", text: "Обеспылена кухня, столешница, фартук и встроенная техника" },
      { zone: "Кухня, котельная и финал", text: "Убрана пыль в котельной, гардеробной и постирочной" },
      { zone: "Кухня, котельная и финал", text: "Вынесен мелкий строительный мусор, проверены все этажи" }
    ],

    Коммерция: [
      { zone: "Зал / рабочая зона", text: "Глубокое обеспыливание полов (керамогранит, наливной пол, ковролин)" },
      { zone: "Зал / рабочая зона", text: "Удалены следы цемента, клея, краски, скотча и маркировки" },
      { zone: "Зал / рабочая зона", text: "Протёрты стойка ресепшен, торговое оборудование, стеллажи и столы" },
      { zone: "Зал / рабочая зона", text: "Обеспылены светильники, трековые шины, короба и розетки" },

      { zone: "Витрины, перегородки и вход", text: "Вымыты витринные стёкла и входная группа с двух сторон" },
      { zone: "Витрины, перегородки и вход", text: "Очищены стеклянные перегородки, двери, доводчики и ручки" },
      { zone: "Витрины, перегородки и вход", text: "Снята защитная плёнка и остатки монтажного скотча" },

      { zone: "Санузлы (гости / персонал)", text: "Очищена плитка, швы, перегородки и раковины" },
      { zone: "Санузлы (гости / персонал)", text: "Дезинфекция сантехники, полировка зеркал, сушилок и дозаторов" },

      { zone: "Подсобка и сдача к открытию", text: "Обеспылены склад, подсобка и комната персонала" },
      { zone: "Подсобка и сдача к открытию", text: "Протёрты вентиляционные решётки и кондиционеры снаружи" },
      { zone: "Подсобка и сдача к открытию", text: "Вынесен строительный мусор, подписаны закрывающие акты B2B" }
    ]
  };

  function createDefaultChecklist(type = "Квартира") {
    const template = CHECKLIST_TEMPLATES[type] || CHECKLIST_TEMPLATES["Квартира"];
    return template.map((item, idx) => ({
      id: `cl_${idx + 1}`,
      zone: item.zone,
      text: item.text,
      done: false,
      addedBy: null
    }));
  }

  function getZonesForType(type = "Квартира") {
    const template = CHECKLIST_TEMPLATES[type] || CHECKLIST_TEMPLATES["Квартира"];
    const unique = [];
    template.forEach((i) => {
      if (!unique.includes(i.zone)) unique.push(i.zone);
    });
    unique.push("Доп. замечания на объекте");
    return unique;
  }

  const SEED_DATA = {
    partners: [
      { id: "p1", name: "Ильдар (Прораб)", phone: "+7 (917) 301-44-80", role: "Бригада ремонтов", commissionPct: 10, bonusBalance: 4200 },
      { id: "p2", name: "Карина (Дизайнер)", phone: "+7 (960) 712-90-55", role: "Студия интерьеров", commissionPct: 10, bonusBalance: 2800 }
    ],
    inventory: [
      { id: "kit1", name: "Комплект №1 (Kärcher NT 30 + парогенератор + химия)", holder: "Алина Сафина" },
      { id: "kit2", name: "Комплект №2 (Bosch GAS + штанга для окон + химия)", holder: "На базе" }
    ],
    supplyAlerts: [
      { id: "a1", text: "Заканчивается кислотное средство от затирки", from: "Алина Сафина", time: "Сегодня, 13:10" }
    ],
    leads: [
      {
        id: "l1",
        createdAt: "Сегодня, 14:20",
        source: "Калькулятор на сайте",
        partnerId: null,
        name: "Руслан",
        phone: "+7 (917) 882-14-30",
        type: "Квартира",
        area: 68,
        estimate: "14 900 ₽ — 16 700 ₽",
        suggestedPrice: 15500,
        comment: "ЖК Весна, 4 створки окон, снятие плёнки. Хотим заехать в субботу.",
        status: "new"
      },
      {
        id: "l2",
        createdAt: "Сегодня, 11:05",
        source: "Партнёр: Карина (Дизайнер)",
        partnerId: "p2",
        name: "Елена (клиент дизайнера)",
        phone: "+7 (960) 315-90-12",
        type: "Коттедж",
        area: 145,
        estimate: "Партнёрский объект (10%)",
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
        afterFurniture: true,
        priorityOnly: true,
        partnerId: "p1",
        payPerCleaner: 4500,
        expenses: 1500,
        defects: ["Прикипевшая плёнка", "Чёрная матовая сантехника"],
        notes: "5 створок окон + снятие плёнки. Чёрная матовая сантехника — строго без кислоты!",
        status: "open", // open | in_progress | done
        responses: [
          { cleanerId: "c1", status: "approved", confirmedExit: true },
          { cleanerId: "c2", status: "approved", confirmedExit: false }
        ],
        checklist: createDefaultChecklist()
      },
      {
        id: "o2",
        district: "ЖК Savin House · Ново-Савиновский",
        address: "ул. Алексея Козина, 2, кв. 88",
        datetime: "Завтра, 10:00",
        type: "Квартира",
        area: 52,
        slots: 2,
        clientPrice: 13800,
        afterFurniture: false,
        priorityOnly: false,
        partnerId: null,
        payPerCleaner: 4000,
        expenses: 900,
        defects: ["Царапины на стёклах"],
        notes: "Бригада собрана, ждём завтрашнего выхода. 3 окна, ламинат + керамогранит.",
        status: "open",
        responses: [
          { cleanerId: "c1", status: "approved", confirmedExit: true },
          { cleanerId: "c3", status: "approved", confirmedExit: true }
        ],
        checklist: createDefaultChecklist()
      },
      {
        id: "o3",
        district: "ЖК Столичный · Ново-Савиновский",
        address: "ул. Чистопольская, 86/10, кв. 214",
        datetime: "Сегодня, 09:00 (идёт уборка)",
        type: "Квартира",
        area: 86,
        slots: 2,
        clientPrice: 19500,
        afterFurniture: false,
        priorityOnly: false,
        partnerId: "p2",
        payPerCleaner: 4800,
        expenses: 1200,
        defects: ["Сколы плитки"],
        notes: "Бригада на объекте с 09:00, ориентировочно сдача в 16:30.",
        status: "in_progress",
        responses: [
          { cleanerId: "c1", status: "approved", confirmedExit: true },
          { cleanerId: "c2", status: "approved", confirmedExit: true }
        ],
        checklist: createDefaultChecklist().map((item, idx) =>
          idx < 10 ? { ...item, done: true } : item
        )
      },
      {
        id: "o4",
        district: "Ул. Баумана · Кофейня (B2B)",
        address: "ул. Баумана, 44/8, 1 этаж",
        datetime: "12 дек (сдан)",
        type: "Коммерция",
        area: 110,
        slots: 3,
        clientPrice: 24000,
        afterFurniture: false,
        priorityOnly: false,
        partnerId: null,
        payPerCleaner: 4500,
        expenses: 1800,
        defects: [],
        notes: "Объект принят заказчиком без замечаний, оплата получена на р/с ИП.",
        status: "done",
        responses: [
          { cleanerId: "c1", status: "approved", confirmedExit: true },
          { cleanerId: "c2", status: "approved", confirmedExit: true },
          { cleanerId: "c3", status: "approved", confirmedExit: true }
        ],
        checklist: createDefaultChecklist("Коммерция").map((item) => ({ ...item, done: true }))
      }
    ]
  };

  let db = loadData();
  syncWebsiteLeads();

  let currentRole = "manager"; // 'manager' | 'cleaner' | 'partner'
  let currentTab = "orders";
  let orderFilter = "all"; // 'all' | 'recruiting' | 'staffed' | 'in_progress' | 'done'
  let activeCleanerId = db.cleaners[0]?.id;
  let activePartnerId = db.partners[0]?.id;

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

  // Compress image via canvas so it persists cleanly in localStorage
  function compressImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const maxSide = 820;
          let w = img.width;
          let h = img.height;
          if (w > maxSide || h > maxSide) {
            if (w > h) {
              h = Math.round((h * maxSide) / w);
              w = maxSide;
            } else {
              w = Math.round((w * maxSide) / h);
              h = maxSide;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          canvas.getContext("2d").drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", 0.72));
        };
        img.onerror = reject;
        img.src = ev.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  // Runtime map for video object URLs (session-only in prototype; cloud storage in production)
  const sessionVideoUrls = {};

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

  function getPartner(id) {
    return db.partners.find((p) => p.id === id);
  }

  function approvedCount(order) {
    return order.responses.filter((r) => r.status === "approved").length;
  }

  function calcOrderEconomy(order) {
    const totalClient = (order.clientPrice || 0) + (order.afterFurniture ? 3500 : 0);
    const fot = order.payPerCleaner * order.slots;
    const exp = order.expenses || 0;
    const partnerBonus = order.partnerId ? Math.round(totalClient * 0.1) : 0;
    const profit = totalClient - fot - exp - partnerBonus;
    const margin = totalClient > 0 ? Math.round((profit / totalClient) * 100) : 0;
    return { totalClient, fot, exp, partnerBonus, profit, margin };
  }

  function checklistProgress(order) {
    const list = order.checklist || [];
    const total = list.length;
    const done = list.filter((i) => i.done).length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return { done, total, pct };
  }

  function renderUserPicker() {
    const picker = document.getElementById("cleaner-picker");
    const label = document.getElementById("picker-label");
    const sel = document.getElementById("active-cleaner-select");
    if (!picker || !sel) return;

    if (currentRole === "cleaner") {
      picker.style.display = "flex";
      if (label) label.textContent = "Клинер:";
      sel.innerHTML = db.cleaners
        .map(
          (c) =>
            `<option value="${c.id}" ${c.id === activeCleanerId ? "selected" : ""}>${c.name} (${c.level})</option>`
        )
        .join("");
    } else if (currentRole === "partner") {
      picker.style.display = "flex";
      if (label) label.textContent = "Партнёр:";
      sel.innerHTML = db.partners
        .map(
          (p) =>
            `<option value="${p.id}" ${p.id === activePartnerId ? "selected" : ""}>${p.name}</option>`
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
    const alertsCount = (db.supplyAlerts || []).length;

    let items = [];
    if (currentRole === "manager") {
      items = [
        { id: "leads", label: "Заявки", icon: "📥", badge: newLeadsCount },
        { id: "orders", label: "Заказы", icon: "📋", badge: 0 },
        { id: "cleaners", label: "Клинеры", icon: "👥", badge: 0 },
        { id: "stats", label: "Сводка", icon: "📊", badge: alertsCount }
      ];
    } else if (currentRole === "cleaner") {
      items = [
        { id: "feed", label: "Доступные", icon: "✨", badge: 0 },
        { id: "myshifts", label: "Мои смены", icon: "🗓", badge: 0 },
        { id: "chem", label: "Химия", icon: "🧪", badge: 0 },
        { id: "income", label: "Профиль", icon: "💰", badge: 0 }
      ];
    } else {
      items = [
        { id: "p-objects", label: "Мои объекты", icon: "🏗", badge: 0 },
        { id: "p-bonus", label: "Бонусы 10%", icon: "💎", badge: 0 }
      ];
    }

    nav.classList.toggle("bottom-nav--3", items.length === 3);
    nav.style.gridTemplateColumns = `repeat(${items.length}, 1fr)`;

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
        ? `<div class="empty-state">Заявок пока нет. Оставьте заявку на сайте или через кабинет «Партнёр»!</div>`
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
                          ? `<button type="button" class="btn btn--danger btn--sm" style="flex:0;" data-lead-reject="${lead.id}">×</button>`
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
        <h1>Заявки (${db.leads.length})</h1>
        <button type="button" class="btn btn--primary btn--sm" id="open-manual-lead-modal">+ Новая заявка</button>
      </div>
      <p style="margin: 0 0 14px; font-size: 0.83rem; color: var(--ink-muted);">
        Сюда падают заявки с сайта, от партнёров и заявки, заведённые вами вручную (телефон, Авито, очно).
      </p>
      ${html}
    `;
  }

  function getOrderStage(order) {
    if (order.status === "done") return "done";
    if (order.status === "in_progress") return "in_progress";
    return approvedCount(order) >= order.slots ? "staffed" : "recruiting";
  }

  // --- MANAGER: ORDERS ---
  function renderManagerOrders() {
    const counts = {
      recruiting: db.orders.filter((o) => getOrderStage(o) === "recruiting").length,
      staffed: db.orders.filter((o) => getOrderStage(o) === "staffed").length,
      in_progress: db.orders.filter((o) => getOrderStage(o) === "in_progress").length,
      done: db.orders.filter((o) => getOrderStage(o) === "done").length
    };

    const filtered =
      orderFilter === "all"
        ? db.orders
        : db.orders.filter((o) => getOrderStage(o) === orderFilter);

    const filterTabsHtml = `
      <div class="subtabs" role="tablist">
        <button type="button" class="subtab-btn ${orderFilter === "all" ? "is-active" : ""}" data-order-filter="all">Все (${db.orders.length})</button>
        <button type="button" class="subtab-btn ${orderFilter === "recruiting" ? "is-active" : ""}" data-order-filter="recruiting">Набор (${counts.recruiting})</button>
        <button type="button" class="subtab-btn ${orderFilter === "staffed" ? "is-active" : ""}" data-order-filter="staffed">Собраны (${counts.staffed})</button>
        <button type="button" class="subtab-btn ${orderFilter === "in_progress" ? "is-active" : ""}" data-order-filter="in_progress">В работе (${counts.in_progress})</button>
        <button type="button" class="subtab-btn ${orderFilter === "done" ? "is-active" : ""}" data-order-filter="done">Выполненные (${counts.done})</button>
      </div>
    `;

    const cardsHtml =
      filtered.length === 0
        ? `<div class="empty-state">В этой категории пока нет объектов.</div>`
        : filtered
            .map((order) => {
              const appCnt = approvedCount(order);
              const stage = getOrderStage(order);
              const isDone = stage === "done";
              const isLive = stage === "in_progress";
              const isStaffed = stage === "staffed";
              const econ = calcOrderEconomy(order);
              const prog = checklistProgress(order);
              const partner = order.partnerId ? getPartner(order.partnerId) : null;

              let stagePill = `<span class="pill pill--open">Набор: ${appCnt}/${order.slots}</span>`;
              if (isStaffed) stagePill = `<span class="pill pill--warn">Укомплектован (${appCnt}/${order.slots}) · ждёт старта</span>`;
              if (isLive) stagePill = `<span class="pill pill--live"><span class="live-dot"></span> В работе прямо сейчас</span>`;
              if (isDone) stagePill = `<span class="pill pill--full">✓ Выполнен и сдан</span>`;

              const responsesHtml =
                order.responses.length === 0
                  ? `<div style="font-size: 0.82rem; color: var(--ink-muted);">Пока нет откликов.</div>`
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
                            <span class="pill pill--full">${resp.confirmedExit ? "✓ Подтвердил" : "Утверждён"}</span>
                            ${!isDone ? `<button type="button" class="btn btn--ghost btn--sm" data-reject="${order.id}:${cl.id}">×</button>` : ""}
                          `;
                        } else {
                          actions = `<span class="pill" style="background:#f1f5f9;color:#64748b;">Отклонён</span>`;
                        }
                        return `
                          <div class="applicant-row">
                            <div class="applicant-info">
                              <strong>${cl.name}</strong>
                              <small>${cl.level} · ★ ${cl.rating}</small>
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
                    <div class="pay-badge tabular">${formatMoney(econ.totalClient)}</div>
                  </div>

                  <div class="meta-row">
                    ${stagePill}
                    ${order.priorityOnly && stage === "recruiting" ? `<span class="pill pill--warn">⭐ Ранний доступ</span>` : ""}
                    ${order.afterFurniture ? `<span class="meta-chip">+ Выезд после мебели</span>` : ""}
                    ${partner ? `<span class="meta-chip">🤝 ${partner.name} (10%)</span>` : ""}
                  </div>

                  ${
                    isLive
                      ? `
                    <div class="mini-progress">
                      <div class="mini-progress__head">
                        <span>Прогресс уборки по чек-листу</span>
                        <span class="tabular">${prog.done}/${prog.total} (${prog.pct}%)</span>
                      </div>
                      <div class="progress-bar"><div class="progress-fill" style="width:${prog.pct}%"></div></div>
                    </div>
                  `
                      : ""
                  }

                  <div class="econ-box">
                    <div><small>ФОТ (${order.slots} чел.)</small><strong class="tabular">${formatMoney(econ.fot)}</strong></div>
                    <div><small>Расх. + партн.</small><strong class="tabular">${formatMoney(econ.exp + econ.partnerBonus)}</strong></div>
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
                    <button type="button" class="btn btn--ghost btn--sm" data-open-report="${order.id}">
                      📄 Отчёт
                    </button>
                    ${
                      isStaffed
                        ? `<button type="button" class="btn btn--primary btn--sm" data-start-order="${order.id}">▶ В работу</button>`
                        : isLive
                        ? `<button type="button" class="btn btn--ok btn--sm" data-complete-order="${order.id}">✓ Сдать</button>`
                        : !isDone
                        ? `<button type="button" class="btn btn--ok btn--sm" data-complete-order="${order.id}">Сдать</button>`
                        : ""
                    }
                  </div>

                  <div class="applicants">
                    <div class="applicants__title">${isDone ? "Выполнила бригада" : `Бригада и отклики (${order.responses.length})`}</div>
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
      ${filterTabsHtml}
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
      ${listHtml}
    `;
  }

  // --- MANAGER: STATS + INVENTORY ---
  function renderManagerStats() {
    const totals = db.orders.reduce(
      (acc, o) => {
        const e = calcOrderEconomy(o);
        acc.rev += e.totalClient;
        acc.fot += e.fot;
        acc.exp += e.exp + e.partnerBonus;
        acc.profit += e.profit;
        return acc;
      },
      { rev: 0, fot: 0, exp: 0, profit: 0 }
    );
    const avgMargin = totals.rev > 0 ? Math.round((totals.profit / totals.rev) * 100) : 0;
    const holderOptions = ["На базе", ...db.cleaners.map((c) => c.name)];

    const alertsHtml =
      (db.supplyAlerts || []).length === 0
        ? `<div style="font-size: 0.84rem; color: var(--ink-muted);">Сигналов по химии и расходникам нет — всё в наличии.</div>`
        : db.supplyAlerts
            .map(
              (a) => `
          <div class="alert-pill">
            <div><strong>⚠️ ${a.text}</strong><br/><small>${a.from} · ${a.time}</small></div>
            <button type="button" class="btn btn--ghost btn--sm" data-resolve-alert="${a.id}">Куплено ✓</button>
          </div>
        `
            )
            .join("");

    const kitsHtml = (db.inventory || [])
      .map(
        (kit) => `
      <div class="applicant-row" style="flex-direction: column; align-items: stretch; gap: 8px;">
        <div style="font-size: 0.86rem; font-weight: 600; color: var(--sapphire-deep);">${kit.name}</div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <small style="color:var(--ink-muted);">У кого сейчас:</small>
          <select class="input" style="width:auto;padding:6px 10px;font-size:0.82rem;" data-kit-holder="${kit.id}">
            ${holderOptions.map((h) => `<option value="${h}" ${kit.holder === h ? "selected" : ""}>${h}</option>`).join("")}
          </select>
        </div>
      </div>
    `
      )
      .join("");

    return `
      <div class="section-header"><h1>Финансы и инвентарь</h1></div>
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-card__val tabular">${formatMoney(totals.rev)}</div>
          <div class="kpi-card__lbl">Выручка</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card__val tabular" style="color:#15803d;">${formatMoney(totals.profit)}</div>
          <div class="kpi-card__lbl">Прибыль (${avgMargin}%)</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card__val tabular">${formatMoney(totals.fot)}</div>
          <div class="kpi-card__lbl">ФОТ бригадам</div>
        </div>
      </div>

      <div class="card">
        <h3 class="card__title" style="margin-bottom: 10px;">Сигналы по химии и расходникам</h3>
        ${alertsHtml}
        <form id="manager-alert-form" style="display:flex;gap:8px;margin-top:12px;">
          <input type="text" name="text" class="input" style="padding:8px 11px;font-size:0.84rem;" placeholder="Что докупить? (лезвия, мешки, химия...)" required />
          <button type="submit" class="btn btn--primary btn--sm" style="flex-shrink:0;">+ Добавить</button>
        </form>
      </div>

      <div class="card">
        <h3 class="card__title" style="margin-bottom: 10px;">Комплекты техники (кто забрал)</h3>
        ${kitsHtml}
      </div>
    `;
  }

  // --- CLEANER: FEED ---
  function renderCleanerFeed() {
    const cleaner = getCleaner(activeCleanerId);
    const isNovice = cleaner.level === "Новичок";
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
              const lockedByPriority = order.priorityOnly && isNovice && !resp;

              let actionBtn = `<button type="button" class="btn btn--primary btn--full" data-apply="${order.id}">Откликнуться на смену</button>`;
              if (lockedByPriority) {
                actionBtn = `<div class="pill pill--warn" style="width:100%;justify-content:center;padding:10px;text-align:center;">⏳ Ранний доступ (первые 2 ч для Проверенных и Бригадиров)</div>`;
              } else if (resp?.status === "pending") {
                actionBtn = `<button type="button" class="btn btn--ghost btn--full" data-cancel-apply="${order.id}">Отклик отправлен · Отозвать</button>`;
              } else if (resp?.status === "approved") {
                actionBtn = `<div class="pill pill--full" style="width:100%;justify-content:center;padding:10px;">✓ Вы утверждены на этот объект</div>`;
              } else if (resp?.status === "rejected") {
                actionBtn = `<div class="pill" style="width:100%;justify-content:center;padding:10px;background:#f1f5f9;color:#64748b;">Выбран другой состав</div>`;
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
                        : "🔒 Точный адрес откроется после утверждения руководителем"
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
        const isLive = order.status === "in_progress";
        const statusBadge = isDone
          ? `<span class="pill pill--full">✓ Смена завершена</span>`
          : isLive
          ? `<span class="pill pill--live"><span class="live-dot"></span> Идёт уборка (в работе)</span>`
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

  const CHEM_GUIDE = [
    { surface: "Чёрная, золотая и цветная матовая сантехника", ok: "Только нейтральные средства (pH 7) + мягкая микрофибра.", ban: "Кислоты, хлор, щёлочи, абразивы и меламиновые губки — слезает покрытие!" },
    { surface: "Натуральный камень (мрамор, травертин, оникс, тераццо)", ok: "Только нейтральные (pH 7) и спецсредства для натурального камня.", ban: "ЛЮБЫЕ КИСЛОТЫ (даже слабые!) — мгновенно сжигают полировку, остаются белые пятна." },
    { surface: "Керамогранит и обычная керамическая плитка", ok: "Кислотные (от затирки/цемента), щелочные, нейтральные, антиэпоксид.", ban: "Лить кислоту на СУХИЕ швы (разъест затирку!). Металлические щётки на глянец." },
    { surface: "Хром и алюминий (смесители, порожки, профили)", ok: "Нейтральные и мягкие средства без соляной/сильных кислот.", ban: "Сильные кислоты и хлор — хром чернеет за 30 секунд; щёлочь и кислота едят алюминий." },
    { surface: "Акриловые ванны и душевые поддоны", ok: "Нейтральные или спецсредства «для акрила», мягкие губки.", ban: "Растворители, ацетон, сильные кислоты, абразивные порошки, жёсткие губки." },
    { surface: "Стёкла, зеркала и душевые перегородки", ok: "Стеклоочиститель, мыльный раствор, скребок строго по мокрому новым лезвием.", ban: "Скрести насухую или старым лезвием. Лить кислоту на край зеркала (чернеет амальгама)." },
    { surface: "Оконные рамы ПВХ и цветная ламинация", ok: "Нейтральные, слабый мыльный раствор, щадящий антискотч (только после теста).", ban: "Ацетон, 646-й растворитель, жёсткие спирты и меламинка на цветных рамах." },
    { surface: "Паркет, инженерная доска, ламинат", ok: "Только нейтральные средства, хорошо отжатый моп/микрофибра.", ban: "Обилие воды, парогенератор (вздуются стыки!), кислоты и сильные щёлочи." },
    { surface: "Кварцвинил (SPC / LVT)", ok: "Нейтральные средства, стройпылесос, влажная уборка.", ban: "Растворители/ацетон, абразивы, парогенератор на максимуме." },
    { surface: "Крашеные стены, обои, МДФ / эмаль / софт-тач фасады", ok: "Сухое обеспыливание, слабо-влажная микрофибра с нейтральным средством.", ban: "Меламиновая губка (полирует блестящее пятно на матовой поверхности!), спирты, щёлочи." }
  ];

  let chemQuery = "";

  // --- CLEANER: CHEMISTRY GUIDE ---
  function renderCleanerChem() {
    const q = chemQuery.trim().toLowerCase();
    const list = q
      ? CHEM_GUIDE.filter(
          (i) =>
            i.surface.toLowerCase().includes(q) ||
            i.ok.toLowerCase().includes(q) ||
            i.ban.toLowerCase().includes(q)
        )
      : CHEM_GUIDE;

    const cardsHtml =
      list.length === 0
        ? `<div class="empty-state">Ничего не найдено по запросу «${chemQuery}».</div>`
        : list
            .map(
              (item) => `
          <article class="card" style="padding: 14px;">
            <h3 class="card__title" style="margin-bottom: 8px;">${item.surface}</h3>
            <div style="font-size: 0.83rem; color: #166534; background: #dcfce7; padding: 8px 10px; border-radius: 9px; margin-bottom: 6px;">
              <strong>✅ МОЖНО:</strong> ${item.ok}
            </div>
            <div style="font-size: 0.83rem; color: #991b1b; background: #fee2e2; padding: 8px 10px; border-radius: 9px;">
              <strong>❌ НЕЛЬЗЯ:</strong> ${item.ban}
            </div>
          </article>
        `
            )
            .join("");

    return `
      <div class="section-header"><h1>Шпаргалка по химии</h1></div>
      <div style="margin-bottom: 12px;">
        <input type="search" id="chem-search-input" class="input" value="${chemQuery}" placeholder="🔍 Поиск: мрамор, чёрная, хром, ламинат..." />
      </div>

      <div class="note-box" style="margin-bottom: 14px;">
        <strong>5 железных «ТАБУ» Чистовой:</strong><br/>
        1. Швы плитки сначала смочи водой, потом кислота.<br/>
        2. После кислоты — обязательно промыть водой/щёлочью.<br/>
        3. Тест 1 см² в незаметном месте перед сильным средством.<br/>
        4. Никогда не смешивать кислоту и хлор!<br/>
        5. Только белые пады и новое лезвие по мокрому стеклу.
      </div>

      ${cardsHtml}
    `;
  }

  // --- CLEANER: PROFILE + SUPPLY ALERT ---
  function renderCleanerIncome() {
    const c = getCleaner(activeCleanerId);
    return `
      <div class="section-header"><h1>Мой профиль</h1></div>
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

      <div class="card">
        <h3 class="card__title" style="margin-bottom: 8px;">Сообщить о расходниках</h3>
        <p class="card__sub" style="margin-bottom: 12px;">Если на объекте заканчивается химия, лезвия или мешки — отправьте сигнал руководителю в 1 клик.</p>
        <form class="form-grid" id="cleaner-alert-form">
          <input type="text" name="text" class="input" placeholder="Например: закончились мешки для Kärcher и антискотч" required />
          <button type="submit" class="btn btn--danger btn--full">⚠️ Сообщить руководителю</button>
        </form>
      </div>
    `;
  }

  // --- PARTNER VIEWS ---
  function renderPartnerObjects() {
    const partner = getPartner(activePartnerId);
    const myLeads = db.leads.filter((l) => l.partnerId === partner.id);
    const myOrders = db.orders.filter((o) => o.partnerId === partner.id);

    const leadCards = myLeads
      .map((l) => {
        const stMap = { new: "Новая (ждёт звонка)", visit: "Назначен выезд", converted: "Взята в работу", rejected: "Отказ клиента" };
        return `
          <article class="card">
            <div class="card__top">
              <div>
                <h3 class="card__title">${l.name}</h3>
                <div class="card__sub">${l.type} ${l.area} м² · ${l.createdAt}</div>
              </div>
              <span class="pill pill--open">${stMap[l.status] || "В обработке"}</span>
            </div>
            ${l.comment ? `<div class="address-box">${l.comment}</div>` : ""}
          </article>
        `;
      })
      .join("");

    const orderCards = myOrders
      .map((o) => {
        const econ = calcOrderEconomy(o);
        return `
          <article class="card">
            <div class="card__top">
              <div>
                <h3 class="card__title">${o.district}</h3>
                <div class="card__sub">${o.datetime} · ${o.type} ${o.area} м²</div>
              </div>
              <div class="pay-badge tabular">+${formatMoney(econ.partnerBonus)}</div>
            </div>
            <span class="pill ${o.status === "done" ? "pill--full" : "pill--warn"}">
              ${o.status === "done" ? "✓ Объект сдан — бонус начислен" : "Уборка запланирована / в работе"}
            </span>
          </article>
        `;
      })
      .join("");

    return `
      <div class="section-header">
        <h1>Партнёрский кабинет</h1>
        <button type="button" class="btn btn--primary btn--sm" id="open-partner-lead-modal">+ Передать объект</button>
      </div>
      <p style="margin: 0 0 14px; font-size: 0.84rem; color: var(--ink-muted);">
        Передайте клиента после ремонта в «Чистовую» — мы аккуратно сдадим объект, а вы получите <strong>10% бонус</strong> сразу после оплаты.
      </p>
      ${orderCards}
      ${leadCards || (!orderCards ? `<div class="empty-state">Вы ещё не передавали объекты. Нажмите «+ Передать объект».</div>` : "")}
    `;
  }

  function renderPartnerBonus() {
    const p = getPartner(activePartnerId);
    const totalPending = db.orders
      .filter((o) => o.partnerId === p.id && o.status !== "done")
      .reduce((s, o) => s + calcOrderEconomy(o).partnerBonus, 0);

    return `
      <div class="section-header"><h1>Мои бонусы (10%)</h1></div>
      <div class="card">
        <div class="card__top">
          <div>
            <h3 class="card__title">${p.name}</h3>
            <div class="card__sub">${p.role} · ${p.phone}</div>
          </div>
          <span class="pill pill--full">Ставка 10%</span>
        </div>
        <div class="kpi-grid" style="margin-top: 14px; margin-bottom: 0; grid-template-columns: 1fr 1fr;">
          <div class="kpi-card">
            <div class="kpi-card__val tabular" style="color:#15803d;">${formatMoney(p.bonusBalance)}</div>
            <div class="kpi-card__lbl">Доступно к выплате</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-card__val tabular">${formatMoney(totalPending)}</div>
            <div class="kpi-card__lbl">Ожидается по заказам</div>
          </div>
        </div>
      </div>
    `;
  }

  // --- CLIENT REPORT / PDF MODAL ---
  function renderReportModal(orderId) {
    const order = db.orders.find((o) => o.id === orderId);
    const body = document.getElementById("report-sheet-body");
    const modal = document.getElementById("report-modal");
    if (!order || !body || !modal) return;

    const econ = calcOrderEconomy(order);
    const prog = checklistProgress(order);
    const doneItems = (order.checklist || []).filter((i) => i.done);

    body.innerHTML = `
      <div class="sheet__head">
        <h2>Отчёт для клиента</h2>
        <button type="button" class="sheet__close" id="close-report-btn">×</button>
      </div>

      <div class="report-doc" id="printable-report">
        <div class="report-doc__head">
          <div>
            <div class="report-doc__brand">ЧИСТОВАЯ</div>
            <small style="color:#52637a;">Клининг после ремонта · Казань</small>
          </div>
          <div style="text-align:right;font-size:0.8rem;">
            <strong>Смета и Акт объекта</strong><br/>
            <span>${order.datetime}</span>
          </div>
        </div>

        <div class="report-doc__section">
          <h4>Объект и стоимость</h4>
          <div><strong>Адрес:</strong> ${order.district}, ${order.address}</div>
          <div><strong>Параметры:</strong> ${order.type}, ${order.area} м²</div>
          ${order.afterFurniture ? `<div><strong>Опция:</strong> + Контрольный выезд после сборки мебели (+3 500 ₽)</div>` : ""}
          <div style="margin-top:6px;font-size:1rem;"><strong>Итоговая стоимость: ${formatMoney(econ.totalClient)}</strong></div>
        </div>

        <div class="report-doc__section">
          <h4>Акт осмотра ДО начала работ</h4>
          <div>${order.defects?.length ? order.defects.join(" · ") : "Существенных дефектов строителей не зафиксировано."}</div>
          ${order.notes ? `<div style="margin-top:4px;color:#52637a;">Примечание: ${order.notes}</div>` : ""}
          ${
            (order.media || []).filter((m) => m.kind === "image").length > 0
              ? `
            <div class="report-photos">
              ${order.media
                .filter((m) => m.kind === "image")
                .map(
                  (m) => `
                <div>
                  <img src="${m.src}" alt="${m.caption || "Фото фиксации"}" />
                  <small style="display:block;margin-top:3px;color:#52637a;">${m.tag}: ${m.caption || "без комментария"}</small>
                </div>
              `
                )
                .join("")}
            </div>
          `
              : ""
          }
        </div>

        <div class="report-doc__section" style="margin-bottom:0;">
          <h4>Контроль качества (${prog.done} из ${prog.total} пунктов · ${prog.pct}%)</h4>
          ${
            doneItems.length > 0
              ? `<ul style="margin:4px 0 0;padding-left:18px;">${doneItems.map((i) => `<li>${i.text}</li>`).join("")}</ul>`
              : `<div style="color:#52637a;">Пункты чек-листа заполняются в процессе уборки и приёмки.</div>`
          }
        </div>
      </div>

      <div class="actions-row no-print">
        <button type="button" class="btn btn--primary btn--sm" id="copy-report-text">📋 Скопировать в мессенджер</button>
        <button type="button" class="btn btn--ice btn--sm" id="print-report-pdf">🖨 Скачать PDF / Печать</button>
      </div>
    `;

    modal.classList.add("is-open");

    document.getElementById("close-report-btn")?.addEventListener("click", () => modal.classList.remove("is-open"));
    document.getElementById("print-report-pdf")?.addEventListener("click", () => window.print());
    document.getElementById("copy-report-text")?.addEventListener("click", () => {
      const msg = [
        `ЧИСТОВАЯ · Клининг после ремонта (Казань)`,
        `Объект: ${order.district} (${order.type}, ${order.area} м²)`,
        `Дата: ${order.datetime}`,
        `Итоговая смета: ${formatMoney(econ.totalClient)}${order.afterFurniture ? " (вкл. выезд после мебели)" : ""}`,
        `Акт осмотра ДО: ${order.defects?.length ? order.defects.join(", ") : "без замечаний"}`,
        `Чек-лист качества: выполнено ${prog.done} из ${prog.total} пунктов (${prog.pct}%)`
      ].join("\n");
      navigator.clipboard?.writeText(msg).then(
        () => showToast("Текст отчёта скопирован — можно вставить в WhatsApp / Telegram!"),
        () => showToast("Скопируйте текст из карточки выше")
      );
    });
  }

  // --- CHECKLIST MODAL ---
  function renderChecklistModal(orderId) {
    const order = db.orders.find((o) => o.id === orderId);
    const body = document.getElementById("checklist-sheet-body");
    const modal = document.getElementById("checklist-modal");
    if (!order || !body || !modal) return;

    const prog = checklistProgress(order);
    const zones = getZonesForType(order.type);
    (order.checklist || []).forEach((i) => {
      if (!zones.includes(i.zone)) zones.push(i.zone);
    });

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
          ${zones
            .filter((z) => z !== "Доп. замечания на объекте")
            .map((z) => `<option value="${z}">${z}</option>`)
            .join("")}
        </select>
        <input type="text" name="text" class="input" placeholder="Например: оттереть силикон на лоджии" required />
        <button type="submit" class="btn btn--primary btn--sm btn--full">Добавить в чек-лист</button>
      </form>

      <!-- Photo / Video Proof of Problem Areas -->
      <div class="media-section">
        <div style="font-size: 0.84rem; font-weight: 700; color: var(--sapphire-deep); margin-bottom: 8px;">
          📷 Фото и видео проблемных мест (${(order.media || []).length})
        </div>
        <div class="form-grid" style="gap: 8px;">
          <select id="media-tag-select" class="input" style="padding: 8px 10px; font-size: 0.82rem;">
            <option value="Акт ДО (дефект строителей)">Акт ДО (дефект строителей)</option>
            <option value="Проблемное место">Проблемное место на объекте</option>
            <option value="Фотоотчёт ПОСЛЕ">Фотоотчёт ПОСЛЕ уборки</option>
          </select>
          <input type="text" id="media-caption-input" class="input" style="padding: 8px 10px; font-size: 0.82rem;" placeholder="Комментарий (например: скол плитки в ванной)" />
          <div class="file-btn-wrap">
            <button type="button" class="btn btn--ice btn--sm btn--full">📷 Выбрать или снять фото / видео</button>
            <input type="file" id="media-file-input" accept="image/*,video/*" multiple />
          </div>
        </div>

        ${
          (order.media || []).length > 0
            ? `
          <div class="media-grid">
            ${order.media
              .map((m) => {
                const videoSrc = m.kind === "video" ? sessionVideoUrls[m.id] || "" : "";
                return `
                  <div class="media-card">
                    ${
                      currentRole === "manager"
                        ? `<button type="button" class="media-del" data-del-media="${m.id}" title="Удалить">×</button>`
                        : ""
                    }
                    ${
                      m.kind === "image"
                        ? `<img src="${m.src}" alt="${m.caption || "Фото"}" />`
                        : videoSrc
                        ? `<video src="${videoSrc}" controls playsinline preload="metadata"></video>`
                        : `<div style="height:116px;display:grid;place-items:center;background:#0b1c36;color:#9cb4d2;font-size:0.74rem;padding:8px;text-align:center;">🎬 Видео (${m.fileName || "клип"})<br/>доступно в облачной версии</div>`
                    }
                    <div class="media-card__info">
                      <span class="media-card__tag ${m.tag === "Проблемное место" ? "media-card__tag--issue" : ""}">${m.tag}</span>
                      <div>${m.caption || "Без комментария"}</div>
                      <small style="color:var(--ink-muted);">${m.author} · ${m.time}</small>
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>
        `
            : `<div style="font-size:0.78rem;color:var(--ink-muted);margin-top:8px;">Пока нет прикреплённых файлов. Фото автоматически попадут в PDF-отчёт клиенту.</div>`
        }
      </div>

      ${
        currentRole === "manager" && order.status !== "done"
          ? `<button type="button" class="btn btn--ok btn--full" style="margin-top: 14px;" id="checklist-complete-btn">✓ Объект принят — сдать клиенту</button>`
          : ""
      }
    `;

    modal.classList.add("is-open");

    document.getElementById("close-checklist-btn")?.addEventListener("click", () => modal.classList.remove("is-open"));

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

      order.checklist.push({ id: "cl" + Date.now(), zone, text, done: false, addedBy: author });
      saveData();
      showToast("Пункт добавлен в чек-лист объекта");
      renderChecklistModal(orderId);
      render();
    });

    // Media upload handler (Photos & Videos)
    document.getElementById("media-file-input")?.addEventListener("change", async (e) => {
      const files = Array.from(e.target.files || []);
      if (files.length === 0) return;
      const tag = document.getElementById("media-tag-select")?.value || "Проблемное место";
      const caption = document.getElementById("media-caption-input")?.value.trim() || "";
      const author =
        currentRole === "manager"
          ? "Руководитель"
          : getCleaner(activeCleanerId)?.name || "Клинер";
      const time = new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });

      if (!order.media) order.media = [];

      for (const file of files) {
        const id = "m_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
        if (file.type.startsWith("image/")) {
          try {
            const dataUrl = await compressImage(file);
            order.media.unshift({ id, kind: "image", src: dataUrl, tag, caption, author, time });
          } catch (err) {
            showToast("Не удалось обработать изображение");
          }
        } else if (file.type.startsWith("video/")) {
          sessionVideoUrls[id] = URL.createObjectURL(file);
          order.media.unshift({ id, kind: "video", fileName: file.name, tag, caption, author, time });
        }
      }

      saveData();
      showToast(`Загружено файлов: ${files.length}`);
      renderChecklistModal(orderId);
      render();
    });

    body.querySelectorAll("[data-del-media]").forEach((btn) => {
      btn.addEventListener("click", () => {
        order.media = (order.media || []).filter((m) => m.id !== btn.dataset.delMedia);
        saveData();
        renderChecklistModal(orderId);
      });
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
    const econ = calcOrderEconomy(order);

    order.responses
      .filter((r) => r.status === "approved")
      .forEach((r) => {
        const cl = getCleaner(r.cleanerId);
        if (cl) {
          cl.shiftsDone += 1;
          cl.earnedMonth += order.payPerCleaner;
        }
      });

    if (order.partnerId) {
      const p = getPartner(order.partnerId);
      if (p) p.bonusBalance += econ.partnerBonus;
    }

    saveData();
    showToast("Объект сдан! Прибыль зафиксирована, клинерам и партнёру начислены выплаты");
    render();
  }

  function updateFormMarginPreview() {
    const form = document.getElementById("new-order-form");
    const box = document.getElementById("form-margin-preview");
    if (!form || !box) return;
    const basePrice = Number(form.elements.clientPrice.value) || 0;
    const afterFurn = form.elements.afterFurniture?.checked ? 3500 : 0;
    const totalClient = basePrice + afterFurn;
    const pay = Number(form.elements.payPerCleaner.value) || 0;
    const slots = Number(form.elements.slots.value) || 1;
    const exp = Number(form.elements.expenses.value) || 0;
    const fot = pay * slots;
    const profit = totalClient - fot - exp;
    const margin = totalClient > 0 ? Math.round((profit / totalClient) * 100) : 0;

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
    document.getElementById("open-manual-lead-modal")?.addEventListener("click", () => {
      document.getElementById("manual-lead-modal").classList.add("is-open");
    });
    document.getElementById("open-order-modal")?.addEventListener("click", () => openOrderModalFromLead(null));
    document.getElementById("open-cleaner-modal")?.addEventListener("click", () => {
      document.getElementById("cleaner-modal").classList.add("is-open");
    });
    document.getElementById("open-partner-lead-modal")?.addEventListener("click", () => {
      document.getElementById("partner-lead-modal").classList.add("is-open");
    });

    // Leads
    document.querySelectorAll("[data-lead-visit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lead = db.leads.find((l) => l.id === btn.dataset.leadVisit);
        if (lead) lead.status = "visit";
        saveData();
        showToast("Статус: Назначен выезд на оценку");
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

    // Checklist, Report, Start & Complete
    document.querySelectorAll("[data-order-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        orderFilter = btn.dataset.orderFilter;
        render();
      });
    });
    document.querySelectorAll("[data-start-order]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const order = db.orders.find((o) => o.id === btn.dataset.startOrder);
        if (order) {
          order.status = "in_progress";
          saveData();
          showToast("Объект переведён в статус «В работе»!");
          render();
        }
      });
    });
    document.querySelectorAll("[data-open-checklist]").forEach((btn) => {
      btn.addEventListener("click", () => renderChecklistModal(btn.dataset.openChecklist));
    });
    document.querySelectorAll("[data-open-report]").forEach((btn) => {
      btn.addEventListener("click", () => renderReportModal(btn.dataset.openReport));
    });
    document.querySelectorAll("[data-complete-order]").forEach((btn) => {
      btn.addEventListener("click", () => completeOrder(btn.dataset.completeOrder));
    });

    // Inventory & Supply Alerts
    document.querySelectorAll("[data-kit-holder]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const kit = db.inventory.find((k) => k.id === sel.dataset.kitHolder);
        if (kit) kit.holder = sel.value;
        saveData();
        showToast(`Комплект закреплён: ${sel.value}`);
      });
    });

    document.querySelectorAll("[data-resolve-alert]").forEach((btn) => {
      btn.addEventListener("click", () => {
        db.supplyAlerts = db.supplyAlerts.filter((a) => a.id !== btn.dataset.resolveAlert);
        saveData();
        showToast("Сигнал закрыт");
        render();
      });
    });

    document.getElementById("manager-alert-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const text = fd.get("text").toString().trim();
      if (!text) return;
      const now = new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
      db.supplyAlerts.unshift({
        id: "a" + Date.now(),
        text,
        from: "Руководитель",
        time: `Сегодня, ${now}`
      });
      saveData();
      e.target.reset();
      showToast("Добавлено в сигналы на закупку!");
      render();
    });

    document.getElementById("cleaner-alert-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const text = fd.get("text").toString().trim();
      if (!text) return;
      const now = new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
      db.supplyAlerts.unshift({
        id: "a" + Date.now(),
        text,
        from: getCleaner(activeCleanerId)?.name || "Клинер",
        time: `Сегодня, ${now}`
      });
      saveData();
      e.target.reset();
      showToast("Сигнал отправлен руководителю в «Сводку»!");
      render();
    });

    // Approve / Reject
    document.querySelectorAll("[data-approve]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [orderId, cleanerId] = btn.dataset.approve.split(":");
        const order = db.orders.find((o) => o.id === orderId);
        if (!order) return;
        if (approvedCount(order) >= order.slots) {
          showToast("Все места на заказ заняты");
          return;
        }
        const resp = order.responses.find((r) => r.cleanerId === cleanerId);
        if (resp) resp.status = "approved";
        saveData();
        showToast("Клинер утверждён — открылись адрес и чек-лист");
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

    document.getElementById("chem-search-input")?.addEventListener("input", (e) => {
      chemQuery = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const inp = document.getElementById("chem-search-input");
      if (inp) {
        inp.focus();
        inp.setSelectionRange(pos, pos);
      }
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
          showToast("Выход подтверждён!");
          render();
        }
      });
    });
  }

  function render() {
    renderUserPicker();
    renderBottomNav();

    const root = document.getElementById("app-content");
    if (!root) return;

    if (currentRole === "manager") {
      if (currentTab === "leads") root.innerHTML = renderManagerLeads();
      else if (currentTab === "orders") root.innerHTML = renderManagerOrders();
      else if (currentTab === "cleaners") root.innerHTML = renderManagerCleaners();
      else root.innerHTML = renderManagerStats();
    } else if (currentRole === "cleaner") {
      if (currentTab === "feed") root.innerHTML = renderCleanerFeed();
      else if (currentTab === "myshifts") root.innerHTML = renderCleanerMyShifts();
      else if (currentTab === "chem") root.innerHTML = renderCleanerChem();
      else root.innerHTML = renderCleanerIncome();
    } else {
      if (currentTab === "p-objects") root.innerHTML = renderPartnerObjects();
      else root.innerHTML = renderPartnerBonus();
    }

    bindDynamicEvents();
  }

  function initStaticHandlers() {
    document.querySelectorAll("[data-role]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentRole = btn.dataset.role;
        document.querySelectorAll("[data-role]").forEach((b) => b.classList.toggle("is-active", b === btn));
        currentTab = currentRole === "manager" ? "leads" : currentRole === "cleaner" ? "feed" : "p-objects";
        render();
      });
    });

    document.getElementById("active-cleaner-select")?.addEventListener("change", (e) => {
      if (currentRole === "cleaner") activeCleanerId = e.target.value;
      else if (currentRole === "partner") activePartnerId = e.target.value;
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

    ["clientPrice", "payPerCleaner", "slots", "expenses", "afterFurniture"].forEach((name) => {
      document.querySelector(`#new-order-form [name="${name}"]`)?.addEventListener("input", updateFormMarginPreview);
      document.querySelector(`#new-order-form [name="${name}"]`)?.addEventListener("change", updateFormMarginPreview);
    });

    // Submit New Order
    document.getElementById("new-order-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const leadId = fd.get("leadId").toString();
      const lead = leadId ? db.leads.find((l) => l.id === leadId) : null;
      const defects = Array.from(document.querySelectorAll("#defect-tags .tag-toggle.is-selected")).map(
        (b) => b.dataset.defect
      );

      db.orders.unshift({
        id: "o" + Date.now(),
        district: fd.get("district").toString().trim(),
        address: fd.get("address").toString().trim(),
        datetime: fd.get("datetime").toString().trim(),
        type: fd.get("type").toString(),
        area: Number(fd.get("area")),
        slots: Number(fd.get("slots")),
        clientPrice: Number(fd.get("clientPrice")),
        afterFurniture: Boolean(fd.get("afterFurniture")),
        priorityOnly: Boolean(fd.get("priorityOnly")),
        partnerId: lead?.partnerId || null,
        payPerCleaner: Number(fd.get("payPerCleaner")),
        expenses: Number(fd.get("expenses")) || 0,
        defects,
        notes: fd.get("notes").toString().trim(),
        status: "open",
        responses: [],
        checklist: createDefaultChecklist(fd.get("type").toString())
      });

      if (lead) lead.status = "converted";

      saveData();
      e.target.reset();
      document.getElementById("order-modal").classList.remove("is-open");
      currentTab = "orders";
      showToast("Заказ опубликован для клинеров!");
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
      showToast("Клинер добавлен в базу");
      render();
    });

    // Submit Manual Lead (Phone / In-person / Avito)
    document.getElementById("manual-lead-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const area = Number(fd.get("area")) || 65;
      const type = fd.get("type").toString();
      const customPrice = Number(fd.get("suggestedPrice")) || 0;
      const baseRate = type === "Коттедж" ? 195 : type === "Коммерция" ? 155 : 185;
      const suggestedPrice = customPrice > 0 ? customPrice : Math.max(6500, Math.round((area * baseRate) / 500) * 500);
      const now = new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });

      db.leads.unshift({
        id: "ml" + Date.now(),
        createdAt: `Сегодня, ${now}`,
        source: fd.get("source").toString(),
        partnerId: null,
        name: fd.get("name").toString().trim(),
        phone: fd.get("phone").toString().trim(),
        type,
        area,
        estimate: customPrice > 0 ? formatMoney(customPrice) : `~${formatMoney(suggestedPrice)}`,
        suggestedPrice,
        comment: fd.get("comment").toString().trim(),
        status: "new"
      });

      saveData();
      e.target.reset();
      document.getElementById("manual-lead-modal").classList.remove("is-open");
      showToast("Заявка добавлена вручную!");
      render();
    });

    // Submit Partner Lead
    document.getElementById("partner-lead-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const partner = getPartner(activePartnerId);
      const now = new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
      const area = Number(fd.get("area")) || 65;

      db.leads.unshift({
        id: "pl" + Date.now(),
        createdAt: `Сегодня, ${now}`,
        source: `Партнёр: ${partner.name}`,
        partnerId: partner.id,
        name: fd.get("name").toString().trim(),
        phone: fd.get("phone").toString().trim(),
        type: fd.get("type").toString(),
        area,
        estimate: "Партнёрский объект (10%)",
        suggestedPrice: Math.round((area * 185) / 500) * 500,
        comment: fd.get("comment").toString().trim(),
        status: "new"
      });

      saveData();
      e.target.reset();
      document.getElementById("partner-lead-modal").classList.remove("is-open");
      showToast("Объект передан в «Чистовую»! Заявка уже у руководителя");
      render();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initStaticHandlers();
    render();
  });
})();
