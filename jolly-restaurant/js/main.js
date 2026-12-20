/**
 * Jolly Bar & Restaurant — Main Interactive Script
 * ---------------------------------------------------------------------------
 * Handles:
 *  1. Opening logo animation cleanup
 *  2. Transparent header scroll state
 *  3. Accessible full-screen mobile navigation
 *  4. Business details, verified phone links, hours fallback & reviews
 *  5. Menu search, dietary filters, category filters & grouped card grid
 *  6. Lightweight IntersectionObserver scroll reveals
 */

(function () {
  "use strict";

  document.documentElement.classList.add("js-enabled");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Opening Logo Veil Cleanup
     ------------------------------------------------------------------------ */
  function initIntroVeil() {
    const veil = document.getElementById("intro-veil");
    if (!veil) return;

    if (prefersReducedMotion) {
      veil.remove();
      return;
    }

    window.setTimeout(() => {
      veil.remove();
    }, 1300);
  }

  /* ------------------------------------------------------------------------
     2. Header Scroll Transition
     ------------------------------------------------------------------------ */
  function initHeaderScroll() {
    const header = document.getElementById("site-header");
    if (!header) return;

    function updateHeaderState() {
      header.classList.toggle("is-scrolled", window.scrollY > 40);
    }

    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
  }

  /* ------------------------------------------------------------------------
     3. Accessible Full-Screen Mobile Navigation
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    const toggleBtn = document.getElementById("menu-toggle");
    const closeBtn = document.getElementById("menu-close");
    const mobileMenu = document.getElementById("mobile-menu");
    if (!toggleBtn || !closeBtn || !mobileMenu) return;

    const menuLinks = Array.from(mobileMenu.querySelectorAll(".mobile-menu__link"));
    let closeTimer = null;

    function getFocusableElements() {
      return Array.from(
        mobileMenu.querySelectorAll("button, a[href], [tabindex]:not([tabindex='-1'])")
      );
    }

    function openMenu() {
      if (closeTimer) {
        window.clearTimeout(closeTimer);
        closeTimer = null;
      }

      mobileMenu.hidden = false;
      mobileMenu.setAttribute("aria-hidden", "false");
      toggleBtn.setAttribute("aria-expanded", "true");
      document.body.classList.add("menu-open");

      window.requestAnimationFrame(() => {
        mobileMenu.classList.add("is-open");
        closeBtn.focus();
      });
    }

    function closeMenu(options = { restoreFocus: true }) {
      mobileMenu.classList.remove("is-open");
      mobileMenu.setAttribute("aria-hidden", "true");
      toggleBtn.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");

      const delay = prefersReducedMotion ? 0 : 320;
      closeTimer = window.setTimeout(() => {
        mobileMenu.hidden = true;
      }, delay);

      if (options.restoreFocus) {
        toggleBtn.focus();
      }
    }

    toggleBtn.addEventListener("click", openMenu);
    closeBtn.addEventListener("click", () => closeMenu({ restoreFocus: true }));

    menuLinks.forEach((link) => {
      link.addEventListener("click", () => {
        closeMenu({ restoreFocus: false });
      });
    });

    document.addEventListener("keydown", (event) => {
      if (!mobileMenu.classList.contains("is-open")) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu({ restoreFocus: true });
        return;
      }

      if (event.key === "Tab") {
        const focusable = getFocusableElements();
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Hydrate Official Business Details, Hours, Phone & Reviews
     ------------------------------------------------------------------------ */
  function createElement(tag, className, textContent) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof textContent === "string") el.textContent = textContent;
    return el;
  }

  function hydrateBusinessDetails() {
    if (typeof BUSINESS_DATA === "undefined") return;

    const directionsLinks = document.querySelectorAll("[data-directions-link]");
    directionsLinks.forEach((link) => {
      if (BUSINESS_DATA.maps && BUSINESS_DATA.maps.directionsUrl) {
        link.href = BUSINESS_DATA.maps.directionsUrl;
      }
    });

    const reviewsLink = document.getElementById("google-reviews-link");
    if (reviewsLink && BUSINESS_DATA.maps && BUSINESS_DATA.maps.placeSearchUrl) {
      reviewsLink.href = BUSINESS_DATA.maps.placeSearchUrl;
    }

    const mapFrame = document.getElementById("google-map-embed");
    if (mapFrame && BUSINESS_DATA.maps && BUSINESS_DATA.maps.embedUrl) {
      mapFrame.src = BUSINESS_DATA.maps.embedUrl;
    }

    const addressEl = document.getElementById("business-address");
    if (addressEl && BUSINESS_DATA.address && BUSINESS_DATA.address.full) {
      addressEl.textContent = BUSINESS_DATA.address.full;
    }

    const aboutHeading = document.getElementById("about-heading");
    const aboutCopy = document.getElementById("about-copy");
    if (BUSINESS_DATA.about) {
      if (aboutHeading && BUSINESS_DATA.about.heading) {
        aboutHeading.textContent = BUSINESS_DATA.about.heading;
      }
      if (aboutCopy && Array.isArray(BUSINESS_DATA.about.paragraphs)) {
        aboutCopy.innerHTML = "";
        BUSINESS_DATA.about.paragraphs.forEach((para) => {
          aboutCopy.appendChild(createElement("p", "", para));
        });
      }
    }

    // Sync Phone Number Links
    const phone = (BUSINESS_DATA.phone || "").trim();
    const telHref = BUSINESS_DATA.telHref || `tel:${phone.replace(/[^+\d]/g, "")}`;
    if (phone) {
      const phoneTextEl = document.getElementById("business-phone-text");
      if (phoneTextEl) {
        phoneTextEl.innerHTML = "";
        const anchor = createElement("a", "text-link", phone);
        anchor.href = telHref;
        phoneTextEl.appendChild(anchor);
      }

      const footerPhoneEl = document.getElementById("footer-phone");
      if (footerPhoneEl) {
        footerPhoneEl.innerHTML = "Mobile: ";
        const anchor = createElement("a", "text-link", phone);
        anchor.href = telHref;
        footerPhoneEl.appendChild(anchor);
      }

      const mobileMenuPhone = document.getElementById("mobile-menu-phone");
      if (mobileMenuPhone) {
        mobileMenuPhone.href = telHref;
        const label = mobileMenuPhone.querySelector("span");
        if (label) label.textContent = phone;
      }

      ["contact-call-btn", "mobile-call-btn"].forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.tagName === "A") {
          el.href = telHref;
        }
      });
    }

    // Opening Hours (only render daily list once owner confirms exact timings)
    const hoursContent = document.getElementById("hours-content");
    if (hoursContent) {
      if (BUSINESS_DATA.hoursConfirmed && Array.isArray(BUSINESS_DATA.openingHours) && BUSINESS_DATA.openingHours.length > 0) {
        const list = createElement("dl", "hours-list");
        BUSINESS_DATA.openingHours.forEach((entry) => {
          const row = createElement("div", "hours-list__row");
          row.appendChild(createElement("dt", "", entry.day));
          row.appendChild(createElement("dd", "", entry.hours));
          list.appendChild(row);
        });
        hoursContent.innerHTML = "";
        hoursContent.appendChild(list);
      } else {
        hoursContent.innerHTML = "";
        const msg = createElement("p", "hours-fallback");
        msg.textContent = `${BUSINESS_DATA.fallbackHoursMessage || "Call us to confirm today\u2019s opening hours."} `;
        if (phone) {
          const callLink = createElement("a", "text-link", phone);
          callLink.href = telHref;
          msg.appendChild(callLink);
        }
        hoursContent.appendChild(msg);
      }
    }

    // Verified Google Reviews
    const reviewsContainer = document.getElementById("reviews-container");
    if (reviewsContainer && Array.isArray(BUSINESS_DATA.reviews) && BUSINESS_DATA.reviews.length > 0) {
      const existingAction = reviewsContainer.querySelector(".reviews-panel__action");
      const list = createElement("div", "reviews-list");

      BUSINESS_DATA.reviews.forEach((review) => {
        const item = createElement("article", "review-item");
        const ratingValue = Math.max(1, Math.min(5, Number(review.rating) || 5));
        const stars = "\u2605".repeat(ratingValue) + "\u2606".repeat(5 - ratingValue);

        const ratingEl = createElement("p", "review-item__rating", stars);
        ratingEl.setAttribute("aria-label", `${ratingValue} out of 5 stars`);

        const quoteEl = createElement("p", "review-item__quote", review.text || "");
        const authorEl = createElement(
          "p",
          "review-item__author",
          `${review.author || "Guest"} \u2014 Google Review`
        );

        item.append(ratingEl, quoteEl, authorEl);
        list.appendChild(item);
      });

      reviewsContainer.innerHTML = "";
      reviewsContainer.appendChild(list);
      if (existingAction) {
        reviewsContainer.appendChild(existingAction);
      }
    }

    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /* ------------------------------------------------------------------------
     5. Food Menu Rendering, Search & Combined Filters
     ------------------------------------------------------------------------ */
  function getDietaryLabel(dietary) {
    if (dietary === "veg") return "Veg";
    if (dietary === "egg") return "Egg";
    return "Non-Veg";
  }

  function buildMenuCard(item) {
    const card = createElement("article", "menu-card menu-card--compact");
    card.dataset.dietary = item.dietary;
    card.dataset.category = item.categoryGroup;

    const meta = createElement("div", "menu-card__meta");
    const dietWrap = createElement("div", "menu-card__diet");

    const markClass =
      item.dietary === "veg"
        ? "diet-mark--veg"
        : item.dietary === "egg"
          ? "diet-mark--egg"
          : "diet-mark--non-veg";

    const dietMark = createElement("span", `diet-mark ${markClass}`);
    dietMark.setAttribute("role", "img");
    dietMark.setAttribute("aria-label", getDietaryLabel(item.dietary));

    const categoryBadge = createElement("span", "", item.category);
    dietWrap.append(dietMark, categoryBadge);

    const priceText = `\u20B9${item.price}`;
    const priceEl = createElement("span", "menu-card__price", priceText);

    meta.append(dietWrap, priceEl);

    const displayName = item.quantity && !item.name.includes(item.quantity)
      ? `${item.name} (${item.quantity})`
      : item.name;
    const title = createElement("h4", "menu-card__title", displayName);

    card.append(meta, title);
    return card;
  }

  function initMenu() {
    const sectionsContainer = document.getElementById("menu-sections");
    const countEl = document.getElementById("menu-total-count");
    const searchInput = document.getElementById("menu-search-input");
    const clearBtn = document.getElementById("menu-search-clear");
    const dietaryButtons = Array.from(document.querySelectorAll(".filter-btn[data-dietary]"));
    const categoryButtons = Array.from(document.querySelectorAll(".category-btn[data-category]"));

    if (!sectionsContainer || typeof MENU_ITEMS === "undefined") return;

    const state = {
      dietary: "all",
      category: "all",
      query: ""
    };

    function resetAllFilters() {
      state.dietary = "all";
      state.category = "all";
      state.query = "";

      if (searchInput) searchInput.value = "";
      if (clearBtn) clearBtn.hidden = true;

      dietaryButtons.forEach((btn) => {
        const active = btn.dataset.dietary === "all";
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      categoryButtons.forEach((btn) => {
        const active = btn.dataset.category === "all";
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      renderMenu(true);
    }

    function renderMenu(skipTransition = false) {
      const normalizedQuery = state.query.trim().toLowerCase();

      const filtered = MENU_ITEMS.filter((item) => {
        const matchesDietary = state.dietary === "all" || item.dietary === state.dietary;
        const matchesCategory = state.category === "all" || item.categoryGroup === state.category;
        const matchesQuery =
          normalizedQuery === "" ||
          item.name.toLowerCase().includes(normalizedQuery) ||
          item.category.toLowerCase().includes(normalizedQuery);
        return matchesDietary && matchesCategory && matchesQuery;
      });

      const draw = () => {
        sectionsContainer.innerHTML = "";
        if (countEl) {
          countEl.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "dish" : "dishes"}`;
        }

        if (filtered.length === 0) {
          const empty = createElement("div", "menu-empty");
          empty.appendChild(createElement("p", "", "No matching dishes found for the selected search or filter."));
          const resetBtn = createElement("button", "btn btn--outline", "Show All Dishes");
          resetBtn.type = "button";
          resetBtn.addEventListener("click", resetAllFilters);
          empty.appendChild(resetBtn);
          sectionsContainer.appendChild(empty);
          return;
        }

        const categoryOrder =
          typeof MENU_CONFIG !== "undefined" && Array.isArray(MENU_CONFIG.categories)
            ? MENU_CONFIG.categories
            : Array.from(new Set(filtered.map((item) => item.category)));

        const fragment = document.createDocumentFragment();

        categoryOrder.forEach((categoryName) => {
          const itemsInCategory = filtered.filter((item) => item.category === categoryName);
          if (itemsInCategory.length === 0) return;

          const group = createElement("div", "menu-group");
          const groupHeader = createElement("div", "menu-group__header");
          groupHeader.appendChild(createElement("h3", "menu-group__title", categoryName));
          groupHeader.appendChild(
            createElement(
              "span",
              "menu-group__count",
              `${itemsInCategory.length} ${itemsInCategory.length === 1 ? "item" : "items"}`
            )
          );
          group.appendChild(groupHeader);

          const grid = createElement("div", "menu-grid menu-grid--compact");
          itemsInCategory.forEach((item) => {
            grid.appendChild(buildMenuCard(item));
          });
          group.appendChild(grid);

          fragment.appendChild(group);
        });

        sectionsContainer.appendChild(fragment);
      };

      if (skipTransition || prefersReducedMotion) {
        draw();
        return;
      }

      sectionsContainer.classList.add("is-filtering");
      window.setTimeout(() => {
        draw();
        window.requestAnimationFrame(() => {
          sectionsContainer.classList.remove("is-filtering");
        });
      }, 150);
    }

    renderMenu(true);

    dietaryButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextDietary = btn.dataset.dietary || "all";
        if (state.dietary === nextDietary) return;

        state.dietary = nextDietary;
        dietaryButtons.forEach((other) => {
          const active = other === btn;
          other.classList.toggle("is-active", active);
          other.setAttribute("aria-pressed", String(active));
        });
        renderMenu(false);
      });
    });

    categoryButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextCategory = btn.dataset.category || "all";
        if (state.category === nextCategory) return;

        state.category = nextCategory;
        categoryButtons.forEach((other) => {
          const active = other === btn;
          other.classList.toggle("is-active", active);
          other.setAttribute("aria-pressed", String(active));
        });
        renderMenu(false);
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.query = searchInput.value;
        if (clearBtn) {
          clearBtn.hidden = state.query.trim() === "";
        }
        renderMenu(true);
      });
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener("click", () => {
        searchInput.value = "";
        state.query = "";
        clearBtn.hidden = true;
        renderMenu(true);
        searchInput.focus();
      });
    }
  }

  /* ------------------------------------------------------------------------
     6. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const revealEls = Array.from(document.querySelectorAll(".reveal"));
    if (revealEls.length === 0) return;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      revealEls.forEach((el) => el.classList.add("is-visible"));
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
      {
        threshold: 0.12,
        rootMargin: "0px 0px -36px 0px"
      }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Initialize Application
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initIntroVeil();
    initHeaderScroll();
    initMobileMenu();
    hydrateBusinessDetails();
    initMenu();
    initScrollReveal();
  });
})();
