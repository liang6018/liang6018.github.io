/* 情境切換（寶寶副駕） */
(function () {
  document.querySelectorAll(".tabs").forEach((list) => {
    const tabs = [...list.querySelectorAll("button")];

    function select(selected) {
      tabs.forEach((tab) => {
        const on = tab === selected;
        tab.setAttribute("aria-selected", on);
        tab.tabIndex = on ? 0 : -1;
        document.getElementById(tab.getAttribute("aria-controls")).classList.toggle("on", on);
      });
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", (event) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
        if (!step) return;
        const next = tabs[(index + step + tabs.length) % tabs.length];
        select(next);
        next.focus();
      });
    });
  });
})();
