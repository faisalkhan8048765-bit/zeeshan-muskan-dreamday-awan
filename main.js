/* ==========================================================================
   DreamDay — Interactive Scripts (Zeeshan Awan & Muskan Awan)
   ========================================================================== */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    initStickyHeader();
    initMobileDrawer();
    initThemeToggle();
    initRtlToggle();
    initScrollTop();
    initScrollReveal();
    initServiceCardTouch();
    initTestimonialSlider();
    initGalleryLightbox();
    initNewsletterForm();
    initContactForm();
    initFaqAccordion();
    initWeddingMusic();
  });

  /* 1. Sticky Header */
  function initStickyHeader() {
    var header = document.querySelector(".cs_site_header_style_1");
    if (!header) return;

    function onScroll() {
      if (window.scrollY > 36) {
        header.classList.add("cs_sticky_active");
      } else {
        header.classList.remove("cs_sticky_active");
      }
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* 2. Mobile Navigation Drawer */
  function initMobileDrawer() {
    var toggleBtn = document.querySelector(".cs_menu_toggle");
    var drawer = document.querySelector(".cs_mobile_drawer");
    var closeBtn = document.querySelector(".cs_drawer_close");
    if (!toggleBtn || !drawer) return;

    function openDrawer() {
      drawer.classList.add("open");
      drawer.setAttribute("aria-hidden", "false");
      toggleBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    }

    function closeDrawer() {
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
      toggleBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }

    toggleBtn.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("open")) {
        closeDrawer();
      }
    });
  }

  /* 3. Light / Dark Theme Toggle */
  function initThemeToggle() {
    var btn = document.getElementById("themeToggleBtn");
    if (!btn) return;

    var saved = localStorage.getItem("dreamday_theme");
    if (saved === "dark" || saved === "light") {
      document.documentElement.setAttribute("data-theme", saved);
    }

    function updateIcon() {
      var isDark = document.documentElement.getAttribute("data-theme") === "dark";
      btn.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
      btn.setAttribute("title", isDark ? "Switch to light theme" : "Switch to dark theme");
      btn.innerHTML = isDark
        ? '<i class="fa-regular fa-sun" aria-hidden="true"></i>'
        : '<i class="fa-regular fa-moon" aria-hidden="true"></i>';
    }

    updateIcon();

    btn.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme");
      var next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("dreamday_theme", next);
      updateIcon();
    });
  }

  /* 4. RTL / LTR Direction Toggle */
  function initRtlToggle() {
    var btn = document.getElementById("rtlToggleBtn");
    if (!btn) return;

    var savedDir = localStorage.getItem("dreamday_dir");
    if (savedDir === "rtl" || savedDir === "ltr") {
      document.documentElement.setAttribute("dir", savedDir);
    }

    function updateLabel() {
      var isRtl = document.documentElement.getAttribute("dir") === "rtl";
      btn.textContent = isRtl ? "LTR" : "RTL";
    }

    updateLabel();

    btn.addEventListener("click", function () {
      var isRtl = document.documentElement.getAttribute("dir") === "rtl";
      var next = isRtl ? "ltr" : "rtl";
      document.documentElement.setAttribute("dir", next);
      localStorage.setItem("dreamday_dir", next);
      updateLabel();
    });
  }

  /* 5. Scroll-to-Top Button */
  function initScrollTop() {
    var btn = document.getElementById("scrollTopBtn");
    if (!btn) return;

    function toggle() {
      if (window.scrollY > 360) {
        btn.classList.add("visible");
      } else {
        btn.classList.remove("visible");
      }
    }

    toggle();
    window.addEventListener("scroll", toggle, { passive: true });

    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* 6. Scroll Reveal */
  function initScrollReveal() {
    var items = document.querySelectorAll(".cs_reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("revealed"); });
      return;
    }

    function revealVisible() {
      var thresholdY = window.innerHeight * 0.95;
      items.forEach(function (el) {
        if (!el.classList.contains("revealed")) {
          var rect = el.getBoundingClientRect();
          if (rect.top <= thresholdY) {
            el.classList.add("revealed");
            observer.unobserve(el);
          }
        }
      });
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );

    items.forEach(function (el) { observer.observe(el); });
    revealVisible();
    window.addEventListener("scroll", revealVisible, { passive: true });
    window.addEventListener("load", revealVisible);
    window.addEventListener("hashchange", revealVisible);
    window.setTimeout(revealVisible, 300);
  }

  /* 7. Service Card Touch Support */
  function initServiceCardTouch() {
    var cards = document.querySelectorAll(".cs_card_style_1");
    if (!cards.length) return;

    cards.forEach(function (card) {
      card.addEventListener("click", function (e) {
        if (e.target.closest("a")) return;
        if (window.matchMedia("(hover: none)").matches) {
          cards.forEach(function (other) {
            if (other !== card) other.classList.remove("is-flipped");
          });
          card.classList.toggle("is-flipped");
        }
      });
    });
  }

  /* 8. Testimonials Carousel */
  function initTestimonialSlider() {
    var slides = document.querySelectorAll(".cs_testimonial_slide");
    var prevBtn = document.getElementById("testimonialPrev");
    var nextBtn = document.getElementById("testimonialNext");
    if (!slides.length || !prevBtn || !nextBtn) return;

    var index = 0;

    function showSlide(newIndex) {
      index = (newIndex + slides.length) % slides.length;
      slides.forEach(function (slide, idx) {
        slide.classList.toggle("active", idx === index);
      });
    }

    prevBtn.addEventListener("click", function () { showSlide(index - 1); });
    nextBtn.addEventListener("click", function () { showSlide(index + 1); });
  }

  /* 9. Gallery Lightbox */
  function initGalleryLightbox() {
    var triggers = document.querySelectorAll(".cs_gallery_card");
    var lightbox = document.getElementById("galleryLightbox");
    if (!triggers.length || !lightbox) return;

    var imgEl = document.getElementById("lightboxImg");
    var captionEl = document.getElementById("lightboxCaption");
    var closeBtn = document.getElementById("lightboxClose");
    var prevBtn = document.getElementById("lightboxPrev");
    var nextBtn = document.getElementById("lightboxNext");
    var items = Array.prototype.slice.call(triggers);
    var currentIdx = 0;

    function openAt(idx) {
      currentIdx = (idx + items.length) % items.length;
      var item = items[currentIdx];
      var src = item.getAttribute("data-src") || item.querySelector("img").getAttribute("src");
      var caption = item.getAttribute("data-caption") || "";
      imgEl.src = src;
      imgEl.alt = caption || "Wedding gallery image";
      captionEl.textContent = caption;
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function close() {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    items.forEach(function (item, idx) {
      item.addEventListener("click", function (e) {
        e.preventDefault();
        openAt(idx);
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", close);
    if (prevBtn) prevBtn.addEventListener("click", function () { openAt(currentIdx - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { openAt(currentIdx + 1); });

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) close();
    });

    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") openAt(currentIdx - 1);
      if (e.key === "ArrowRight") openAt(currentIdx + 1);
    });
  }

  /* 10. Newsletter Form Validation (No fake success messages) */
  function initNewsletterForm() {
    var form = document.getElementById("newsletterForm");
    if (!form) return;

    var emailInput = document.getElementById("newsletterEmail");
    var feedback = document.getElementById("newsletterFeedback");
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var value = (emailInput.value || "").trim();
      feedback.className = "cs_form_feedback show";

      if (!value) {
        feedback.classList.add("is-error");
        feedback.textContent = "Please enter your email address before subscribing.";
        emailInput.focus();
        return;
      }

      if (!emailPattern.test(value)) {
        feedback.classList.add("is-error");
        feedback.textContent = "Please enter a valid email address (for example, name@example.com).";
        emailInput.focus();
        return;
      }

      feedback.classList.add("is-notice");
      feedback.textContent =
        "Your email format (" +
        value +
        ") is valid, however this static preview website is not connected to a live newsletter server yet. Please reach out directly via hello@example.com for wedding updates.";
    });
  }

  /* 11. Contact Form Validation (No fake success messages) */
  function initContactForm() {
    var form = document.getElementById("contactForm");
    if (!form) return;

    var nameInput = document.getElementById("contactName");
    var emailInput = document.getElementById("contactEmail");
    var packageInput = document.getElementById("contactPackage");
    var dateInput = document.getElementById("contactDate");
    var messageInput = document.getElementById("contactMessage");
    var feedback = document.getElementById("contactFeedback");
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nameVal = (nameInput.value || "").trim();
      var emailVal = (emailInput.value || "").trim();
      var pkgVal = (packageInput ? packageInput.value : "").trim();
      var dateVal = (dateInput ? dateInput.value : "").trim();
      var msgVal = (messageInput.value || "").trim();

      feedback.className = "cs_form_feedback show";

      if (nameVal.length < 2) {
        feedback.classList.add("is-error");
        feedback.textContent = "Please enter your full name (at least 2 characters).";
        nameInput.focus();
        return;
      }

      if (!emailPattern.test(emailVal)) {
        feedback.classList.add("is-error");
        feedback.textContent = "Please enter a valid email address.";
        emailInput.focus();
        return;
      }

      if (msgVal.length < 10) {
        feedback.classList.add("is-error");
        feedback.textContent = "Please share a few details about your wedding plans (at least 10 characters).";
        messageInput.focus();
        return;
      }

      var subject = encodeURIComponent("Wedding Consultation Inquiry — Zeeshan Awan & Muskan Awan");
      var body = encodeURIComponent(
        "Name: " + nameVal +
        "\nEmail: " + emailVal +
        (pkgVal ? "\nInterested Package: " + pkgVal : "") +
        (dateVal ? "\nPreferred Date: " + dateVal : "") +
        "\n\nMessage:\n" + msgVal
      );

      feedback.classList.add("is-notice");
      feedback.innerHTML =
        'All fields passed validation, however this static preview site does not have a live backend server to submit inquiries automatically. ' +
        '<a href="mailto:hello@example.com?subject=' + subject + '&body=' + body + '" style="text-decoration:underline;font-weight:700;">Click here to send your inquiry via your email client</a>.';
    });
  }

  /* 12. FAQ Accordion */
  function initFaqAccordion() {
    var btns = document.querySelectorAll(".cs_faq_btn");
    if (!btns.length) return;

    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.closest(".cs_faq_item");
        var isOpen = item.classList.contains("open");
        document.querySelectorAll(".cs_faq_item").forEach(function (el) {
          el.classList.remove("open");
          var b = el.querySelector(".cs_faq_btn");
          if (b) b.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* 13. Wedding Music Button (Soft Romantic Piano via Web Audio API) */
  function initWeddingMusic() {
    var btn = document.getElementById("musicToggleBtn");
    if (!btn) return;

    var labelEl = btn.querySelector(".cs_music_label");
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    var ctx = null;
    var masterGain = null;
    var filter = null;
    var timerId = null;
    var isPlaying = false;
    var step = 0;

    // Gentle Canon-inspired wedding arpeggio progression (frequencies in Hz)
    var melody = [
      523.25, 659.25, 783.99, 659.25, // C major
      392.00, 493.88, 587.33, 493.88, // G major
      440.00, 523.25, 659.25, 523.25, // A minor
      329.63, 392.00, 493.88, 392.00, // E minor
      349.23, 440.00, 523.25, 440.00, // F major
      261.63, 329.63, 392.00, 329.63, // C major (warm low)
      349.23, 440.00, 523.25, 440.00, // F major
      392.00, 493.88, 587.33, 493.88  // G major
    ];
    var bass = [
      130.81, 0, 0, 0,
      98.00,  0, 0, 0,
      110.00, 0, 0, 0,
      82.41,  0, 0, 0,
      87.31,  0, 0, 0,
      130.81, 0, 0, 0,
      87.31,  0, 0, 0,
      98.00,  0, 0, 0
    ];

    function playNote(freq, duration, volume) {
      if (!ctx || !masterGain || !freq) return;
      var now = ctx.currentTime;
      var osc1 = ctx.createOscillator();
      var osc2 = ctx.createOscillator();
      var noteGain = ctx.createGain();

      osc1.type = "sine";
      osc1.frequency.setValueAtTime(freq, now);

      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(freq * 2, now);

      var osc2Gain = ctx.createGain();
      osc2Gain.gain.setValueAtTime(0.14, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.linearRampToValueAtTime(volume, now + 0.045);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc1.connect(noteGain);
      osc2.connect(osc2Gain);
      osc2Gain.connect(noteGain);
      noteGain.connect(filter);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration + 0.05);
      osc2.stop(now + duration + 0.05);
    }

    function tick() {
      if (!isPlaying) return;
      var idx = step % melody.length;
      playNote(melody[idx], 1.65, 0.16);
      if (bass[idx]) {
        playNote(bass[idx], 2.5, 0.13);
      }
      step += 1;
    }

    function startMusic() {
      if (!AudioCtx) return;
      if (!ctx) {
        ctx = new AudioCtx();
        masterGain = ctx.createGain();
        filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 1450;

        var delay = ctx.createDelay();
        delay.delayTime.value = 0.28;
        var delayFeedback = ctx.createGain();
        delayFeedback.gain.value = 0.22;

        filter.connect(masterGain);
        filter.connect(delay);
        delay.connect(delayFeedback);
        delayFeedback.connect(delay);
        delay.connect(masterGain);
        masterGain.connect(ctx.destination);
      }

      if (ctx.state === "suspended") {
        ctx.resume();
      }

      masterGain.gain.cancelScheduledValues(ctx.currentTime);
      masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
      masterGain.gain.linearRampToValueAtTime(0.75, ctx.currentTime + 0.35);

      isPlaying = true;
      btn.classList.add("is-playing");
      btn.setAttribute("aria-pressed", "true");
      btn.setAttribute("aria-label", "Pause wedding music");
      if (labelEl) labelEl.textContent = "Pause Music";

      tick();
      timerId = window.setInterval(tick, 540);
    }

    function stopMusic() {
      isPlaying = false;
      if (timerId) {
        window.clearInterval(timerId);
        timerId = null;
      }
      if (ctx && masterGain) {
        masterGain.gain.cancelScheduledValues(ctx.currentTime);
        masterGain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
      }
      btn.classList.remove("is-playing");
      btn.setAttribute("aria-pressed", "false");
      btn.setAttribute("aria-label", "Play wedding music");
      if (labelEl) labelEl.textContent = "Wedding Music";
    }

    btn.addEventListener("click", function () {
      if (isPlaying) {
        stopMusic();
      } else {
        startMusic();
      }
    });
  }
})();
