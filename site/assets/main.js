// Kounted. Minimal enhancements only; the page works without this file.
(function () {
  var doc = document.documentElement;
  doc.classList.add("js");

  // Hairline under the header once content scrolls beneath it.
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Menu below 1000px. The button owns aria-expanded; Escape, a link
  // or a click outside closes it and focus goes back to the button.
  var nav = document.querySelector(".nav");
  var toggle = nav && nav.querySelector(".nav-toggle");
  if (toggle) {
    var links = document.getElementById("nav-links");
    var wide = window.matchMedia("(min-width: 62.5em)");
    var setOpen = function (open, returnFocus) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (!open && returnFocus) toggle.focus();
    };
    toggle.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      setOpen(open);
      if (open) {
        var first = links.querySelector("a");
        if (first) first.focus();
      }
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) setOpen(false, true);
    });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("is-open") && !nav.contains(e.target)) setOpen(false);
    });
    nav.addEventListener("focusout", function (e) {
      if (nav.classList.contains("is-open") && e.relatedTarget && !nav.contains(e.relatedTarget)) setOpen(false);
    });
    var onWide = function () { if (wide.matches) setOpen(false); };
    if (wide.addEventListener) wide.addEventListener("change", onWide);
  }

  // "What you get": tabs on wide screens, an accordion below 1024px.
  // Without this script the markup shows only the dashboard sample.
  var sel = document.querySelector("[data-selector]");
  if (sel) {
    var list = sel.querySelector(".get-list");
    var box = sel.querySelector(".get-panels");
    var tabs = [].slice.call(sel.querySelectorAll(".get-tab"));
    var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute("aria-controls")); });
    var wideSel = window.matchMedia("(min-width: 64em)");
    var current = 0;
    var mode = "";

    var select = function (i, focus) {
      current = i;
      tabs.forEach(function (t, j) {
        var on = j === i;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        panels[j].classList.toggle("is-active", on);
      });
      if (focus) tabs[i].focus();
    };
    var open = function (i) {
      current = i;
      tabs.forEach(function (t, j) {
        var on = j === i;
        t.setAttribute("aria-expanded", on ? "true" : "false");
        panels[j].hidden = !on;
        panels[j].classList.toggle("is-active", on);
      });
    };
    var asTabs = function () {
      list.setAttribute("role", "tablist");
      list.setAttribute("aria-orientation", "vertical");
      list.setAttribute("aria-label", "Deliverables");
      tabs.forEach(function (t, i) {
        t.parentNode.setAttribute("role", "presentation");
        t.setAttribute("role", "tab");
        t.removeAttribute("aria-expanded");
        box.appendChild(panels[i]);
        panels[i].setAttribute("role", "tabpanel");
        panels[i].setAttribute("aria-labelledby", t.id);
        panels[i].tabIndex = 0;
        panels[i].hidden = false;
      });
      select(current < 0 ? 0 : current, false);
    };
    var asAccordion = function () {
      list.removeAttribute("role");
      list.removeAttribute("aria-orientation");
      list.removeAttribute("aria-label");
      tabs.forEach(function (t, i) {
        t.parentNode.removeAttribute("role");
        t.removeAttribute("role");
        t.removeAttribute("aria-selected");
        t.removeAttribute("tabindex");
        t.parentNode.appendChild(panels[i]);
        panels[i].setAttribute("role", "region");
        panels[i].setAttribute("aria-labelledby", t.id);
        panels[i].removeAttribute("tabindex");
      });
      open(current);
    };
    var apply = function () {
      var next = wideSel.matches ? "tabs" : "accordion";
      if (next === mode) return;
      mode = next;
      sel.classList.toggle("is-tabs", mode === "tabs");
      sel.classList.toggle("is-accordion", mode === "accordion");
      if (mode === "tabs") asTabs(); else asAccordion();
    };

    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () {
        if (mode === "tabs") select(i, false);
        else open(current === i ? -1 : i);
      });
    });
    list.addEventListener("keydown", function (e) {
      if (mode !== "tabs") return;
      var i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      var n = tabs.length, to = -1;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") to = (i + 1) % n;
      else if (e.key === "ArrowUp" || e.key === "ArrowLeft") to = (i - 1 + n) % n;
      else if (e.key === "Home") to = 0;
      else if (e.key === "End") to = n - 1;
      if (to < 0) return;
      e.preventDefault();
      select(to, true);
    });
    apply();
    if (wideSel.addEventListener) wideSel.addEventListener("change", apply);
  }

  // Draw the view velocity chart when it comes into view.
  var chart = document.getElementById("velocity");
  if (chart) {
    var line = chart.querySelector(".line");
    var done = function () { chart.classList.add("is-drawn", "is-done"); };
    var len = 0;
    try { len = line.getTotalLength(); } catch (err) { len = 0; }
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!len || reduce || !("IntersectionObserver" in window)) {
      done();
    } else {
      // Dash exactly as long as the line, then drop the dash when drawn.
      line.style.setProperty("--len", String(Math.ceil(len) + 2));
      var draw = function () {
        chart.classList.add("is-drawn");
        line.addEventListener("transitionend", done, { once: true });
        setTimeout(done, 1600);
      };
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            draw();
            io.disconnect();
          }
        });
      }, { threshold: 0.35 });
      io.observe(chart);
    }
  }

  // "No email app?": copy the address. If copying is not allowed, show it as
  // text again and select it, so it can be copied by hand.
  [].slice.call(document.querySelectorAll(".copy-mail")).forEach(function (row) {
    var btn = row.querySelector(".copy-btn");
    var plain = row.querySelector(".copy-plain");
    var addr = row.querySelector(".copy-addr");
    var status = row.querySelector("[aria-live]");
    var timer;
    var copied = function () {
      btn.classList.add("is-copied");
      status.textContent = "Copied";
      clearTimeout(timer);
      timer = setTimeout(function () {
        btn.classList.remove("is-copied");
        status.textContent = "";
      }, 2000);
    };
    var byHand = function () {
      clearTimeout(timer);
      btn.hidden = true;
      plain.hidden = false;
      addr.focus();
      window.getSelection().selectAllChildren(addr);
      status.textContent = "Could not copy. The address is selected.";
    };
    btn.addEventListener("click", function () {
      if (!navigator.clipboard) { byHand(); return; }
      navigator.clipboard.writeText(addr.textContent).then(copied, byHand);
    });
    plain.hidden = true;
    btn.hidden = false;
  });

  var y = document.getElementById("y");
  if (y) y.textContent = String(new Date().getFullYear());
})();
