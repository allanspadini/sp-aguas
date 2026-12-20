(() => {
  const cfg = window.SP_AGUAS_CONFIG;
  if (!cfg) return;

  // Fallback for <dialog closedby="any"> in browsers without native closedBy support (e.g., Safari)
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

  // Render Featured Combo
  const comboContainer = document.getElementById("featured-combo");
  if (comboContainer && cfg.featuredCombo) {
    const c = cfg.featuredCombo;
    comboContainer.innerHTML = `
      <div>
        <span class="combo-badge">${c.badge}</span>
        <h3>${c.title}</h3>
        <p>${c.subtitle}</p>
      </div>
      <div class="combo-cta">
        <div class="price-old">De ${c.oldPrice}</div>
        <div class="price-now">${c.price}</div>
        <div class="price-sub">${c.installments}</div>
        <button type="button" class="btn btn-primary btn-lg" data-checkout-id="${c.id}" data-checkout-title="${c.title}" data-checkout-url="${c.kiwifyUrl}" style="width:100%">
          Quero o Combo Completo →
        </button>
      </div>
    `;
  }

  // Render 9 Products
  const grid = document.getElementById("catalog-grid");
  if (grid && Array.isArray(cfg.products)) {
    grid.innerHTML = cfg.products
      .map((p) => {
        const itemsHtml = p.highlights.map((h) => `<li>${h}</li>`).join("");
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
                <span>${p.pages} páginas</span>
                <span>${p.maps} Mapas Visuais</span>
                <span>${p.questions} Questões FGV</span>
              </div>
              <ul class="product-list">${itemsHtml}</ul>
              <div class="product-footer">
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
                  Garantir PDF →
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // Category Filtering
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

  // Sample Preview Lightbox (<dialog>)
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

  // Checkout Handling (Kiwify direct link OR waitlist modal while link is empty)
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

  // Close buttons for dialogs
  document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.closest("dialog")?.close();
    });
  });
})();
