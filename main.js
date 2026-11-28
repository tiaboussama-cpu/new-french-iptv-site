(function () {
  var number = (window.SITE_WHATSAPP || "").replace(/\D/g, "");
  var brand = window.SITE_BRAND || "Meilleur IPTV";

  // Liens WhatsApp : le message est dans data-wa, l'URL est construite ici.
  function waLink(msg) {
    return number ? "https://wa.me/" + number + "?text=" + encodeURIComponent(msg) : null;
  }
  document.querySelectorAll("[data-wa]").forEach(function (el) {
    var url = waLink(el.getAttribute("data-wa") || "");
    if (url) {
      el.setAttribute("href", url);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    } else {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        alert("Numéro WhatsApp à configurer.");
      });
    }
  });

  // Bandeau d'information : fermeture mémorisée.
  var notice = document.getElementById("notice");
  try {
    if (notice && localStorage.getItem("notice-closed") === "1") notice.remove();
  } catch (e) {}
  var close = document.querySelector(".topbar-close");
  if (close && notice) {
    close.addEventListener("click", function () {
      notice.remove();
      try { localStorage.setItem("notice-closed", "1"); } catch (e) {}
    });
  }

  // Menu mobile.
  var toggle = document.querySelector(".menu-btn");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "✕" : "☰";
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "☰";
      });
    });
  }

  // FAQ : une seule question ouverte à la fois.
  document.querySelectorAll(".faq-list").forEach(function (list) {
    var items = list.querySelectorAll("details");
    items.forEach(function (d) {
      d.addEventListener("toggle", function () {
        if (d.open) items.forEach(function (o) { if (o !== d) o.open = false; });
      });
    });
  });

  // Filtres du blog (visuels : aucun article pour l'instant).
  document.querySelectorAll(".filter-chips .chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      document.querySelectorAll(".filter-chips .chip").forEach(function (c) { c.classList.remove("active"); });
      chip.classList.add("active");
    });
  });

  // Année du pied de page.
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
