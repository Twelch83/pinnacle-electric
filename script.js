/* Pinnacle Electric — wires Call / Text / Copy buttons to config.js */
(function () {
  "use strict";

  var cfg = window.SITE_CONFIG || {};
  var phoneDisplay = String(cfg.PHONE_DISPLAY || "").trim();
  var phoneE164 = String(cfg.PHONE_E164 || "").trim().replace(/[^\d+]/g, "");
  var serviceArea = String(cfg.SERVICE_AREA || "").trim();
  var hours = String(cfg.HOURS || "").trim();
  var hasPhone = phoneE164.length > 0;
  var PENDING_MSG = "Our phone number is coming soon. Please check back shortly.";

  var toast = document.getElementById("toast");
  var toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.hidden = true; }, 3200);
  }

  // Phone number text
  document.querySelectorAll("[data-phone-display]").forEach(function (el) {
    if (phoneDisplay || hasPhone) {
      el.textContent = phoneDisplay || phoneE164;
      el.classList.remove("is-pending");
    } else {
      el.textContent = "Phone number coming soon";
      el.classList.add("is-pending");
    }
  });

  // Service area
  document.querySelectorAll("[data-service-area]").forEach(function (el) {
    if (serviceArea) {
      el.textContent = serviceArea;
      el.classList.remove("is-pending");
    } else {
      el.textContent = "Service area coming soon";
      el.classList.add("is-pending");
    }
  });

  // Hours (hidden unless set)
  if (hours) {
    document.querySelectorAll("[data-hours]").forEach(function (el) { el.textContent = hours; });
    document.querySelectorAll("[data-hours-row]").forEach(function (el) { el.hidden = false; });
  }

  // Hero note
  document.querySelectorAll("[data-phone-note]").forEach(function (el) {
    if (hasPhone) {
      el.textContent = "Call or text " + (phoneDisplay || phoneE164);
      el.classList.add("is-live");
    }
  });

  // Call / Text links
  document.querySelectorAll("[data-action]").forEach(function (el) {
    var action = el.getAttribute("data-action");
    if (hasPhone) {
      if (action === "call") {
        el.setAttribute("href", "tel:" + phoneE164);
      } else if (action === "text") {
        var body = el.getAttribute("data-body");
        el.setAttribute("href", "sms:" + phoneE164 + (body ? "?&body=" + encodeURIComponent(body) : ""));
      }
      el.removeAttribute("aria-disabled");
    } else {
      el.setAttribute("href", "#contact");
      el.setAttribute("aria-disabled", "true");
      el.setAttribute("title", "Phone number coming soon");
      el.addEventListener("click", function () { showToast(PENDING_MSG); });
    }
  });

  // Copy number
  var copyBtn = document.querySelector("[data-copy-number]");
  var copyLabel = document.querySelector("[data-copy-label]");
  var copyStatus = document.getElementById("copy-status");
  function setCopied() {
    if (copyLabel) copyLabel.textContent = "Copied!";
    if (copyStatus) copyStatus.textContent = "Number copied — paste it into your phone's messages.";
    setTimeout(function () {
      if (copyLabel) copyLabel.textContent = "Copy Number";
      if (copyStatus) copyStatus.textContent = "";
    }, 2500);
  }
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      if (!hasPhone && !phoneDisplay) {
        if (copyStatus) copyStatus.textContent = "Phone number coming soon.";
        showToast(PENDING_MSG);
        return;
      }
      var text = phoneDisplay || phoneE164;
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(setCopied, function () {
          if (fallbackCopy(text)) setCopied();
          else if (copyStatus) copyStatus.textContent = "Copy failed — the number is " + text;
        });
      } else if (fallbackCopy(text)) {
        setCopied();
      } else if (copyStatus) {
        copyStatus.textContent = "Copy failed — the number is " + text;
      }
    });
  }

  // Mobile menu
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("mobile-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.hidden;
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        menu.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }
})();
