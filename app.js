(() => {
  const cfg = window.SP_AGUAS_CONFIG;
  if (!cfg) return;

  // ---------------------------------------------------------------------------
  // 1. Live Countdown to Exam Date (31/01/2027 08:00 America/Sao_Paulo)
  //    Uses Temporal API + Intl.DurationFormat with conditional temporal-polyfill
  // ---------------------------------------------------------------------------
  async function initCountdown() {
    const el = document.getElementById("exam-countdown");
    if (!el || !cfg.examDate) return;

    try {
      if (typeof Temporal === "undefined") {
        const mod = await import("https://esm.sh/temporal-polyfill");
        globalThis.Temporal = mod.Temporal;
      }
      const tz = cfg.examTimeZone || "America/Sao_Paulo";
      const now = Temporal.Now.zonedDateTimeISO(tz);
      const exam = Temporal.PlainDate.from(cfg.examDate)
        .toPlainDateTime(cfg.examTime || "08:00:00")
        .toZonedDateTime(tz);

      const remaining = now.until(exam, { largestUnit: "day", smallestUnit: "hour" });
      if (remaining.sign <= 0) {
        el.textContent = "Dia da Prova — Boa Prova!";
        return;
      }
      const formatted = remaining.toLocaleString("pt-BR", { style: "long" });
      el.textContent = `Faltam ${formatted}`;
    } catch {
      el.textContent = "Reta Final até 31/01/2027";
    }
  }
  initCountdown();

  // ---------------------------------------------------------------------------
  // 2. Sync Collection Totals (Pages & Questions) from config.js
  // ---------------------------------------------------------------------------
  if (Array.isArray(cfg.products)) {
    const totalPages = cfg.products.reduce((acc, p) => acc + (Number(p.pages) || 0), 0);
    const totalQuestions = cfg.products.reduce((acc, p) => acc + (Number(p.questions) || 0), 0);

    const setTxt = (id, val) => {
      const node = document.getElementById(id);
      if (node) node.textContent = val;
    };
    setTxt("badge-total-pages", String(totalPages));
    setTxt("metric-total-pages", `${totalPages} Págs.`);
    setTxt("hero-total-questions", String(totalQuestions));
    setTxt("metric-total-questions", `${totalQuestions} Questões`);
  }

  // ---------------------------------------------------------------------------
  // 3. Fallback for <dialog closedby="any"> in browsers without native closedBy
  // ---------------------------------------------------------------------------
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = isOutside(e, dialog);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && isOutside(e, dialog)) dialog.close();
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 4. Accessible Tabbed Samples Gallery (hidden="until-found" + beforematch)
  // ---------------------------------------------------------------------------
  document.querySelectorAll("[data-tabs]").forEach((root) => {
    const tablist = root.querySelector('[role="tablist"]');
    const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
    const panels = Array.from(root.querySelectorAll('[role="tabpanel"]'));
    if (!tablist || !tabs.length) return;

    function selectTab(targetTab, moveFocus = false) {
      tabs.forEach((tab) => {
        const selected = tab === targetTab;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
      });
      panels.forEach((panel) => {
        const match = panel.getAttribute("aria-labelledby") === targetTab.id;
        if (match) {
          panel.hidden = false;
        } else {
          panel.hidden = "until-found";
        }
      });
      targetTab.scrollIntoView({ block: "nearest", inline: "nearest", container: "nearest" });
      if (moveFocus) targetTab.focus();
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => selectTab(tab, false));
      tab.addEventListener("keydown", (e) => {
        let next = null;
        if (e.key === "ArrowRight") next = tabs[(idx + 1) % tabs.length];
        else if (e.key === "ArrowLeft") next = tabs[(idx - 1 + tabs.length) % tabs.length];
        else if (e.key === "Home") next = tabs[0];
        else if (e.key === "End") next = tabs[tabs.length - 1];
        if (next) {
          e.preventDefault();
          selectTab(next, true);
        }
      });
    });

    panels.forEach((panel) => {
      panel.addEventListener("beforematch", () => {
        const owner = tabs.find((t) => t.id === panel.getAttribute("aria-labelledby"));
        if (owner) selectTab(owner, false);
      });
    });

    // Scroll-fade fallback when CSS scroll-driven animations are unsupported
    const scroller = root.querySelector(".tablist-scroller");
    if (scroller && !CSS.supports("animation-timeline", "scroll()")) {
      const first = tabs[0];
      const last = tabs[tabs.length - 1];
      const obs = new IntersectionObserver(
        (entries) => {
          for (const { target, intersectionRatio } of entries) {
            scroller.classList.toggle(target === first ? "more-start" : "more-end", intersectionRatio < 1);
          }
        },
        { root: scroller, threshold: 1, rootMargin: "1px" }
      );
      obs.observe(first);
      obs.observe(last);
    }
  });

  // ---------------------------------------------------------------------------
  // 5. Render Featured Combo with Dynamic Emphasis <select>
  // ---------------------------------------------------------------------------
  const vol00 = (cfg.products || []).find((p) => p.code === "00");
  const specificProducts = (cfg.products || []).filter((p) => p.code !== "00");
  const comboContainer = document.getElementById("featured-combo");

  if (comboContainer && cfg.featuredCombo && specificProducts.length) {
    const c = cfg.featuredCombo;
    const defaultCode = c.defaultEmphasisCode || specificProducts[0].code;
    const optionsHtml = specificProducts
      .map((p) => {
        const sel = p.code === defaultCode ? " selected" : "";
        return `<option value="${p.code}"${sel}>Vol. 00 + Vol. ${p.code} — ${p.title} (${p.vagas})</option>`;
      })
      .join("");

    comboContainer.innerHTML = `
      <div>
        <span class="combo-badge">${c.badge}</span>
        <h3>${c.title}</h3>
        <p>${c.subtitle}</p>
        <div class="combo-picker-wrap">
          <label for="combo-emphasis-select" class="combo-picker-label">Escolha sua ênfase específica no Combo:</label>
          <select id="combo-emphasis-select" name="combo_emphasis" class="combo-select">
            ${optionsHtml}
          </select>
          <div id="combo-summary-meta" class="combo-summary-meta"></div>
        </div>
      </div>
      <div class="combo-cta">
        <div class="price-old">De ${c.oldPrice}</div>
        <div class="price-now">${c.price}</div>
        <div class="price-sub">${c.installments}</div>
        <button type="button" id="combo-checkout-btn" class="btn btn-primary btn-lg" data-checkout-id="${c.id}" style="width:100%">
          Quero meu Combo Completo →
        </button>
        <div class="combo-guarantee-mini">✓ Acesso imediato (2 PDFs + videoaulas bônus) • 7 dias de garantia</div>
      </div>
    `;

    const selectEl = document.getElementById("combo-emphasis-select");
    const comboBtn = document.getElementById("combo-checkout-btn");
    const metaEl = document.getElementById("combo-summary-meta");

    function syncComboSelection() {
      const chosen = specificProducts.find((p) => p.code === selectEl.value) || specificProducts[0];
      const totalP = (vol00?.pages || 0) + (chosen.pages || 0);
      const totalQ = (vol00?.questions || 0) + (chosen.questions || 0);
      const totalM = (vol00?.maps || 0) + (chosen.maps || 0);
      const totalD = (vol00?.discursivas || 3) + (chosen.discursivas || 3);

      comboBtn.dataset.checkoutId = `combo-00-${chosen.code}`;
      comboBtn.dataset.checkoutTitle = `Combo Aprovação (Vol. 00 + Vol. ${chosen.code} — ${chosen.title})`;
      comboBtn.dataset.checkoutUrl = (chosen.comboKiwifyUrl || c.kiwifyUrl || "").trim();
      comboBtn.textContent = `Garantir Combo Vol. 00 + ${chosen.code} →`;

      metaEl.innerHTML = `
        <span>📘 <strong>${totalP} págs.</strong> no total</span>
        <span>🎯 <strong>${totalQ} questões FGV</strong> (A–E)</span>
        <span>⚡ <strong>${totalM} Mapas</strong></span>
        <span>✍️ <strong>${totalD} Discursivas</strong> c/ Espelho</span>
      `;
    }

    selectEl.addEventListener("change", syncComboSelection);
    syncComboSelection();
  }

  // ---------------------------------------------------------------------------
  // 6. Render 9 Products (Dual CTA on Specific Volumes: Combo Primary + Single)
  // ---------------------------------------------------------------------------
  const grid = document.getElementById("catalog-grid");
  if (grid && Array.isArray(cfg.products)) {
    const comboPrice = cfg.featuredCombo?.price || "R$ 89,90";
    const fallbackComboUrl = (cfg.featuredCombo?.kiwifyUrl || "").trim();

    grid.innerHTML = cfg.products
      .map((p) => {
        const itemsHtml = p.highlights.map((h) => `<li>${h}</li>`).join("");
        const isCommon = p.code === "00";
        const resolvedComboUrl = (p.comboKiwifyUrl || fallbackComboUrl || "").trim();

        const actionsHtml = isCommon
          ? `
            <div class="product-actions-stack">
              <div class="product-price-row">
                <div class="product-price">
                  <span class="old">${p.oldPrice}</span>
                  <span class="current">${p.price}</span>
                </div>
                <button
                  type="button"
                  class="btn btn-primary btn-sm"
                  data-checkout-id="vol-${p.code}"
                  data-checkout-title="Vol. ${p.code} — ${p.title}"
                  data-checkout-url="${p.kiwifyUrl}"
                >
                  Garantir Vol. 00 →
                </button>
              </div>
              <a href="#featured-combo" class="btn btn-outline btn-sm" style="width:100%;">
                ⚡ Ou leve no Combo c/ sua Ênfase (${comboPrice}) ↑
              </a>
            </div>
          `
          : `
            <div class="product-actions-stack">
              <button
                type="button"
                class="btn btn-primary btn-sm"
                style="width:100%;"
                data-checkout-id="combo-00-${p.code}"
                data-checkout-title="Combo Aprovação (Vol. 00 + Vol. ${p.code} — ${p.title})"
                data-checkout-url="${resolvedComboUrl}"
              >
                ⚡ Levar no Combo c/ Vol. 00 — ${comboPrice}
              </button>
              <div class="product-single-row">
                <span class="single-price-label">Só esta ênfase: <s>${p.oldPrice}</s> <strong>${p.price}</strong></span>
                <button
                  type="button"
                  class="btn btn-outline btn-sm"
                  data-checkout-id="vol-${p.code}"
                  data-checkout-title="Vol. ${p.code} — ${p.title} (Avulso)"
                  data-checkout-url="${p.kiwifyUrl}"
                >
                  Só Vol. ${p.code}
                </button>
              </div>
            </div>
          `;

        return `
          <article class="product-card" data-category="${p.category}">
            <div class="product-top">
              <img
                class="product-cover"
                src="${p.cover}"
                alt="Capa da Apostila Volume ${p.code} — ${p.title}"
                loading="lazy"
                width="108"
                height="153"
              >
              <div>
                <span class="product-role">Vol. ${p.code} • ${p.roleLabel}</span>
                <h3 class="product-title">${p.title}</h3>
                <div class="product-pills">
                  <span class="pill">${p.vagas}</span>
                  <span class="pill pill-green">${p.salary}</span>
                </div>
              </div>
            </div>
            <div class="product-body">
              <div class="product-stats">
                <span>${p.pages} págs.</span>
                <span>${p.questions} Questões</span>
                <span>${p.maps} Mapas</span>
                <span>${p.discursivas || 3} Disc.</span>
              </div>
              <ul class="product-list">${itemsHtml}</ul>
              ${actionsHtml}
            </div>
          </article>
        `;
      })
      .join("");
  }

  // ---------------------------------------------------------------------------
  // 7. Category Filtering
  // ---------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      document.querySelectorAll(".product-card").forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.hidden = !match;
      });
    });
  });

  // ---------------------------------------------------------------------------
  // 8. Sample Preview Lightbox (<dialog>)
  // ---------------------------------------------------------------------------
  const previewDialog = document.getElementById("sample-dialog");
  const previewTitle = document.getElementById("sample-dialog-title");
  const previewImg = document.getElementById("sample-dialog-img");
  const previewCaption = document.getElementById("sample-dialog-caption");

  document.querySelectorAll("[data-sample-src]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      if (!previewDialog) return;
      previewTitle.textContent = trigger.dataset.sampleTitle || "Amostra da Apostila";
      previewImg.src = trigger.dataset.sampleSrc;
      previewImg.alt = trigger.dataset.sampleTitle || "Página de amostra";
      previewCaption.textContent = trigger.dataset.sampleCaption || "";
      previewDialog.showModal();
    });
  });

  // ---------------------------------------------------------------------------
  // 9. Floating Help Button & Checkout Handling (Kiwify direct OR waitlist modal)
  // ---------------------------------------------------------------------------
  const helpBtn = document.getElementById("floating-help-btn");
  if (helpBtn) {
    const supportUrl = (cfg.whatsappSupport || cfg.instagramLuciana || "").trim();
    if (supportUrl) helpBtn.href = supportUrl;
  }

  const waitlistDialog = document.getElementById("checkout-dialog");
  const waitlistTitle = document.getElementById("checkout-dialog-title");
  const waitlistProduct = document.getElementById("checkout-dialog-product");
  const waitlistIgLink = document.getElementById("checkout-dialog-ig");

  if (waitlistIgLink) {
    waitlistIgLink.href = cfg.instagramLuciana;
  }

  document.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-checkout-id]");
    if (!btn) return;
    const url = (btn.dataset.checkoutUrl || "").trim();
    const title = btn.dataset.checkoutTitle || "Apostila SP-ÁGUAS";

    if (url && /^https?:\/\//i.test(url)) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    if (waitlistDialog) {
      waitlistTitle.textContent = "Checkout Kiwify em liberação";
      waitlistProduct.textContent = title;
      waitlistDialog.showModal();
    }
  });

  document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.closest("dialog")?.close();
    });
  });
})();
