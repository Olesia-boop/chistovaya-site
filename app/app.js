(function () {
  const STORAGE_KEY = "chistovaya_shift_app_v1";

  const SEED_DATA = {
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
        payPerCleaner: 4500,
        notes: "5 створок окон + снятие плёнки. Чёрная матовая сантехника — строго без кислоты!",
        status: "open",
        responses: [
          { cleanerId: "c1", status: "approved", confirmedExit: true },
          { cleanerId: "c2", status: "pending", confirmedExit: false },
          { cleanerId: "c4", status: "pending", confirmedExit: false }
        ]
      },
      {
        id: "o2",
        district: "ЖК Savin House · Ново-Савиновский",
        address: "ул. Алексея Козина, 2, кв. 88",
        datetime: "18 дек, 10:00",
        type: "Квартира",
        area: 52,
        slots: 2,
        payPerCleaner: 4000,
        notes: "Стандартная пыль после ремонта, керамогранит + ламинат, 3 окна.",
        status: "open",
        responses: [
          { cleanerId: "c3", status: "pending", confirmedExit: false }
        ]
      },
      {
        id: "o3",
        district: "Ул. Баумана · Центр (кофейня)",
        address: "ул. Баумана, 44/8, вход со двора",
        datetime: "19 дек, 21:00 (ночь)",
        type: "Коммерция",
        area: 120,
        slots: 4,
        payPerCleaner: 5500,
        notes: "Ночная смена перед открытием. Нужны витринные стёкла и стройпылесос.",
        status: "open",
        responses: []
      }
    ]
  };

  let db = loadData();
  let currentRole = "manager"; // 'manager' | 'cleaner'
  let currentTab = "orders";
  let activeCleanerId = db.cleaners[1]?.id || db.cleaners[0]?.id;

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

  function formatMoney(n) {
    return new Intl.NumberFormat("ru-RU").format(n) + " ₽";
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 3000);
  }

  function getCleaner(id) {
    return db.cleaners.find((c) => c.id === id);
  }

  function approvedCount(order) {
    return order.responses.filter((r) => r.status === "approved").length;
  }

  function renderCleanerPicker() {
    const picker = document.getElementById("cleaner-picker");
    const sel = document.getElementById("active-cleaner-select");
    if (!picker || !sel) return;

    if (currentRole === "cleaner") {
      picker.style.display = "flex";
      sel.innerHTML = db.cleaners
        .map((c) => `<option value="${c.id}" ${c.id === activeCleanerId ? "selected" : ""}>${c.name} (${c.level})</option>`)
        .join("");
    } else {
      picker.style.display = "none";
    }
  }

  function renderBottomNav() {
    const nav = document.getElementById("bottom-nav");
    if (!nav) return;

    const items =
      currentRole === "manager"
        ? [
            { id: "orders", label: "Заказы", icon: "📋" },
            { id: "cleaners", label: "База клинеров", icon: "👥" },
            { id: "stats", label: "Сводка", icon: "📊" }
          ]
        : [
            { id: "feed", label: "Доступные", icon: "✨" },
            { id: "myshifts", label: "Мои смены", icon: "🗓" },
            { id: "income", label: "Доход", icon: "💰" }
          ];

    if (!items.some((i) => i.id === currentTab)) {
      currentTab = items[0].id;
    }

    nav.innerHTML = items
      .map(
        (item) => `
      <button type="button" class="nav-item ${currentTab === item.id ? "is-active" : ""}" data-nav-tab="${item.id}">
        <span style="font-size: 1.1rem;">${item.icon}</span>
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

  // --- MANAGER VIEWS ---
  function renderManagerOrders() {
    const openOrders = db.orders.filter((o) => approvedCount(o) < o.slots).length;
    const totalPending = db.orders.reduce(
      (sum, o) => sum + o.responses.filter((r) => r.status === "pending").length,
      0
    );

    const cardsHtml = db.orders
      .map((order) => {
        const appCnt = approvedCount(order);
        const isFull = appCnt >= order.slots;
        const responsesHtml =
          order.responses.length === 0
            ? `<div style="font-size: 0.82rem; color: var(--ink-muted);">Пока нет откликов. Переключитесь в режим «Клинер», чтобы протестировать отклик.</div>`
            : order.responses
                .map((resp) => {
                  const cl = getCleaner(resp.cleanerId);
                  if (!cl) return "";
                  let actions = "";
                  if (resp.status === "pending") {
                    actions = `
                      <button type="button" class="btn btn--ok btn--sm" data-approve="${order.id}:${cl.id}">Утвердить</button>
                      <button type="button" class="btn btn--danger btn--sm" data-reject="${order.id}:${cl.id}">×</button>
                    `;
                  } else if (resp.status === "approved") {
                    actions = `
                      <span class="pill pill--full">${resp.confirmedExit ? "✓ Выход подтверждён" : "Утверждён"}</span>
                      <button type="button" class="btn btn--ghost btn--sm" data-reject="${order.id}:${cl.id}" title="Снять с заказа">×</button>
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
              <div class="pay-badge tabular">${formatMoney(order.payPerCleaner)}</div>
            </div>

            <div class="meta-row">
              <span class="pill ${isFull ? "pill--full" : "pill--open"}">
                ${isFull ? "Бригада собрана" : "Идёт набор"}: ${appCnt} / ${order.slots}
              </span>
              <span class="meta-chip tabular">ФОТ: ${formatMoney(order.payPerCleaner * order.slots)}</span>
            </div>

            <div class="address-box">
              <strong>Точный адрес (скрыт до утверждения):</strong><br/>
              ${order.address}
            </div>

            ${order.notes ? `<div class="note-box">${order.notes}</div>` : ""}

            <div class="applicants">
              <div class="applicants__title">Отклики клинеров (${order.responses.length})</div>
              ${responsesHtml}
            </div>
          </article>
        `;
      })
      .join("");

    return `
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-card__val tabular">${db.orders.length}</div>
          <div class="kpi-card__lbl">Всего заказов</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card__val tabular">${openOrders}</div>
          <div class="kpi-card__lbl">Идёт набор</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card__val tabular">${totalPending}</div>
          <div class="kpi-card__lbl">Ждут решения</div>
        </div>
      </div>

      <div class="section-header">
        <h1>Заказы бригадам</h1>
        <button type="button" class="btn btn--primary btn--sm" id="open-order-modal">+ Новый заказ</button>
      </div>

      ${cardsHtml}
    `;
  }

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
        Закрытый список проверенных исполнителей с Авито, Профи.ру и рекомендаций. Только они видят ваши заказы.
      </p>
      ${listHtml}
    `;
  }

  function renderManagerStats() {
    const totalFOT = db.orders.reduce((s, o) => s + o.payPerCleaner * o.slots, 0);
    const totalSlots = db.orders.reduce((s, o) => s + o.slots, 0);
    const filledSlots = db.orders.reduce((s, o) => s + approvedCount(o), 0);

    return `
      <div class="section-header">
        <h1>Сводка по сменам</h1>
      </div>
      <div class="card">
        <h3 class="card__title">Укомплектованность бригад</h3>
        <div class="meta-row" style="margin-top: 12px;">
          <span class="meta-chip tabular">Закрыто мест: <strong>${filledSlots} из ${totalSlots}</strong></span>
          <span class="meta-chip tabular">Плановый ФОТ: <strong>${formatMoney(totalFOT)}</strong></span>
        </div>
        <p class="card__sub" style="margin-top: 10px;">
          В боевой версии сюда подключаются автоматические напоминания клинерам за 12 часов до выхода и перенос заявок с сайта «Чистовой».
        </p>
      </div>
    `;
  }

  // --- CLEANER VIEWS ---
  function renderCleanerFeed() {
    const cleaner = getCleaner(activeCleanerId);
    const available = db.orders.filter((o) => {
      const resp = o.responses.find((r) => r.cleanerId === cleaner.id);
      const isFull = approvedCount(o) >= o.slots;
      return !isFull || Boolean(resp);
    });

    const cardsHtml =
      available.length === 0
        ? `<div class="empty-state">Свободных смен в Казани сейчас нет. Как только появится новый объект — придёт уведомление.</div>`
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

    return `
      <div class="section-header">
        <h1>Свободные смены</h1>
      </div>
      ${cardsHtml}
    `;
  }

  function renderCleanerMyShifts() {
    const cleaner = getCleaner(activeCleanerId);
    const mine = db.orders.filter((o) => o.responses.some((r) => r.cleanerId === cleaner.id));

    if (mine.length === 0) {
      return `
        <div class="section-header"><h1>Мои смены</h1></div>
        <div class="empty-state">Вы пока не откликались на заказы. Перейдите во вкладку «Доступные» и выберите смену.</div>
      `;
    }

    const html = mine
      .map((order) => {
        const resp = order.responses.find((r) => r.cleanerId === cleaner.id);
        const statusBadge =
          resp.status === "approved"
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
                <strong>Точный адрес объекта:</strong><br/>
                ${order.address}
              </div>
              ${order.notes ? `<div class="note-box">${order.notes}</div>` : ""}
              <div style="margin-top: 12px;">
                ${
                  resp.confirmedExit
                    ? `<div class="pill pill--full" style="width:100%;justify-content:center;padding:10px;">✓ Выход подтверждён — ждём вас на объекте</div>`
                    : `<button type="button" class="btn btn--ok btn--full" data-confirm-exit="${order.id}">Подтвердить выход на смену</button>`
                }
              </div>
            `
                : `<div class="address-box address-box--locked">Ожидайте подтверждения от руководителя</div>`
            }
          </article>
        `;
      })
      .join("");

    return `
      <div class="section-header"><h1>Мои смены (${mine.length})</h1></div>
      ${html}
    `;
  }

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

  function bindDynamicEvents() {
    const openOrderBtn = document.getElementById("open-order-modal");
    if (openOrderBtn) {
      openOrderBtn.addEventListener("click", () => {
        document.getElementById("order-modal").classList.add("is-open");
      });
    }

    const openCleanerBtn = document.getElementById("open-cleaner-modal");
    if (openCleanerBtn) {
      openCleanerBtn.addEventListener("click", () => {
        document.getElementById("cleaner-modal").classList.add("is-open");
      });
    }

    // Manager approve / reject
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
        showToast("Клинер утверждён — ему открылся точный адрес");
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

    // Cleaner apply / cancel / confirm exit
    document.querySelectorAll("[data-apply]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const order = db.orders.find((o) => o.id === btn.dataset.apply);
        if (!order) return;
        const exists = order.responses.find((r) => r.cleanerId === activeCleanerId);
        if (!exists) {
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
          showToast("Отлично! Руководитель получил подтверждение выхода");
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
      if (currentTab === "orders") root.innerHTML = renderManagerOrders();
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
        currentTab = currentRole === "manager" ? "orders" : "feed";
        render();
      });
    });

    document.getElementById("active-cleaner-select")?.addEventListener("change", (e) => {
      activeCleanerId = e.target.value;
      render();
    });

    document.getElementById("reset-demo-btn")?.addEventListener("click", () => {
      db = JSON.parse(JSON.stringify(SEED_DATA));
      saveData();
      showToast("Демо-данные сброшены");
      render();
    });

    document.querySelectorAll("[data-close-sheet]").forEach((btn) => {
      btn.addEventListener("click", () => {
        btn.closest(".modal-backdrop").classList.remove("is-open");
      });
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.classList.remove("is-open");
      });
    });

    // New order form
    document.getElementById("new-order-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const newOrder = {
        id: "o" + Date.now(),
        district: fd.get("district").toString().trim(),
        address: fd.get("address").toString().trim(),
        datetime: fd.get("datetime").toString().trim(),
        type: fd.get("type").toString(),
        area: Number(fd.get("area")),
        slots: Number(fd.get("slots")),
        payPerCleaner: Number(fd.get("payPerCleaner")),
        notes: fd.get("notes").toString().trim(),
        status: "open",
        responses: []
      };
      db.orders.unshift(newOrder);
      saveData();
      e.target.reset();
      document.getElementById("order-modal").classList.remove("is-open");
      showToast("Заказ опубликован — клинеры видят его в ленте!");
      render();
    });

    // New cleaner form
    document.getElementById("new-cleaner-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const newCleaner = {
        id: "c" + Date.now(),
        name: fd.get("name").toString().trim(),
        phone: fd.get("phone").toString().trim(),
        source: fd.get("source").toString(),
        level: fd.get("level").toString(),
        shiftsDone: 0,
        rating: 5.0,
        earnedMonth: 0
      };
      db.cleaners.unshift(newCleaner);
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
