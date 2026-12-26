/* ==========================================================================
   Master Pares — interactions
   Vanilla JS, no dependencies. Everything still reads fine without JS;
   this layer adds navigation, menu filtering, the lightbox, and live status.
   ========================================================================== */
(function () {
  "use strict";

  const html = document.documentElement;
  const header = document.querySelector(".site-header");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  /* ---------- Reveal-on-scroll (set up first so content never stays hidden) ---------- */
  const revealItems = $$(".reveal");

  if (revealItems.length) {
    if ("IntersectionObserver" in window && !prefersReducedMotion.matches) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -7% 0px", threshold: 0.08 }
      );

      revealItems.forEach((item) => revealObserver.observe(item));
    } else {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    }
  }

  /* ---------- Footer year ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Header state + active section link ---------- */
  const navSectionLinks = $$(".primary-nav a");
  const navSections = navSectionLinks
    .map((link) => {
      const id = link.getAttribute("href");
      return id && id.startsWith("#") ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  let scrollTicking = false;

  function updateOnScroll() {
    const y = window.scrollY || window.pageYOffset || 0;

    if (header) header.classList.toggle("is-scrolled", y > 8);

    if (navSections.length && navSectionLinks.length) {
      const headerHeight = header ? header.offsetHeight : 0;
      const probe = y + headerHeight + Math.min(window.innerHeight * 0.28, 220);
      let current = null;

      navSections.forEach((section) => {
        const top = section.getBoundingClientRect().top + y;
        if (top <= probe) current = section;
      });

      navSectionLinks.forEach((link) => {
        const isActive = !!current && link.getAttribute("href") === "#" + current.id;
        link.classList.toggle("is-active", isActive);
        if (isActive) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }

    scrollTicking = false;
  }

  function requestScrollUpdate() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateOnScroll);
  }

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate);
  updateOnScroll();

  /* ---------- Mobile navigation (native <dialog>) ---------- */
  const mobileNav = $("#mobile-nav");
  const openNavButton = $("[data-open-nav]");
  const closeNavButton = $("[data-close-nav]");
  const mobileNavLinks = mobileNav ? $$("[data-nav-link]", mobileNav) : [];

  function lockPage() {
    html.classList.add("is-locked");
  }

  function unlockPage() {
    html.classList.remove("is-locked");
  }

  function openDialog(dialog, focusTarget) {
    if (!dialog) return;
    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
    lockPage();
    if (focusTarget) {
      window.setTimeout(() => focusTarget.focus(), 30);
    }
  }

  function closeDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.close === "function") {
      if (dialog.open) dialog.close();
    } else {
      dialog.removeAttribute("open");
      unlockPage();
    }
  }

  function openMobileNav() {
    if (!mobileNav) return;
    openDialog(mobileNav, closeNavButton);
    if (openNavButton) openNavButton.setAttribute("aria-expanded", "true");
  }

  function closeMobileNav() {
    if (!mobileNav) return;
    closeDialog(mobileNav);
    if (openNavButton) openNavButton.setAttribute("aria-expanded", "false");
    unlockPage();
  }

  if (openNavButton && mobileNav) {
    openNavButton.addEventListener("click", openMobileNav);
  }

  if (closeNavButton && mobileNav) {
    closeNavButton.addEventListener("click", closeMobileNav);
  }

  if (mobileNav) {
    mobileNav.addEventListener("close", () => {
      unlockPage();
      if (openNavButton) openNavButton.setAttribute("aria-expanded", "false");
    });

    // Native Esc / cancel also unlocks the page if the dialog is dismissed early.
    mobileNav.addEventListener("cancel", () => {
      window.setTimeout(() => {
        if (!mobileNav.open) unlockPage();
      }, 0);
    });

    // Close after choosing a destination, then let the anchor do its normal job.
    function dismissMobileNav() {
      if (openNavButton) openNavButton.setAttribute("aria-expanded", "false");
      unlockPage();
      if (typeof mobileNav.close === "function") {
        if (mobileNav.open) mobileNav.close();
      } else {
        mobileNav.removeAttribute("open");
      }
    }

    mobileNavLinks.forEach((link) => {
      link.addEventListener("click", dismissMobileNav);
    });

    // External links open in a new tab; close the drawer so it isn't left open underneath.
    mobileNav.addEventListener("click", (event) => {
      const link = event.target.closest ? event.target.closest("a[href]") : null;
      if (!link || !mobileNav.contains(link)) return;
      const href = link.getAttribute("href") || "";
      if (link.target === "_blank" || /^https?:/i.test(href)) {
        dismissMobileNav();
      }
    });
  }

  window.addEventListener("resize", () => {
    if (mobileNav && mobileNav.open && window.innerWidth > 1000) {
      closeMobileNav();
    }
  });

  /* ---------- Menu category filtering ---------- */
  const filterButtons = $$(".filter");
  const menuGroups = $$(".menu-group");
  const menuCount = $("#menu-count");
  const menuPanel = $(".menu-panel");

  function applyMenuFilter(filter) {
    let visibleItems = 0;

    menuGroups.forEach((group) => {
      const shouldShow = filter === "all" || group.dataset.category === filter;
      group.hidden = !shouldShow;
      if (shouldShow) {
        visibleItems += $$(".menu-item", group).length;
      }
    });

    if (menuCount) {
      menuCount.textContent = visibleItems + (visibleItems === 1 ? " item" : " items");
    }
  }

  if (filterButtons.length && menuGroups.length) {
    const initialFilter = filterButtons.find(
      (button) => button.getAttribute("aria-pressed") === "true"
    );
    applyMenuFilter((initialFilter && initialFilter.dataset.filter) || "all");

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset.filter || "all";

        // If the user is deep in the menu and taps a sticky filter on desktop,
        // bring them back to the top of the list instead of leaving them mid-group.
        let returnTo = null;
        if (menuPanel && header && window.innerWidth > 1000) {
          const panelTop = menuPanel.getBoundingClientRect().top + window.scrollY;
          if (window.scrollY > panelTop + 120) {
            returnTo = Math.max(panelTop - header.offsetHeight - 18, 0);
          }
        }

        filterButtons.forEach((other) => {
          other.setAttribute("aria-pressed", other === button ? "true" : "false");
        });
        applyMenuFilter(filter);

        if (returnTo !== null) {
          window.scrollTo({
            top: returnTo,
            behavior: prefersReducedMotion.matches ? "auto" : "smooth",
          });
        }
      });
    });
  }

  /* ---------- Gallery lightbox ---------- */
  const galleryButtons = $$(".gallery-item");
  const lightbox = $("#lightbox");
  const lightboxImage = $("#lightbox-img");
  const lightboxCaption = $("#lightbox-caption");
  const lightboxCounter = $("#lightbox-counter");
  const lightboxClose = $("[data-lightbox-close]");
  const lightboxPrev = $("[data-lightbox-prev]");
  const lightboxNext = $("[data-lightbox-next]");
  let activeGalleryIndex = 0;

  function renderLightbox(index) {
    if (!galleryButtons.length) return;
    const total = galleryButtons.length;
    activeGalleryIndex = ((index % total) + total) % total;

    const trigger = galleryButtons[activeGalleryIndex];
    const sourceImage = $("img", trigger);
    if (!sourceImage || !lightboxImage) return;

    lightboxImage.src = sourceImage.currentSrc || sourceImage.src;
    lightboxImage.alt = sourceImage.alt || "";
    lightboxImage.width = sourceImage.naturalWidth || sourceImage.width || 1200;
    lightboxImage.height = sourceImage.naturalHeight || sourceImage.height || 1200;

    if (lightboxCaption) {
      const customCaption = trigger.getAttribute("data-caption");
      if (customCaption) {
        lightboxCaption.textContent = customCaption;
      } else {
        const label = (trigger.getAttribute("aria-label") || "").replace(
          /\s*—\s*view larger photo\.?$/i,
          ""
        );
        lightboxCaption.textContent = label;
      }
    }
    if (lightboxCounter) {
      lightboxCounter.textContent = String(activeGalleryIndex + 1) + " / " + String(total);
    }
  }

  function openLightbox(index) {
    if (!lightbox) return;
    renderLightbox(index);
    openDialog(lightbox);
  }

  function closeLightbox() {
    if (!lightbox) return;
    closeDialog(lightbox);
    unlockPage();
  }

  if (lightbox && lightboxImage) {
    galleryButtons.forEach((button, index) => {
      button.addEventListener("click", () => openLightbox(index));
    });

    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener("click", () => renderLightbox(activeGalleryIndex - 1));
    if (lightboxNext) lightboxNext.addEventListener("click", () => renderLightbox(activeGalleryIndex + 1));

    lightbox.addEventListener("close", unlockPage);

    // Click the dim backdrop (outside the dialog) to dismiss.
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    lightbox.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        renderLightbox(activeGalleryIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        renderLightbox(activeGalleryIndex + 1);
      }
    });
  }

  /* ---------- "Open now" status (Asia/Manila, daily 10:00–21:00) ---------- */
  const statusChip = $("#status-chip");
  const statusText = $("#status-text");
  const OPEN_MINUTES = 10 * 60;
  const CLOSE_MINUTES = 21 * 60;

  function updateOpenStatus() {
    if (!statusChip || !statusText) return;

    let hour = 0;
    let minute = 0;

    try {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Manila",
        hour: "numeric",
        minute: "numeric",
        hourCycle: "h23",
      }).formatToParts(new Date());

      parts.forEach((part) => {
        if (part.type === "hour") hour = Number(part.value) % 24;
        if (part.type === "minute") minute = Number(part.value);
      });
    } catch (error) {
      // Keep the static fallback copy if Intl/time zones are unavailable.
      return;
    }

    const nowMinutes = hour * 60 + minute;
    const isOpen = nowMinutes >= OPEN_MINUTES && nowMinutes < CLOSE_MINUTES;

    let message;
    if (isOpen) {
      message = "Open now · until 9:00 PM";
    } else if (nowMinutes < OPEN_MINUTES) {
      message = "Closed now · opens at 10:00 AM";
    } else {
      message = "Closed now · opens tomorrow at 10:00 AM";
    }

    statusText.textContent = message;
    statusChip.classList.toggle("is-open", isOpen);
    statusChip.classList.toggle("is-closed", !isOpen);
  }

  updateOpenStatus();
  window.setInterval(updateOpenStatus, 60000);
})();
