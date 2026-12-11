// Shared header, footer, project grids and prev/next links.
// Edit the menu or contacts here once — every page picks them up.
(function () {
  var root = document.body.dataset.root || "./";
  var pageId = document.body.dataset.page || "";

  var NAV = [
    { id: "work", label: "Work", href: "work/" },
    { id: "reel", label: "Reel", href: "reel/" },
    { id: "about", label: "About", href: "about/" },
    { id: "contact", label: "Contact", href: "contact/" }
  ];

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  // ---- Header ----
  var header = document.getElementById("site-header");
  if (header) {
    var links = NAV.map(function (n) {
      var cur = n.id === pageId ? ' aria-current="page"' : "";
      return '<a href="' + root + n.href + '"' + cur + ">" + n.label + "</a>";
    }).join("");
    header.outerHTML =
      '<header class="site-header"><div class="wrap bar">' +
      '<a class="brand" href="' + root + '">Anna Tikhonova<span>Senior 3D Artist</span></a>' +
      '<button class="menu-toggle" aria-expanded="false" aria-controls="site-nav">Menu</button>' +
      '<nav id="site-nav" class="site-nav">' + links + "</nav>" +
      "</div></header>";
    var btn = document.querySelector(".menu-toggle");
    var nav = document.getElementById("site-nav");
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // ---- Footer ----
  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.outerHTML =
      '<footer class="site-footer"><div class="wrap bar">' +
      "<span>© " + new Date().getFullYear() + " Anna Tikhonova</span>" +
      '<span class="footer-links">' +
      '<a href="mailto:anntssscdo@gmail.com">Email</a>' +
      '<a href="https://www.linkedin.com/in/anna-tikhonova-57116127a" rel="noopener">LinkedIn</a>' +
      '<a href="https://t.me/anntssss" rel="noopener">Telegram</a>' +
      "</span></div></footer>";
  }

  // ---- Project grids ----
  var all = (window.PROJECTS || []).filter(function (p) { return !p.hidden; });

  function card(p) {
    var thumb = p.thumb
      ? '<img src="' + root + esc(p.thumb) + '" alt="' + esc(p.title) + '" loading="lazy">'
      : '<span class="ph-label">' + esc(p.title) + " cover</span>";
    var tag = p.group === "gallery" ? '<span class="tag">Shipped game</span>' : "";
    return (
      '<a class="card" href="' + root + "work/" + esc(p.slug) + '/">' +
      '<div class="card-media">' + thumb + "</div>" +
      '<div class="card-text"><h3>' + esc(p.title) + "</h3>" +
      "<p>" + esc(p.tagline) + "</p>" +
      '<p class="meta">' + tag + (p.year ? "<span>" + esc(p.year) + "</span>" : "") + "</p></div></a>"
    );
  }

  document.querySelectorAll("[data-grid]").forEach(function (grid) {
    var list = all;
    if (grid.dataset.grid === "featured") {
      var order = window.FEATURED_ORDER || [];
      list = all.filter(function (p) { return p.featured; })
        .sort(function (a, b) { return order.indexOf(a.slug) - order.indexOf(b.slug); })
        .slice(0, 6);
    }
    grid.innerHTML = list.map(card).join("");
  });

  // ---- Filters on the Work page (work/?tag=Animation opens a filtered view) ----
  var filters = document.querySelector("[data-filters]");
  var allGrid = document.querySelector('[data-grid="all"]');
  if (filters && allGrid) {
    var TAGS = ["All", "Characters", "Animation", "Environment", "Props"];
    var current = new URLSearchParams(location.search).get("tag") || "All";
    if (TAGS.indexOf(current) === -1) current = "All";
    var render = function () {
      filters.innerHTML = TAGS.map(function (t) {
        return '<button type="button" data-tag="' + t + '"' + (t === current ? ' aria-pressed="true"' : ' aria-pressed="false"') + ">" + t + "</button>";
      }).join("");
      var list = current === "All" ? all : all.filter(function (p) { return (p.tags || []).indexOf(current) !== -1; });
      allGrid.innerHTML = list.map(card).join("");
    };
    filters.addEventListener("click", function (ev) {
      var b = ev.target.closest("button[data-tag]");
      if (!b) return;
      current = b.dataset.tag;
      history.replaceState(null, "", current === "All" ? location.pathname : "?tag=" + current);
      render();
    });
    render();
  }

  // ---- Previous / next project ----
  var slug = document.body.dataset.slug;
  var pnav = document.querySelector("[data-project-nav]");
  if (slug && pnav) {
    var i = all.findIndex(function (p) { return p.slug === slug; });
    if (i !== -1) {
      var prev = all[(i - 1 + all.length) % all.length];
      var next = all[(i + 1) % all.length];
      pnav.innerHTML =
        '<a href="' + root + "work/" + prev.slug + '/">← ' + esc(prev.title) + "</a>" +
        '<a href="' + root + 'work/">All work</a>' +
        '<a href="' + root + "work/" + next.slug + '/">' + esc(next.title) + " →</a>";
    } else {
      pnav.innerHTML = '<a href="' + root + 'work/">← All work</a>';
    }
  }

  // ---- Links not ready yet ----
  document.querySelectorAll("[data-todo]").forEach(function (a) {
    a.addEventListener("click", function (ev) { ev.preventDefault(); });
    a.title = "Coming soon: " + a.dataset.todo;
  });
})();
