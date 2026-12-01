// Progressive enhancement only: every link and section works without this file.
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.add("js");

  // Header: solid background once the page scrolls past the top.
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 24); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Mobile menu: close after choosing a link.
  document.querySelectorAll(".nav-mobile").forEach(function (menu) {
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) menu.removeAttribute("open");
    });
  });

  // Showcase: turn the anchor list into an accessible tab set.
  document.querySelectorAll("[data-tabs]").forEach(function (root) {
    var list = root.querySelector(".showcase-tabs");
    var tabs = Array.prototype.slice.call(root.querySelectorAll("[data-tab]"));
    if (!list || !tabs.length) return;
    list.setAttribute("role", "tablist");
    list.setAttribute("aria-label", "Bot output examples");

    var panels = tabs.map(function (tab) {
      var panel = document.getElementById(tab.getAttribute("href").slice(1));
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", panel.id);
      tab.id = "tab-" + panel.id;
      tab.parentElement.setAttribute("role", "presentation");
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", tab.id);
      panel.setAttribute("tabindex", "0");
      return panel;
    });

    function select(index, focus) {
      tabs.forEach(function (tab, i) {
        var on = i === index;
        tab.setAttribute("aria-selected", on ? "true" : "false");
        tab.setAttribute("tabindex", on ? "0" : "-1");
        panels[i].hidden = !on;
      });
      if (focus) tabs[index].focus();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function (e) { e.preventDefault(); select(i, false); });
      tab.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (i + 1) % tabs.length;
        if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
        if (e.key === "Home") next = 0;
        if (e.key === "End") next = tabs.length - 1;
        if (next !== null) { e.preventDefault(); select(next, true); }
      });
    });
    select(0, false);
  });

  // Guide: filter the command reference.
  var filter = document.getElementById("cmd-filter");
  if (filter) {
    var groups = Array.prototype.slice.call(document.querySelectorAll(".cmd-group"));
    var empty = document.getElementById("cmd-filter-empty");
    filter.addEventListener("input", function () {
      var q = filter.value.trim().toLowerCase().replace(/^\//, "");
      var shown = 0;
      groups.forEach(function (group) {
        var hits = 0;
        group.querySelectorAll(".cmd-list > div").forEach(function (row) {
          var match = !q || row.textContent.toLowerCase().indexOf(q) !== -1;
          row.hidden = !match;
          if (match) hits++;
        });
        group.hidden = hits === 0;
        if (q && hits) group.open = true;
        shown += hits;
      });
      if (empty) empty.hidden = shown !== 0;
    });
  }

  // Legal pages: build the section list from the document's headings.
  var legalToc = document.querySelector(".legal-toc");
  var legalHeadings = document.querySelectorAll(".legal-doc h2");
  if (legalToc && legalHeadings.length) {
    var list = legalToc.querySelector("ul");
    legalHeadings.forEach(function (h, i) {
      if (!h.id) h.id = "section-" + (i + 1);
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + h.id;
      a.textContent = h.textContent;
      li.appendChild(a);
      list.appendChild(li);
    });
    legalToc.hidden = false;
  }

  // Guide and legal pages: highlight the section being read in the table of contents.
  var tocLinks = document.querySelectorAll(".toc a[href^='#']");
  if (tocLinks.length && "IntersectionObserver" in window) {
    var byId = {};
    tocLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        tocLinks.forEach(function (a) { a.classList.remove("is-current"); });
        var link = byId[entry.target.id];
        if (link) link.classList.add("is-current");
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    Object.keys(byId).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }
})();
