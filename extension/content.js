(function () {
  const BTN_ID = "kp-free-play-btn";
  const DEFAULT_DOMAIN = "example.com";
  const STORAGE_KEY = "kp_custom_domain";

  function applyCircleStyles(el) {
    el.style.cssText = `
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      align-self: center !important;
      vertical-align: middle !important;
      margin-left: 14px !important;
      margin-right: 6px !important;
      width: 36px !important;
      height: 36px !important;
      min-width: 36px !important;
      min-height: 36px !important;
      border-radius: 50% !important;
      border: 1px solid #4a4a4a !important;
      background-color: #2b2b2b !important;
      color: #ff5500 !important;
      font-family: Arial, sans-serif !important;
      font-size: 15px !important;
      line-height: 1 !important;
      cursor: pointer !important;
      padding: 0 0 0 2px !important;
      box-sizing: border-box !important;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4) !important;
      transform: translateZ(0) scale(1) !important;
      will-change: transform !important;
      transition: transform 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease !important;
      flex-shrink: 0 !important;
      user-select: none !important;
      z-index: 100 !important;
    `;
  }

  function makeTitle(domain) {
    return `ЛКМ — открыть на ${domain}\nПКМ или Shift+ЛКМ — указать домен`;
  }

  function isMediaPage() {
    return /^\/(film|series)\/\d+/.test(location.pathname);
  }

  function parseDomain(raw) {
    if (typeof raw !== "string") return null;
    let d = raw.trim().replace(/^https?:\/\//i, "").replace(/\/+$/, "");
    d = d.split(/[/?#@\s]/)[0];
    return /^[a-z0-9]([a-z0-9.-]*[a-z0-9])?\.[a-z]{2,}$/i.test(d) ? d : null;
  }

  function getDomain() {
    return parseDomain(localStorage.getItem(STORAGE_KEY)) || DEFAULT_DOMAIN;
  }

  function promptDomainChange(btn) {
    const current = getDomain();
    const next = prompt(
      "Введите целевой домен (например: example.com):",
      current === DEFAULT_DOMAIN ? "" : current
    );
    if (next === null || next.trim() === "") return false;

    const valid = parseDomain(next);
    if (!valid) {
      alert("Не похоже на корректный домен. Пример: example.com");
      return false;
    }

    localStorage.setItem(STORAGE_KEY, valid);
    if (btn) {
      btn.title = makeTitle(valid);
      // Короткая визуальная подсветка, чтобы подтвердить сохранение домена
      btn.style.setProperty("border-color", "#4caf50", "important");
      btn.style.setProperty("box-shadow", "0 0 10px rgba(76, 175, 80, 0.7)", "important");
      setTimeout(() => {
        btn.style.setProperty("border-color", "#4a4a4a", "important");
        btn.style.setProperty("box-shadow", "0 2px 6px rgba(0, 0, 0, 0.4)", "important");
      }, 600);
    }
    return true;
  }

  function openTarget(btn) {
    const domain = getDomain();
    if (domain === DEFAULT_DOMAIN) {
      // Только сохраняем домен: за время ввода в prompt разрешение браузера на popup может истечь
      promptDomainChange(btn);
      return;
    }
    const targetUrl = `https://${domain}${location.pathname}`;
    window.open(targetUrl, "_blank", "noopener,noreferrer");
  }

  function isVisible(el) {
    if (!el) return false;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return false;
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  function findLogoAnchor() {
    const header = document.querySelector("header");
    if (!header) return null;

    const candidates = Array.from(header.querySelectorAll("a"))
      .filter(isVisible)
      .filter((a) => {
        const href = a.getAttribute("href") || "";
        return (
          href === "/" ||
          href.startsWith("/?") ||
          /^https?:\/\/(www\.)?kinopoisk\.ru\/?(\?.*)?$/.test(href)
        );
      })
      .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);

    const logoLink = candidates[0];
    if (!logoLink) return null;

    let target = logoLink;
    let steps = 0;
    while (target.parentElement && target.parentElement !== header && steps < 3) {
      const parentStyle = getComputedStyle(target.parentElement);
      if (parentStyle.display.includes("flex") && parentStyle.flexDirection === "row") {
        break;
      }
      target = target.parentElement;
      steps++;
    }

    return target;
  }

  function mountButton() {
    const existing = document.getElementById(BTN_ID);

    if (!isMediaPage()) {
      if (existing) existing.remove();
      return;
    }

    const anchor = findLogoAnchor();
    if (!anchor) return;

    if (existing) {
      if (existing.previousElementSibling !== anchor) {
        anchor.insertAdjacentElement("afterend", existing);
      }
      return;
    }

    const btn = document.createElement("div");
    btn.id = BTN_ID;
    btn.setAttribute("role", "button");
    btn.setAttribute("tabindex", "0");
    btn.textContent = "▶";
    btn.title = makeTitle(getDomain());
    btn.setAttribute("aria-label", "Открыть на другом домене");

    applyCircleStyles(btn);

    btn.addEventListener("mouseenter", () => {
      btn.style.setProperty("background-color", "#383838", "important");
      btn.style.setProperty("transform", "translateZ(0) scale(1.08)", "important");
      btn.style.setProperty("box-shadow", "0 3px 9px rgba(0, 0, 0, 0.55)", "important");
    });

    btn.addEventListener("mouseleave", () => {
      btn.style.setProperty("background-color", "#2b2b2b", "important");
      btn.style.setProperty("transform", "translateZ(0) scale(1)", "important");
      btn.style.setProperty("box-shadow", "0 2px 6px rgba(0, 0, 0, 0.4)", "important");
    });

    btn.addEventListener("mousedown", (e) => {
      if (e.button === 0) {
        e.preventDefault();
        btn.style.setProperty("transform", "translateZ(0) scale(0.95)", "important");
      }
    });

    btn.addEventListener("mouseup", (e) => {
      if (e.button === 0) {
        btn.style.setProperty("transform", "translateZ(0) scale(1.08)", "important");
      }
    });

    btn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        btn.click();
      }
    });

    let lastOpen = 0;
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (e.shiftKey) {
        promptDomainChange(btn);
        return;
      }

      const now = Date.now();
      if (now - lastOpen < 300) return;
      lastOpen = now;
      openTarget(btn);
    });

    btn.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      e.stopPropagation();
      promptDomainChange(btn);
    });

    anchor.insertAdjacentElement("afterend", btn);
  }

  let scheduled = false;
  const obs = new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      mountButton();
    });
  });

  obs.observe(document.documentElement, { childList: true, subtree: true });
  mountButton();
})();
