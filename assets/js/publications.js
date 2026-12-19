(function () {
  "use strict";

  // Without JavaScript all entries are visible, including the book chapter.
  function disclosure(controls, entries, more, less, deepLinks) {
    const buttons = document.querySelectorAll(controls);
    const rows = document.querySelectorAll(entries);
    if (!buttons.length || !rows.length) return;
    const heading = controls === ".papers-toggle" && document.getElementById("selected-papers");

    function render(expanded) {
      rows.forEach(row => { row.hidden = !expanded; });
      buttons.forEach(button => {
        button.textContent = expanded ? less : more;
        button.setAttribute("aria-expanded", String(expanded));
        button.hidden = false;
      });
      if (heading) heading.textContent = expanded ? "Conference and Journal Papers" : "Selected Papers";
    }
    render(deepLinks.includes(location.hash));
    window.addEventListener("hashchange", () => {
      if (deepLinks.includes(location.hash)) {
        render(true);
        document.getElementById(location.hash.slice(1)).scrollIntoView();
      }
    });
    buttons.forEach(button => button.addEventListener("click", () => {
      const expanding = button.getAttribute("aria-expanded") !== "true";
      render(expanding);
      // Only the controls below the list move as entries appear or disappear.
      if (button === buttons[buttons.length - 1]) {
        if (expanding) {
          rows[0].tabIndex = -1;
          rows[0].focus({ preventScroll: true });
          rows[0].scrollIntoView({ block: "start" });
        } else {
          button.scrollIntoView({ block: "nearest", behavior: "instant" });
        }
      }
    }));
  }

  disclosure("#news-toggle", "[data-earlier-news]", "See all news", "Show latest news", ["#news-archive"]);
  disclosure(".papers-toggle", "[data-additional-publication], #book-chapters",
    "See all publications", "Show selected publications", ["#book-chapter", "#book-chapters"]);
}());
