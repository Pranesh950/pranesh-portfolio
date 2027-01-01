// Mobile menu toggle
(function () {
  var btn = document.querySelector(".menu-btn");
  var menu = document.querySelector(".mobile-menu");
  if (!btn || !menu) return;
  function setOpen(open) {
    menu.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
  }
  btn.addEventListener("click", function () {
    setOpen(!menu.classList.contains("is-open"));
  });
  menu.addEventListener("click", function (e) {
    if (e.target.tagName === "A" || e.target === menu) setOpen(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setOpen(false);
  });
})();

// macOS-style dock magnification
(function () {
  var dock = document.querySelector(".dh-dock");
  if (!dock) return;
  var items = Array.prototype.slice.call(dock.querySelectorAll("a"));
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  function reset() {
    items.forEach(function (a) { a.style.setProperty("--s", "1"); });
  }
  function onMove(e) {
    var x = e.clientX;
    items.forEach(function (a) {
      var r = a.getBoundingClientRect();
      var center = r.left + r.width / 2;
      var d = Math.abs(x - center);
      var s = 1 + 0.34 * Math.exp(-(d * d) / (2 * 52 * 52));
      a.style.setProperty("--s", s.toFixed(3));
    });
  }
  dock.addEventListener("mousemove", onMove);
  dock.addEventListener("mouseleave", reset);
  dock.addEventListener("blur", reset, true);
})();

// GitHub contribution heatmap
(function () {
  var grid = document.getElementById("gh-grid");
  var dataEl = document.getElementById("gh-data");
  if (!grid || !dataEl) return;
  var data = JSON.parse(dataEl.textContent);
  var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var start = new Date(data.start + "T00:00:00Z");
  var fragment = document.createDocumentFragment();
  data.counts.forEach(function (count, i) {
    var cell = document.createElement("div");
    cell.className = "gh-cell";
    cell.dataset.level = data.levels[i];
    var d = new Date(start.getTime() + i * 86400000);
    cell.title = count + " contribution" + (count === 1 ? "" : "s") + " on " + months[d.getUTCMonth()] + " " + d.getUTCDate() + ", " + d.getUTCFullYear();
    fragment.appendChild(cell);
  });
  grid.appendChild(fragment);
})();

// Highlight the page link in the top nav
(function () {
  var links = document.querySelectorAll(".topnav-link[href]");
  var path = location.pathname.split("/").pop() || "index.html";
  links.forEach(function (a) {
    if (a.getAttribute("href") === path) a.classList.add("is-active");
  });
})();
