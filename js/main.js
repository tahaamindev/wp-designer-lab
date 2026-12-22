/* ==========================================================================
   WP DESIGNER LAB — site behaviour (vanilla JS, deferred)
   Modules: nav · header · reveal · booking · whatsapp · form · analytics
   ========================================================================== */
(function () {
  "use strict";
  var cfg = window.WPDL || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } }
  };

  /* ---------- Analytics helper (no-op until GA is loaded) ---------- */
  function track(name, params) {
    if (typeof window.gtag === "function") { window.gtag("event", name, params || {}); }
  }

  /* ---------- Mobile navigation ---------- */
  function initNav() {
    var toggle = $(".menu-toggle"), nav = $("#primary-nav");
    if (!toggle || !nav) return;
    var mq = window.matchMedia("(min-width: 1100px)");
    function setOpen(open, returnFocus) {
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      if (!open && returnFocus) toggle.focus();
    }
    toggle.addEventListener("click", function () { setOpen(toggle.getAttribute("aria-expanded") !== "true"); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) {
      if (toggle.getAttribute("aria-expanded") !== "true") return;
      if (e.key === "Escape") { setOpen(false, true); return; }
      if (e.key === "Tab") { /* keep focus inside menu while open */
        var f = [toggle].concat($$("a[href], button", nav)).filter(function (el) { return el.offsetParent !== null; });
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    var onChange = function () { if (mq.matches) setOpen(false); };
    if (mq.addEventListener) mq.addEventListener("change", onChange); else mq.addListener(onChange);
  }

  /* ---------- Header shadow once scrolled (IntersectionObserver, no scroll handler) ---------- */
  function initHeader() {
    var header = $(".site-header");
    if (!header || !("IntersectionObserver" in window)) return;
    var sentinel = document.createElement("div");
    sentinel.setAttribute("aria-hidden", "true");
    sentinel.className = "visually-hidden";
    sentinel.style.cssText = "position:absolute;top:0;left:0;height:1px;width:1px";
    document.body.insertBefore(sentinel, document.body.firstChild);
    new IntersectionObserver(function (en) { header.classList.toggle("is-scrolled", !en[0].isIntersecting); }, { rootMargin: "40px 0px 0px 0px" }).observe(sentinel);
  }

  /* ---------- Reveal on scroll (below-the-fold elements only; content never hidden for no-JS) ---------- */
  function initReveal() {
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    $$("[data-reveal]").forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) return; /* already visible: leave alone */
      el.classList.add("will-reveal");
      io.observe(el);
    });
  }

  /* ---------- Optional booking URL (Calendly / Cal.com) ---------- */
  function initBooking() {
    if (!cfg.bookingUrl) return;
    $$("[data-consult]").forEach(function (a) {
      a.setAttribute("href", cfg.bookingUrl);
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
    });
  }

  /* ---------- WhatsApp chat widget ---------- */
  function initWhatsApp() {
    if (!cfg.whatsappNumber) return;
    var link = "https://wa.me/" + cfg.whatsappNumber + "?text=" + encodeURIComponent(cfg.whatsappMessage || "");
    var base = (document.documentElement.getAttribute("data-base") || "");
    var wrap = document.createElement("div");
    wrap.className = "wa-widget";
    wrap.innerHTML =
      '<div class="wa-panel" id="wa-panel" role="dialog" aria-label="Chat with WP DESIGNER LAB on WhatsApp" hidden>' +
        '<div class="wa-head"><img src="' + base + 'images/brand/logo-112.webp" alt="" width="38" height="38">' +
          '<div><strong>WP DESIGNER LAB</strong><span>Message me on WhatsApp</span></div>' +
          '<button type="button" class="wa-close" aria-label="Close chat panel"><svg class="icon" aria-hidden="true"><use href="#i-x"/></svg></button></div>' +
        '<div class="wa-body"><p class="wa-bubble">Hello! Welcome to WP DESIGNER LAB. How can I help you with your website project today?<small>Umar</small></p>' +
          '<a class="btn btn-wa btn-block" href="' + link + '" target="_blank" rel="noopener noreferrer"><svg class="icon" aria-hidden="true"><use href="#i-whatsapp"/></svg>Message on WhatsApp</a></div>' +
      '</div>' +
      '<button type="button" class="wa-fab" aria-expanded="false" aria-controls="wa-panel" aria-label="Chat with us on WhatsApp">' +
        '<svg class="icon icon-wa" aria-hidden="true"><use href="#i-whatsapp"/></svg><svg class="icon icon-x" aria-hidden="true"><use href="#i-x"/></svg></button>';
    document.body.appendChild(wrap);
    var fab = $(".wa-fab", wrap), panel = $(".wa-panel", wrap), cta = $(".btn-wa", wrap);
    function open(o, focusBack) {
      panel.hidden = !o;
      panel.classList.toggle("is-open", o);
      fab.setAttribute("aria-expanded", String(o));
      fab.setAttribute("aria-label", o ? "Close WhatsApp chat" : "Chat with us on WhatsApp");
      if (o) { cta.focus(); track("whatsapp_widget_open"); } else if (focusBack) fab.focus();
    }
    fab.addEventListener("click", function () { open(panel.hidden); });
    $(".wa-close", wrap).addEventListener("click", function () { open(false, true); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) open(false, true); });
    document.addEventListener("click", function (e) { if (!panel.hidden && !wrap.contains(e.target)) open(false); });
  }

  /* ---------- Contact / consultation form ---------- */
  function initForm() {
    var form = $("#inquiry-form");
    if (!form) return;
    var status = $("#form-status"), submit = $("#form-submit");
    var loadedAt = Date.now();
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var phoneRe = /^[+\d][\d\s\-()]{6,19}$/;

    /* Consultation deep link: contact.html?type=consultation */
    var params = new URLSearchParams(window.location.search);
    if (params.get("type") === "consultation") {
      var sel = $("#service"); if (sel) sel.value = "Book a Consultation";
      var banner = $("#consult-banner"); if (banner) banner.classList.add("is-visible");
    }
    if (params.get("sent") === "1") { var st = $("#form-status"); if (st) { st.className = "form-status is-visible is-success"; st.innerHTML = "<strong>Thank you — your inquiry has been sent.</strong> I will reply by email or phone, usually within one working day."; } }
    var wantedService = params.get("service");
    if (wantedService) { var s2 = $("#service"); if (s2) { var opt = $$("option", s2).filter(function (o) { return o.value === wantedService; })[0]; if (opt) s2.value = wantedService; } }
    var wantedPkg = params.get("package");
    if (wantedPkg) { var msg = $("#message"); if (msg && !msg.value) msg.value = "I am interested in the " + wantedPkg + " package. "; }

    var rules = {
      name: function (v) { return v.trim().length >= 2 ? "" : "Please enter your full name."; },
      email: function (v) { return emailRe.test(v.trim()) ? "" : "Please enter a valid email address, for example name@example.com."; },
      phone: function (v) { return !v.trim() || phoneRe.test(v.trim()) ? "" : "Please enter a valid phone number, or leave this blank."; },
      service: function (v) { return v ? "" : "Please choose the service you need."; },
      message: function (v) { return v.trim().length >= 20 ? "" : "Please describe your project in at least 20 characters."; }
    };
    function setError(field, msg) {
      var wrap = field.closest(".field"), err = $(".field-error", wrap);
      wrap.classList.toggle("has-error", !!msg);
      field.setAttribute("aria-invalid", msg ? "true" : "false");
      if (err) { err.textContent = msg; field.setAttribute("aria-describedby", err.id); }
    }
    function validateField(field) {
      var rule = rules[field.name]; if (!rule) return true;
      var msg = rule(field.value); setError(field, msg); return !msg;
    }
    $$("input, select, textarea", form).forEach(function (f) {
      if (!rules[f.name]) return;
      f.addEventListener("blur", function () { validateField(f); });
      f.addEventListener("input", function () { if (f.getAttribute("aria-invalid") === "true") validateField(f); });
    });
    function show(type, html) {
      status.className = "form-status is-visible is-" + type;
      status.innerHTML = html;
      status.setAttribute("tabindex", "-1");
      status.focus();
      status.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.className = "form-status";
      var firstBad = null;
      $$("input, select, textarea", form).forEach(function (f) { if (rules[f.name] && !validateField(f) && !firstBad) firstBad = f; });
      if (firstBad) { firstBad.focus(); return; }

      /* Spam protection: honeypot, minimum fill time, short cooldown */
      var honey = $("[name=_honey]", form);
      if (honey && honey.value) { show("success", "<strong>Thank you.</strong> Your message has been received."); return; }
      if (Date.now() - loadedAt < 4000) { show("error", "Please review your message for a moment, then press Send again."); return; }
      var last = parseInt(store.get("wpdl-last-send") || "0", 10);
      if (last && Date.now() - last < 60000) { show("error", "Your previous message was just sent. Please wait a minute before sending another."); return; }

      var data = new FormData(form);
      data.set("_subject", "New website inquiry from " + (data.get("name") || "visitor") + " — " + (data.get("service") || "WP DESIGNER LAB"));
      data.set("_template", "table");
      data.set("_captcha", "false");
      submit.disabled = true;
      var label = submit.textContent; submit.textContent = "Sending…";

      fetch(cfg.formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, body: j }; }); })
        .then(function (res) {
          var okFlag = res.body && (res.body.success === true || res.body.success === "true");
          if (res.ok && okFlag) {
            store.set("wpdl-last-send", String(Date.now()));
            form.reset(); loadedAt = Date.now();
            show("success", "<strong>Thank you — your inquiry has been sent.</strong> I will reply by email or phone, usually within one working day.");
            track("generate_lead", { form: "inquiry", service: String(data.get("service") || "") });
          } else { throw new Error((res.body && res.body.message) || "Delivery failed"); }
        })
        .catch(function () {
          show("error", "<strong>Sorry, your message could not be sent.</strong> Please try again, or reach me directly on <a href=\"https://wa.me/" + cfg.whatsappNumber + "\" target=\"_blank\" rel=\"noopener noreferrer\">WhatsApp</a> or at <a href=\"mailto:" + cfg.email + "\">" + cfg.email + "</a>.");
        })
        .then(function () { submit.disabled = false; submit.textContent = label; });
    });
  }

  /* ---------- Analytics (GA4, consent-gated; nothing loads without an ID) ---------- */
  function loadGA(id) {
    if (window.__wpdlGA) return; window.__wpdlGA = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", id, { anonymize_ip: true });
    var s = document.createElement("script");
    s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(s);
  }
  function initAnalytics() {
    if (!/^G-[A-Z0-9]{6,}$/.test(cfg.ga4Id || "")) return;
    var c = store.get("wpdl-consent");
    if (c === "granted") { loadGA(cfg.ga4Id); return; }
    if (c === "denied") return;
    var base = document.documentElement.getAttribute("data-base") || "";
    var bar = document.createElement("div");
    bar.className = "consent"; bar.setAttribute("role", "region"); bar.setAttribute("aria-label", "Cookie consent");
    bar.innerHTML = '<div class="consent-inner"><p>This site can use Google Analytics to understand which pages are useful. It only loads if you accept. See the <a href="' + base + 'privacy-policy.html">Privacy Policy</a>.</p>' +
      '<div class="btn-row"><button type="button" class="btn btn-ghost-light btn-sm" data-consent="denied">Decline</button><button type="button" class="btn btn-light btn-sm" data-consent="granted">Accept</button></div></div>';
    document.body.appendChild(bar);
    document.body.classList.add("has-consent");
    function syncConsentHeight() {
      if (!bar.isConnected) return;
      document.body.style.setProperty("--consent-h", bar.offsetHeight + "px");
    }
    syncConsentHeight();
    window.addEventListener("resize", syncConsentHeight);
    if ("ResizeObserver" in window) new ResizeObserver(syncConsentHeight).observe(bar);
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("[data-consent]"); if (!b) return;
      var v = b.getAttribute("data-consent"); store.set("wpdl-consent", v);
      bar.remove(); document.body.classList.remove("has-consent");
      document.body.style.removeProperty("--consent-h");
      if (v === "granted") loadGA(cfg.ga4Id);
    });
  }
  function initTracking() {
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a"); if (!a) return;
      var href = a.getAttribute("href") || "";
      if (href.indexOf("wa.me") > -1) track("whatsapp_click", { link_text: a.textContent.trim().slice(0, 60) });
      else if (href.indexOf("tel:") === 0) track("phone_click");
      else if (href.indexOf("mailto:") === 0) track("email_click");
      else if (a.classList.contains("btn")) track("cta_click", { link_text: a.textContent.trim().slice(0, 60), link_url: href });
    });
  }


  /* ---------- Homepage project slideshow (5-second interval) ---------- */
  function initHeroSlideshow() {
    var image = $("#hero-slide-image");
    var dotsWrap = $("#hero-slide-dots");
    if (!image || !dotsWrap) return;

    var slides = [
      {
        src: "images/projects/toplawyers-1200.webp",
        alt: "Top Lawyers website homepage, a legal services website developed by WP Designer Lab",
        url: "toplawyers.com.pk",
      },
      {
        src: "images/projects/ucss-1200.webp",
        alt: "United City School System website homepage developed by WP Designer Lab",
        url: "ucss.edu.pk",
      },
      {
        src: "images/projects/falcon-1200.webp",
        alt: "Falcon Grammar School website homepage developed by WP Designer Lab",
        url: "falcongrammarschool.com",
      },
      {
        src: "images/projects/jobzinfo-1200.webp",
        alt: "Jobzinfo jobs and careers website homepage built by WP Designer Lab",
        url: "jobzinfo.pk",
      },
      {
        src: "images/projects/uzai-1200.webp",
        alt: "UZAI Learning educational resources platform homepage built by WP Designer Lab",
        url: "uzailearning.com",
      },
      {
        src: "images/projects/gardenguard-1200.webp",
        alt: "Gardens Guard website homepage built by WP Designer Lab",
        url: "gardensguard.com.pk",
      }
    ];

    var media = image.parentNode;
    var url = $("#hero-slide-url");
    var counter = $("#hero-slide-count");
    var prev = $("#hero-slide-prev");
    var next = $("#hero-slide-next");
    var dots = $$("button", dotsWrap);
    var current = 0;
    var timer = null;
    var interval = 5000;
    var fadeMs = reduceMotion ? 0 : 850;

    // Second stacked image for seamless crossfades (first one is in the HTML).
    var second = document.createElement("img");
    second.alt = "";
    second.setAttribute("aria-hidden", "true");
    second.decoding = "async";
    media.appendChild(second);
    var layers = [image, second];
    var activeLayer = 0;
    var seq = 0;
    var cleanupTimer = null;

    // Preload and decode every slide up front so switching never waits on the network.
    slides.forEach(function (slide) {
      var preload = new Image();
      preload.decoding = "async";
      preload.src = slide.src;
      if (typeof preload.decode === "function") preload.decode().catch(function () {});
    });

    function whenDecoded(img) {
      if (typeof img.decode === "function") return img.decode().catch(function () {});
      if (img.complete && img.naturalWidth) return Promise.resolve();
      return new Promise(function (resolve) {
        img.addEventListener("load", resolve, { once: true });
        img.addEventListener("error", resolve, { once: true });
      });
    }

    function show(index) {
      var target = (index + slides.length) % slides.length;
      var slide = slides[target];
      var token = ++seq;
      current = target;

      // If a previous fade is still running, settle it instantly before starting a new one.
      if (cleanupTimer) {
        window.clearTimeout(cleanupTimer);
        cleanupTimer = null;
        media.classList.add("is-snapping");
        void media.offsetWidth;
        layers.forEach(function (layer, i) {
          layer.classList.toggle("is-visible", i === activeLayer);
          layer.classList.remove("is-entering");
        });
        media.classList.remove("is-snapping");
      }

      var outgoing = layers[activeLayer];
      var incoming = layers[1 - activeLayer];
      incoming.src = slide.src;
      incoming.alt = slide.alt;

      whenDecoded(incoming).then(function () {
        if (token !== seq) return;
        // Let the decoded frame paint at opacity 0 before starting the fade.
        window.requestAnimationFrame(function () {
          window.requestAnimationFrame(function () {
            if (token !== seq) return;
            if (url) url.textContent = slide.url;
            if (counter) counter.innerHTML = String(target + 1).padStart(2, "0") + " <b>/ " + String(slides.length).padStart(2, "0") + "</b>";
            dots.forEach(function (dot, i) {
              var active = i === target;
              dot.classList.toggle("is-active", active);
              if (active) dot.setAttribute("aria-current", "true");
              else dot.removeAttribute("aria-current");
            });
            // Incoming fades in on top while outgoing stays fully opaque underneath.
            incoming.classList.add("is-visible", "is-entering");
            incoming.removeAttribute("aria-hidden");
            activeLayer = 1 - activeLayer;
            cleanupTimer = window.setTimeout(function () {
              cleanupTimer = null;
              if (token !== seq) return;
              incoming.classList.remove("is-entering");
              outgoing.classList.remove("is-visible");
              outgoing.setAttribute("aria-hidden", "true");
            }, fadeMs);
          });
        });
      });
    }

    function stop() {
      if (timer) window.clearInterval(timer);
      timer = null;
    }
    function start() {
      stop();
      if (reduceMotion || document.hidden) return;
      timer = window.setInterval(function () { show(current + 1); }, interval);
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () { show(i); start(); });
    });
    if (prev) prev.addEventListener("click", function () { show(current - 1); start(); });
    if (next) next.addEventListener("click", function () { show(current + 1); start(); });

    var visual = $(".hero-visual");
    if (visual) {
      visual.addEventListener("mouseenter", stop);
      visual.addEventListener("mouseleave", start);
      visual.addEventListener("focusin", stop);
      visual.addEventListener("focusout", function (e) {
        if (!visual.contains(e.relatedTarget)) start();
      });
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop(); else start();
    });
    start();
  }

  function init() {
    initNav(); initHeader(); initHeroSlideshow(); initBooking(); initWhatsApp(); initForm(); initAnalytics(); initTracking(); initReveal();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
