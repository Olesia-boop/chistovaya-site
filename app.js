(function () {
  const cfg = window.CHISTOVAYA_CONFIG;

  const OBJECT_LABELS = {
    apartment: "Квартира / новостройка",
    house: "Коттедж / таунхаус",
    commercial: "Коммерция (B2B)"
  };

  const DIFFICULTY_LABELS = {
    standard: "Стандартное загрязнение",
    heavy: "Сложное (цемент, краска, клей)"
  };

  const state = {
    objectType: "apartment",
    area: 65,
    difficulty: "standard",
    windows: 4,
    filmRemoval: false,
    walls: false,
    epoxyGrout: false,
    urgent: false
  };

  function formatRub(value) {
    return Math.round(value / 100) * 100;
  }

  function formatMoney(num) {
    return new Intl.NumberFormat("ru-RU").format(num) + " ₽";
  }

  function hydrateContacts() {
    const { brand } = cfg;
    document.querySelectorAll("[data-phone-display]").forEach((el) => {
      el.textContent = brand.phoneDisplay;
    });
    document.querySelectorAll("[data-phone-href]").forEach((el) => {
      el.setAttribute("href", `tel:${brand.phoneHref}`);
    });
    document.querySelectorAll("[data-tg-href]").forEach((el) => {
      el.setAttribute("href", `https://t.me/${brand.telegramUsername}`);
    });
    document.querySelectorAll("[data-tg-label]").forEach((el) => {
      el.textContent = `@${brand.telegramUsername}`;
    });
    document.querySelectorAll("[data-wa-href]").forEach((el) => {
      el.setAttribute("href", `https://wa.me/${brand.whatsappPhone}`);
    });
    document.querySelectorAll("[data-email-display]").forEach((el) => {
      el.textContent = brand.email;
    });
    document.querySelectorAll("[data-email-href]").forEach((el) => {
      el.setAttribute("href", `mailto:${brand.email}`);
    });
    document.querySelectorAll("[data-work-hours]").forEach((el) => {
      el.textContent = brand.workHours;
    });
    document.querySelectorAll("[data-legal]").forEach((el) => {
      el.textContent = brand.legal;
    });
  }

  function calculateEstimate() {
    const p = cfg.pricing;
    const baseRate = p.baseRatePerSqm[state.objectType];
    const diffMult = p.difficultyMultiplier[state.difficulty];
    const baseCost = state.area * baseRate * diffMult;

    const breakdown = [
      {
        label: `${OBJECT_LABELS[state.objectType]} (${state.area} м²)`,
        amount: formatRub(baseCost)
      }
    ];

    let extrasCost = 0;

    if (state.windows > 0) {
      const winCost = state.windows * p.extras.windowPerLeaf;
      extrasCost += winCost;
      breakdown.push({
        label: `Мойка окон (${state.windows} ств.)`,
        amount: formatRub(winCost)
      });
    }

    if (state.filmRemoval) {
      const filmCost =
        state.windows > 0
          ? state.windows * p.extras.filmRemovalPerLeaf
          : p.extras.filmRemovalFlat;
      extrasCost += filmCost;
      breakdown.push({
        label: "Снятие прикипевшей плёнки",
        amount: formatRub(filmCost)
      });
    }

    if (state.walls) {
      const wallsCost = state.area * p.extras.wallsPerSqm;
      extrasCost += wallsCost;
      breakdown.push({
        label: "Обеспыливание стен/потолков",
        amount: formatRub(wallsCost)
      });
    }

    if (state.epoxyGrout) {
      extrasCost += p.extras.epoxyGroutFlat;
      breakdown.push({
        label: "Очистка эпоксидной затирки",
        amount: p.extras.epoxyGroutFlat
      });
    }

    let subtotal = baseCost + extrasCost;

    if (state.urgent) {
      const urgentFee = subtotal * (p.extras.urgentMultiplier - 1);
      subtotal += urgentFee;
      breakdown.push({
        label: "Срочный выезд / ночная смена (+20%)",
        amount: formatRub(urgentFee)
      });
    }

    const minApplied = subtotal < p.minOrder;
    const low = formatRub(Math.max(subtotal, p.minOrder));
    const high = formatRub(low * (1 + p.rangeSpread));

    // Оценка бригады и времени
    let cleaners = "2 клинера";
    let hours = "4–6 часов";
    if (state.area > 70 && state.area <= 140) {
      cleaners = "3–4 клинера";
      hours = "6–8 часов";
    } else if (state.area > 140 && state.area <= 260) {
      cleaners = "4–6 клинеров";
      hours = "7–9 часов";
    } else if (state.area > 260) {
      cleaners = "от 6 клинеров";
      hours = "1–2 смены";
    }

    return { low, high, minApplied, cleaners, hours, breakdown };
  }

  function renderCalculator() {
    const res = calculateEstimate();
    const priceEl = document.getElementById("calc-price");
    const teamEl = document.getElementById("calc-team");
    const durationEl = document.getElementById("calc-duration");
    const breakdownEl = document.getElementById("calc-breakdown");
    const noteEl = document.getElementById("calc-note");

    if (priceEl) {
      priceEl.textContent = `${formatMoney(res.low)} — ${formatMoney(res.high)}`;
    }
    if (teamEl) teamEl.textContent = res.cleaners;
    if (durationEl) durationEl.textContent = res.hours;
    if (noteEl) {
      noteEl.textContent = res.minApplied
        ? `Применён минимальный заказ (${formatMoney(cfg.pricing.minOrder)}). Точную смету зафиксируем на бесплатном выезде.`
        : "Точную стоимость зафиксируем в договоре после бесплатного выезда на объект.";
    }

    if (breakdownEl) {
      breakdownEl.innerHTML = res.breakdown
        .map(
          (item) =>
            `<li><span>${item.label}</span><strong class="tabular">${formatMoney(item.amount)}</strong></li>`
        )
        .join("");
    }
  }

  function bindCalculator() {
    document.querySelectorAll("[data-object-type]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.objectType = btn.dataset.objectType;
        document.querySelectorAll("[data-object-type]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderCalculator();
      });
    });

    document.querySelectorAll("[data-difficulty]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.difficulty = btn.dataset.difficulty;
        document.querySelectorAll("[data-difficulty]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        renderCalculator();
      });
    });

    const slider = document.getElementById("area-slider");
    const input = document.getElementById("area-input");

    if (slider && input) {
      slider.addEventListener("input", () => {
        state.area = Number(slider.value);
        input.value = state.area;
        renderCalculator();
      });

      input.addEventListener("input", () => {
        const val = Math.max(15, Math.min(1000, Number(input.value) || 15));
        state.area = val;
        slider.value = Math.min(500, val);
        renderCalculator();
      });
    }

    const winVal = document.getElementById("windows-count");
    const winMinus = document.getElementById("windows-minus");
    const winPlus = document.getElementById("windows-plus");

    if (winMinus && winPlus && winVal) {
      winMinus.addEventListener("click", () => {
        state.windows = Math.max(0, state.windows - 1);
        winVal.textContent = state.windows;
        renderCalculator();
      });
      winPlus.addEventListener("click", () => {
        state.windows = Math.min(50, state.windows + 1);
        winVal.textContent = state.windows;
        renderCalculator();
      });
    }

    const checkboxes = [
      ["extra-film", "filmRemoval"],
      ["extra-walls", "walls"],
      ["extra-epoxy", "epoxyGrout"],
      ["extra-urgent", "urgent"]
    ];

    checkboxes.forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("change", () => {
          state[key] = el.checked;
          renderCalculator();
        });
      }
    });

    renderCalculator();
  }

  // Phone input formatting (+7 (XXX) XXX-XX-XX)
  function bindPhoneMasks() {
    document.querySelectorAll('input[type="tel"]').forEach((input) => {
      input.addEventListener("input", () => {
        let digits = input.value.replace(/\D/g, "");
        if (digits.startsWith("8")) digits = "7" + digits.slice(1);
        if (digits.length > 0 && !digits.startsWith("7")) digits = "7" + digits;
        digits = digits.slice(0, 11);

        let formatted = "";
        if (digits.length > 0) formatted += "+7";
        if (digits.length > 1) formatted += " (" + digits.slice(1, 4);
        if (digits.length >= 5) formatted += ") " + digits.slice(4, 7);
        if (digits.length >= 8) formatted += "-" + digits.slice(7, 9);
        if (digits.length >= 10) formatted += "-" + digits.slice(9, 11);

        input.value = formatted;
      });
    });
  }

  // Toast notifications
  let toastTimer = null;
  function showToast(title, body) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.querySelector(".toast__title").textContent = title;
    toast.querySelector(".toast__body").textContent = body;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 5200);
  }

  // Send lead to Telegram Bot API (or demo mode if not configured)
  async function sendLead(payload) {
    const { botToken, chatId } = cfg.telegram;
    const textLines = [
      `🧹 Новая заявка — ${cfg.brand.name} (${cfg.brand.city})`,
      `Источник: ${payload.source}`,
      `Имя: ${payload.name || "Не указано"}`,
      `Телефон: ${payload.phone}`,
      payload.comment ? `Комментарий: ${payload.comment}` : null,
      payload.calcSummary ? `\nРасчёт калькулятора:\n${payload.calcSummary}` : null
    ].filter(Boolean);

    const message = textLines.join("\n");

    // Also save lead to shared localStorage so it immediately appears in /app/ prototype
    try {
      const key = "chistovaya_web_leads_v1";
      const existing = JSON.parse(localStorage.getItem(key) || "[]");
      const now = new Date();
      const timeStr = now.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
      existing.unshift({
        id: "web_" + Date.now(),
        createdAt: `Сегодня, ${timeStr}`,
        source: payload.source,
        name: payload.name || "Клиент с сайта",
        phone: payload.phone,
        type: payload.objectTypeLabel || "Квартира",
        area: payload.area || 0,
        estimate: payload.estimateText || "По оценке",
        suggestedPrice: payload.suggestedPrice || 14500,
        comment: payload.comment || payload.calcSummary || "",
        status: "new"
      });
      localStorage.setItem(key, JSON.stringify(existing.slice(0, 50)));
    } catch (e) {}

    if (!botToken || !chatId) {
      console.info("[Чистовая · Демо-режим заявки]\n" + message);
      return { ok: true, demo: true };
    }

    const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: message
      })
    });

    if (!res.ok) {
      throw new Error("Не удалось отправить заявку в Telegram");
    }
    return { ok: true, demo: false };
  }

  function bindForms() {
    document.querySelectorAll("form[data-lead-form]").forEach((form) => {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const phone = (formData.get("phone") || "").toString().trim();
        const name = (formData.get("name") || "").toString().trim();
        const comment = (formData.get("comment") || "").toString().trim();
        const source = form.dataset.leadSource || "Форма на сайте";

        if (phone.replace(/\D/g, "").length < 11) {
          showToast("Проверьте номер телефона", "Введите корректный российский номер для связи.");
          return;
        }

        let calcSummary = "";
        let estimateText = "";
        let suggestedPrice = 0;
        let objectTypeLabel = "";
        let areaVal = 0;
        if (form.dataset.includeCalc === "true") {
          const est = calculateEstimate();
          estimateText = `${formatMoney(est.low)} — ${formatMoney(est.high)}`;
          suggestedPrice = est.low;
          objectTypeLabel =
            state.objectType === "house"
              ? "Коттедж"
              : state.objectType === "commercial"
              ? "Коммерция"
              : "Квартира";
          areaVal = state.area;
          calcSummary = [
            `• Объект: ${OBJECT_LABELS[state.objectType]}, ${state.area} м²`,
            `• Загрязнение: ${DIFFICULTY_LABELS[state.difficulty]}`,
            `• Окна: ${state.windows} ств.`,
            `• Вилка: ${estimateText}`
          ].join("\n");
        }

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn ? submitBtn.textContent : "";
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Отправляем...";
        }

        try {
          await sendLead({
            name,
            phone,
            comment,
            source,
            calcSummary,
            estimateText,
            suggestedPrice,
            objectTypeLabel,
            area: areaVal
          });
          form.reset();
          closeModal();
          showToast(
            "Заявка принята!",
            "Мы перезвоним в ближайшее время и согласуем удобное время выезда на оценку."
          );
        } catch (err) {
          showToast(
            "Ошибка отправки",
            `Пожалуйста, позвоните нам напрямую: ${cfg.brand.phoneDisplay}`
          );
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
          }
        }
      });
    });
  }

  // Modal & Mobile menu
  const modalBackdrop = document.getElementById("lead-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalSubtitle = document.getElementById("modal-subtitle");
  const modalForm = document.getElementById("modal-form");

  function openModal(title, subtitle, source) {
    if (!modalBackdrop) return;
    if (modalTitle) modalTitle.textContent = title || "Бесплатный выезд на оценку";
    if (modalSubtitle) {
      modalSubtitle.textContent =
        subtitle ||
        "Оставьте номер — руководитель свяжется с вами, ответит на вопросы и согласует время осмотра объекта в Казани.";
    }
    if (modalForm) modalForm.dataset.leadSource = source || "Модальное окно";
    modalBackdrop.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function bindUI() {
    document.querySelectorAll("[data-open-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openModal(btn.dataset.modalTitle, btn.dataset.modalSubtitle, btn.dataset.modalSource);
      });
    });

    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", (e) => {
        if (e.target === modalBackdrop) closeModal();
      });
    }

    const closeBtn = document.getElementById("modal-close");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    // Mobile burger
    const burger = document.getElementById("burger-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    if (burger && mobileMenu) {
      burger.addEventListener("click", () => {
        mobileMenu.classList.toggle("is-open");
      });
      mobileMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => mobileMenu.classList.remove("is-open"));
      });
    }
  }

  // Interactive Before/After comparison slider
  function bindBeforeAfterSlider() {
    const slider = document.getElementById("ba-slider");
    const beforeWrap = document.getElementById("ba-before-wrap");
    const beforeImg = document.getElementById("ba-before-img");
    const divider = document.getElementById("ba-divider");
    if (!slider || !beforeWrap || !beforeImg || !divider) return;

    let pct = 50;
    let dragging = false;

    function syncWidth() {
      beforeImg.style.width = slider.offsetWidth + "px";
    }

    function setPosition(newPct) {
      pct = Math.max(4, Math.min(96, newPct));
      beforeWrap.style.width = pct + "%";
      divider.style.left = pct + "%";
      slider.setAttribute("aria-valuenow", Math.round(pct));
    }

    function updateFromClientX(clientX) {
      const rect = slider.getBoundingClientRect();
      const x = clientX - rect.left;
      setPosition((x / rect.width) * 100);
    }

    slider.addEventListener("pointerdown", (e) => {
      dragging = true;
      slider.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });

    slider.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    });

    slider.addEventListener("pointerup", () => {
      dragging = false;
    });

    slider.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") setPosition(pct - 5);
      if (e.key === "ArrowRight") setPosition(pct + 5);
    });

    window.addEventListener("resize", syncWidth);
    syncWidth();
    setPosition(50);
  }

  // Scroll reveal animation
  function bindReveal() {
    const items = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach((el) => observer.observe(el));
  }

  // Interactive tabs (Included section)
  function bindTabs() {
    document.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.tab;
        document.querySelectorAll("[data-tab]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        document.querySelectorAll("[data-tab-panel]").forEach((panel) => {
          panel.classList.toggle("is-active", panel.dataset.tabPanel === key);
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    hydrateContacts();
    bindCalculator();
    bindPhoneMasks();
    bindForms();
    bindUI();
    bindBeforeAfterSlider();
    bindReveal();
    bindTabs();
  });
})();
