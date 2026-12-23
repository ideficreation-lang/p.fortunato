/* Site P. Fortunato — bilingue FR / EN.
   Tout le contenu vient de data/site.json et data/oeuvres.json, modifiables depuis l'administration (Pages CMS).
   Les champs anglais finissent par _en ; s'ils sont vides, le texte français est affiché. */
(function () {
  const app = document.getElementById("app");
  let SITE = {}, WORKS = [];

  const UI = {
    fr: { works: "Œuvres", artist: "Artiste", contact: "Contact", view: "Voir les œuvres", back: "← Œuvres",
          prev: "← Précédente", next: "Suivante →", ask: "Demander des informations", pdf: "Télécharger le dossier (PDF)",
          serie: "Série", year: "Année", technique: "Technique", dims: "Dimensions", status: "Statut", price: "Prix",
          visit: "Les œuvres peuvent être vues à l'atelier sur rendez-vous. Photographies haute définition et dossier complet sur demande.",
          error: "Le contenu n'a pas pu être chargé.", painting: "Peintures",
          st: { "Disponible": "Disponible", "Réservé": "Réservé", "Vendu": "Vendu", "En cours": "En cours d'achèvement", "Collection de l'artiste": "Collection de l'artiste" } },
    en: { works: "Works", artist: "Artist", contact: "Contact", view: "View works", back: "← Works",
          prev: "← Previous", next: "Next →", ask: "Enquire about this work", pdf: "Download portfolio (PDF, in French)",
          serie: "Series", year: "Year", technique: "Medium", dims: "Dimensions", status: "Status", price: "Price",
          visit: "Works can be viewed at the studio by appointment. High-resolution images and a full portfolio are available on request.",
          error: "The content could not be loaded.", painting: "Paintings",
          st: { "Disponible": "Available", "Réservé": "Reserved", "Vendu": "Sold", "En cours": "Work in progress", "Collection de l'artiste": "Artist's collection" } },
  };

  let LANG = "fr";
  try { LANG = localStorage.getItem("lang") || ""; } catch (e) {}
  if (!["fr", "en"].includes(LANG)) LANG = /^fr/i.test(navigator.language || "fr") ? "fr" : "en";
  const T = () => UI[LANG];
  // valeur localisée : champ_en en anglais s'il est rempli, sinon le champ français
  const L = (o, k) => (LANG === "en" && o && o[k + "_en"]) ? o[k + "_en"] : (o ? o[k] : "");

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const src = p => String(p || "").replace(/^\/+/, "");
  const paras = t => String(t || "").split(/\n\s*\n/).filter(x => x.trim()).map(x => `<p>${esc(x.trim()).replace(/\n/g, "<br>")}</p>`).join("");
  const slugify = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const dims = w => (w.largeur && w.hauteur) ? `${w.largeur} × ${w.hauteur} cm` : "";
  const money = n => new Intl.NumberFormat(LANG === "en" ? "en-GB" : "fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
  const status = w => T().st[w.statut] || w.statut;
  const subtitle = w => (LANG === "en" && w.titre_en) ? w.titre_en : "";

  function priceLine(w) {
    if (w.statut === "Vendu" || w.statut === "Collection de l'artiste") return status(w);
    if (w.afficher_prix && w.prix) return money(w.prix);
    return L(SITE, "mention_prix") || (LANG === "en" ? "Price on request" : "Prix sur demande");
  }
  function dot(w) {
    if (w.statut === "Vendu") return `<span class="dot" title="${esc(status(w))}"></span>`;
    if (w.statut === "Réservé") return `<span class="dot res" title="${esc(status(w))}"></span>`;
    return "";
  }

  function series() {
    const listed = (SITE.series || []).map(s => s.nom);
    const extra = [...new Set(WORKS.map(w => w.serie).filter(n => n && !listed.includes(n)))];
    return [...(SITE.series || []), ...extra.map(n => ({ nom: n }))].filter(s => WORKS.some(w => w.serie === s.nom));
  }
  const serieName = nom => { const s = (SITE.series || []).find(x => x.nom === nom); return s ? L(s, "nom") : nom; };

  // ---------- pages ----------
  function home() {
    const first = WORKS[0], s0 = series()[0];
    return `<section class="hero">
      <div class="txt">
        <div class="eyebrow">${esc(L(SITE, "accroche") || T().painting)}</div>
        <h1>${esc(SITE.nom)}</h1>
        ${s0 ? `<div class="eyebrow sub">${esc(L(s0, "nom"))}${s0.periode ? ", " + esc(s0.periode) : ""}</div>` : ""}
        <a class="cta" href="#oeuvres">${T().view}</a>
      </div>
      <a class="img" href="#oeuvres"><img src="${esc(src(SITE.image_accueil || (first && first.image)))}" alt="${esc(SITE.nom)}"></a>
    </section>`;
  }

  function list() {
    return `<div class="wrap">${series().map(s => {
      const ws = WORKS.filter(w => w.serie === s.nom);
      return `<section class="serie" id="${slugify(s.nom)}">
        <div class="serie-head">
          <div><h2>${esc(L(s, "nom"))}</h2>${s.periode ? `<div class="eyebrow">${esc(s.periode)}</div>` : ""}</div>
          <div class="prose">${paras(L(s, "texte"))}</div>
        </div>
        <div class="grid">${ws.map(w => `<a class="card" href="#oeuvre-${w.slug}">
          <div class="tile"><img loading="lazy" src="${esc(src(w.image))}" alt="${esc(w.titre)}"></div>
          <div class="cap"><span class="t">${dot(w)}${esc(w.titre)}</span><span class="d">${esc(w.annee || "")}</span></div>
          <div class="cap" style="margin-top:2px"><span class="d">${esc(subtitle(w) || dims(w))}</span>${subtitle(w) ? `<span class="d">${esc(dims(w))}</span>` : ""}</div>
        </a>`).join("")}</div>
      </section>`;
    }).join("")}</div>`;
  }

  function work(slug) {
    const i = WORKS.findIndex(w => w.slug === slug);
    if (i < 0) return list();
    const w = WORKS[i], prev = WORKS[(i - 1 + WORKS.length) % WORKS.length], next = WORKS[(i + 1) % WORKS.length];
    const subject = encodeURIComponent(`${w.titre} (${w.annee || ""})`);
    const t = T();
    const rows = [[t.serie, serieName(w.serie)], [t.year, w.annee], [t.technique, L(w, "technique")], [t.dims, dims(w)], ["", L(w, "precisions")], [t.status, status(w)], [t.price, priceLine(w)]]
      .filter(r => r[1]);
    const canAsk = SITE.email && !["Vendu", "Collection de l'artiste"].includes(w.statut);
    return `<div class="work" style="padding-left:var(--pad);padding-right:var(--pad)">
      <div class="stage"><img src="${esc(src(w.image))}" alt="${esc(w.titre)}" data-zoom></div>
      <div class="info">
        <a class="eyebrow" href="#oeuvres">${t.back}</a>
        <h1 style="margin-top:22px">${esc(w.titre)}</h1>
        ${subtitle(w) ? `<div class="trans">${esc(subtitle(w))}</div>` : ""}
        <dl>${rows.map(r => `<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join("")}</dl>
        ${L(w, "texte") ? `<div class="note prose">${paras(L(w, "texte"))}</div>` : ""}
        ${canAsk ? `<a class="btn" href="mailto:${esc(SITE.email)}?subject=${subject}">${t.ask}</a>` : ""}
        <div class="pager"><a href="#oeuvre-${prev.slug}">${t.prev}</a><a href="#oeuvre-${next.slug}">${t.next}</a></div>
      </div>
    </div>`;
  }

  function artiste() {
    const pdf = SITE.dossier_pdf ? `<div class="dl"><a class="btn" href="${esc(src(SITE.dossier_pdf))}" target="_blank" rel="noopener">${T().pdf}</a></div>` : "";
    return `<div class="wrap split">
      <div><div class="eyebrow">${T().artist}</div><h1 style="margin-top:18px">${esc(SITE.nom)}</h1></div>
      <div>
        <div class="block prose">${paras(L(SITE, "bio"))}${L(SITE, "citation") ? `<blockquote>${esc(L(SITE, "citation"))}</blockquote>` : ""}</div>
        ${series().filter(s => L(s, "texte")).map(s => `<div class="block"><h2>${esc(L(s, "nom"))}${s.periode ? " — " + esc(s.periode) : ""}</h2><div class="prose">${paras(L(s, "texte"))}</div></div>`).join("")}
        ${pdf}
      </div>
    </div>`;
  }

  function contact() {
    const items = [];
    if (SITE.email) items.push(`<a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>`);
    if (SITE.telephone) items.push(`<a href="tel:${esc(SITE.telephone.replace(/\s/g, ""))}">${esc(SITE.telephone)}</a>`);
    if (SITE.instagram) items.push(`<a href="https://www.instagram.com/${esc(SITE.instagram.replace(/^@/, ""))}/" target="_blank" rel="noopener">Instagram</a>`);
    return `<div class="wrap split">
      <div><div class="eyebrow">${T().contact}</div><h1 style="margin-top:18px">${esc(SITE.nom)}</h1></div>
      <div>
        <div class="contact-list">${items.map(x => `<div>${x}</div>`).join("")}</div>
        ${SITE.ville ? `<p class="eyebrow" style="margin-top:28px">${esc(SITE.ville)}</p>` : ""}
        <div class="prose" style="margin-top:40px"><p>${T().visit}</p></div>
        ${SITE.dossier_pdf ? `<div class="dl"><a class="btn" href="${esc(src(SITE.dossier_pdf))}" target="_blank" rel="noopener">${T().pdf}</a></div>` : ""}
      </div>
    </div>`;
  }

  // ---------- routeur ----------
  function render(keepScroll) {
    const h = location.hash.replace(/^#\/?/, "");
    const parts = h.startsWith("oeuvre-") ? ["oeuvre", h.slice(7)] : h.split("/");
    const page = parts[0] || "";
    const t = T();
    let html, title = SITE.nom;
    if (page === "oeuvres") { html = list(); title = `${t.works} — ${SITE.nom}`; }
    else if (page === "oeuvre") { html = work(parts[1]); const w = WORKS.find(x => x.slug === parts[1]); title = w ? `${w.titre} — ${SITE.nom}` : title; }
    else if (page === "artiste") { html = artiste(); title = `${t.artist} — ${SITE.nom}`; }
    else if (page === "contact") { html = contact(); title = `${t.contact} — ${SITE.nom}`; }
    else { html = home(); title = `${SITE.nom} — ${L(SITE, "accroche") || t.painting}`; }
    document.documentElement.lang = LANG;
    document.body.classList.toggle("home", !page);
    document.querySelectorAll("[data-nav]").forEach(a => {
      a.textContent = t[{ oeuvres: "works", artiste: "artist", contact: "contact" }[a.dataset.nav]];
      a.classList.toggle("on", a.dataset.nav === page || (page === "oeuvre" && a.dataset.nav === "oeuvres"));
    });
    document.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("on", b.dataset.lang === LANG));
    document.querySelectorAll("[data-g]").forEach(a => a.textContent = "short" in a.dataset
      ? (LANG === "en" ? "3D gallery" : "Galerie 3D")
      : (LANG === "en" ? "Virtual gallery" : "Galerie virtuelle"));
    document.querySelectorAll(".menu-btn").forEach(b => b.textContent = LANG === "en" ? "Menu" : "Menu");
    setMenu(false);
    document.title = title;
    app.innerHTML = html;
    if (!keepScroll) { app.style.animation = "none"; app.offsetHeight; app.style.animation = ""; window.scrollTo(0, 0); }
  }

  // menu repliable sur mobile
  const top = document.querySelector(".top"), menuBtn = document.querySelector(".menu-btn");
  function setMenu(open) {
    top.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.textContent = open ? (LANG === "en" ? "Close" : "Fermer") : "Menu";
  }
  menuBtn.addEventListener("click", () => setMenu(!top.classList.contains("open")));
  document.querySelectorAll("#menu a").forEach(a => a.addEventListener("click", () => setMenu(false)));

  document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => {
    LANG = b.dataset.lang;
    try { localStorage.setItem("lang", LANG); } catch (e) {}
    render(true);
  }));

  // visionneuse
  const viewer = document.getElementById("viewer");
  document.addEventListener("click", e => {
    const z = e.target.closest("[data-zoom]");
    if (z) { viewer.querySelector("img").src = z.src; viewer.hidden = false; return; }
    if (!viewer.hidden && e.target.closest("#viewer")) viewer.hidden = true;
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") viewer.hidden = true;
    if (!location.hash.startsWith("#oeuvre-") || !viewer.hidden) return;
    const a = document.querySelectorAll(".pager a");
    if (e.key === "ArrowLeft" && a[0]) location.hash = a[0].getAttribute("href");
    if (e.key === "ArrowRight" && a[1]) location.hash = a[1].getAttribute("href");
  });

  Promise.all([
    fetch("data/site.json", { cache: "no-cache" }).then(r => r.json()),
    fetch("data/oeuvres.json", { cache: "no-cache" }).then(r => r.json()),
  ]).then(([site, works]) => {
    SITE = site;
    const seen = {};
    WORKS = (Array.isArray(works) ? works : []).filter(w => w && w.titre && w.visible !== false).map(w => {
      let s = slugify(w.titre) || "oeuvre";
      if (seen[s]) s += "-" + (++seen[s]); else seen[s] = 1;
      return { ...w, slug: s };
    });
    document.querySelectorAll("[data-nom]").forEach(n => n.textContent = SITE.nom);
    document.querySelector("[data-copyright]").textContent = `© ${new Date().getFullYear()} ${SITE.nom}`;
    window.addEventListener("hashchange", () => render(false));
    render(false);
  }).catch(() => { app.innerHTML = `<div class="wrap"><p>${T().error}</p></div>`; });
})();
