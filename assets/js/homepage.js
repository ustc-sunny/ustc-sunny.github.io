(function () {
  "use strict";

  const root = document.documentElement;
  const theme = document.querySelector(".theme-toggle");
  function syncTheme() {
    const dark = root.dataset.theme === "dark";
    theme.title = dark ? "Light mode" : "Dark mode";
    theme.setAttribute("aria-pressed", String(dark));
  }
  syncTheme();
  theme.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("hs-theme", root.dataset.theme); } catch (_) {}
    syncTheme();
  });

  const header = document.querySelector(".masthead");
  const nav = document.getElementById("site-nav");
  const menu = nav.querySelector(".menu-toggle");
  const more = nav.querySelector(".more");
  const links = Array.from(nav.querySelectorAll("a"));
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));

  function closeMenus() {
    menu.setAttribute("aria-expanded", "false");
    more.open = false;
  }
  menu.addEventListener("click", () => {
    const opening = menu.getAttribute("aria-expanded") === "false";
    closeMenus();
    menu.setAttribute("aria-expanded", String(opening));
  });
  document.addEventListener("click", event => {
    if (!nav.contains(event.target) || event.target.closest("a")) closeMenus();
  });
  nav.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    if (more.open) {
      more.open = false;
      more.querySelector("summary").focus();
    } else {
      closeMenus();
      menu.focus();
    }
  });
  nav.addEventListener("focusout", event => {
    if (event.relatedTarget && !nav.contains(event.relatedTarget)) closeMenus();
  });
  nav.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = sections[links.indexOf(link)];
    target.tabIndex = -1;
    target.focus({preventScroll: true});
  });

  let pending = false;
  function highlight() {
    pending = false;
    const line = header.offsetHeight + 36;
    let current = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top > line) return;
      // On wide screens the biography and news start on the same row.
      if (section.id === "-news" && location.hash !== "#-news" &&
          document.querySelector(".about").getBoundingClientRect().top === section.getBoundingClientRect().top) return;
      current = i;
    });
    if (innerHeight + scrollY >= root.scrollHeight - 2) current = links.length - 1;
    links.forEach((link, i) => {
      if (current === i) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  function scheduleHighlight() {
    if (!pending) requestAnimationFrame(highlight);
    pending = true;
  }
  window.addEventListener("scroll", scheduleHighlight, {passive: true});
  window.addEventListener("hashchange", scheduleHighlight);
  window.addEventListener("resize", scheduleHighlight);
  document.addEventListener("toggle", scheduleHighlight, true);
  if (window.ResizeObserver) new ResizeObserver(scheduleHighlight).observe(document.querySelector("main"));
  highlight();

  // A saved scroll position may refer to the fully expanded lists on reload.
  // Resolve the fragment after the initial disclosures have settled.
  window.addEventListener("pageshow", event => {
    if (event.persisted || !location.hash) return;
    const target = document.getElementById(location.hash.slice(1));
    if (target) requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: "instant", block: "start" });
      scheduleHighlight();
    });
  });

  const dialog = document.getElementById("lightbox");
  document.querySelectorAll(".photo-item").forEach(item => {
    item.addEventListener("click", () => {
      dialog.querySelector("img").src = item.querySelector("img").src;
      dialog.querySelector("p").textContent = item.querySelector("span").textContent;
      dialog.showModal();
    });
  });
  dialog.addEventListener("click", () => dialog.close());
}());
