(() => {
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme");

  const setTheme = (mode) => {
    root.dataset.theme = mode;
    try {
      localStorage.setItem("lt-theme", mode);
    } catch {}
  };

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      setTheme(root.dataset.theme === "dark" ? "light" : "dark");
    });
  }

  // Mobile menu
  const menuBtn = document.getElementById("menu");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      const open = !mobileNav.hidden;
      mobileNav.hidden = open;
      menuBtn.setAttribute("aria-expanded", String(!open));
    });
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Code tabs
  document.querySelectorAll(".codebox.samples").forEach((box) => {
    const tabs = Array.from(box.querySelectorAll('[role="tab"]'));
    const panels = Array.from(box.querySelectorAll('[role="tabpanel"]'));
    const footNote = box.querySelector("[data-tab-note]");
    const footLink = box.querySelector("[data-tab-link]");

    const activate = (tab) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
      });
      const id = tab.getAttribute("aria-controls");
      panels.forEach((p) => {
        p.hidden = p.id !== id;
      });
      if (footNote && tab.dataset.note) {
        footNote.textContent = tab.dataset.note;
      }
      if (footLink && tab.dataset.href) {
        footLink.href = tab.dataset.href;
        footLink.firstChild.textContent = tab.dataset.label + " ";
      }
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => activate(tab));
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          const next = tabs[(idx + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
          activate(next);
          next.focus();
        }
      });
    });
  });

  // Copy buttons
  document.querySelectorAll(".copy").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const box = btn.closest(".codebox");
      if (!box) return;
      const pre = box.querySelector('[role="tabpanel"]:not([hidden]) pre') || box.querySelector("pre");
      if (!pre) return;
      const text = pre.innerText;
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
        } catch {}
        ta.remove();
      }
      btn.classList.add("copied");
      btn.setAttribute("aria-label", "Copied");
      clearTimeout(btn._timer);
      btn._timer = setTimeout(() => {
        btn.classList.remove("copied");
        btn.setAttribute("aria-label", "Copy code");
      }, 1600);
    });
  });
})();
