/* ==========================================================================
   Moteur du site — normalement tu n'as pas besoin d'y toucher.
   #                 → accueil, tous les projets
   #<categorie>      → accueil, un onglet (ex. #communication)
   #a-propos         → à propos
   #<id du projet>   → page d'un projet
   ========================================================================== */
{
  const vue = document.getElementById("vue");
  const e = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const cats = CATEGORIES.filter(c => PROJETS.some(p => p.categorie === c.id)); // onglets non vides
  const nomCat = id => (CATEGORIES.find(c => c.id === id) || {}).nom || "";

  /* ---------- Éléments communs ---------- */
  document.getElementById("nom-site").textContent = PROFIL.nom;
  document.getElementById("ecole").textContent = PROFIL.ecole || "";
  const mail = document.getElementById("mail-lien");
  mail.textContent = PROFIL.email; mail.href = "mailto:" + PROFIL.email;
  document.getElementById("liens").innerHTML =
    PROFIL.liens.map(l => `<a href="${e(l.url)}" target="_blank" rel="noopener">${e(l.label)} ↗</a>`).join("");
  document.getElementById("signature").textContent = `${PROFIL.nom} — ${PROFIL.statut}`;
  const copier = document.getElementById("copier");
  copier.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(PROFIL.email); copier.textContent = "Adresse copiée"; }
    catch { copier.textContent = PROFIL.email; }
    setTimeout(() => (copier.textContent = "Copier l'adresse"), 2200);
  });

  /* ---------- Accueil + onglets ---------- */
  function carte(p) {
    const boucles = (p.galeries || []).filter(g => g.disposition === "boucles").flatMap(g => g.videos);
    const v = (p.videos || [])[0] || boucles[0];
    const vign = p.vignette || p.couverture;
    const serie = (p.galeries || []).flatMap(g => g.images || []).map(i => i.src).filter(s => s !== vign);
    const nb = (p.galeries || []).reduce((t, g) => t + (g.images || []).length, 0);
    const badge = boucles.length ? `${boucles.length} vidéos` : v ? "Vidéo" : nb > 1 ? `${nb} ${p.sousCategorie === "Bande dessinée" ? "planches" : "images"}` : "";
    const n = String(PROJETS.indexOf(p) + 1).padStart(2, "0");
    const desc = [p.type, /^\[/.test(p.commanditaire || "") ? "" : p.commanditaire].filter(Boolean).join(" · ");
    const r = p.ratio || 1.33;
    return `
      <li style="--r:${r}"><a href="#${e(p.id)}" class="carte" ${v ? `data-video="${e(v.src)}"` : serie.length ? `data-flip="${e(JSON.stringify([vign, ...serie]))}"` : ""}>
        <div class="cadre" style="aspect-ratio:${r}">
          <img src="${e(vign)}" alt="" loading="lazy">
          ${badge ? `<span class="badge">${v ? "▶ " : ""}${e(badge)}</span>` : ""}
        </div>
        <h2><span>${n}</span>${e(p.titre)}</h2>
        <p>${e(desc)}</p>
      </a></li>`;
  }

  // Rangées « justifiées » : chaque image garde son format, sans recadrage,
  // et toutes les images d'une rangée ont la même hauteur.
  const RANGEE = 2.9; // plus ce chiffre est grand, plus il y a d'images par rangée (et plus elles sont petites)
  function grille(liste) {
    const rangs = []; let r = [], somme = 0;
    liste.forEach(p => {
      r.push(p); somme += p.ratio || 1.33;
      if (somme >= RANGEE) { rangs.push({ r, somme }); r = []; somme = 0; }
    });
    if (r.length) rangs.push({ r, somme, fin: true });
    return rangs.map(({ r, somme, fin }) => `<ul class="liste">${r.map(carte).join("")}${fin && somme < RANGEE ? `<li class="vide-fin" style="--r:${(RANGEE - somme).toFixed(2)}" aria-hidden="true"></li>` : ""}</ul>`).join("");
  }


  function index(liste) {
    return `<div class="index" id="index">
      <div class="entete"><span>N°</span><span>Titre</span><span>Catégorie</span><span>Format</span><span>Année</span></div>
      ${liste.map(p => {
        const n = PROJETS.indexOf(p) + 1;
        const nb = (p.galeries || []).reduce((t, g) => t + (g.images || g.videos || []).length, 0);
        const format = (p.videos || []).length ? "Vidéo" : (p.galeries || []).some(g => g.disposition === "boucles") ? `${nb} vidéos` : nb > 1 ? `${nb} ${p.sousCategorie === "Bande dessinée" ? "planches" : "images"}` : p.sousCategorie === "Bande dessinée" ? "1 planche" : "Image";
        return `<a href="#${e(p.id)}" data-apercu="${e(p.couverture)}"><span>${String(n).padStart(2, "0")}</span><strong>${e(p.titre)}</strong><span>${e(nomCat(p.categorie))}</span><span>${e(format)}</span><span>${/^\d{4}$/.test(p.annee) ? e(p.annee) : "—"}</span></a>`;
      }).join("")}
      <figure class="apercu" id="apercu"><img alt=""></figure>
    </div>`;
  }

  function accueil(catId) {
    const cat = cats.find(c => c.id === catId);
    const liste = cat ? PROJETS.filter(p => p.categorie === cat.id) : PROJETS;
    const onglet = (href, nom, n, actif) => `<a href="#${href}" ${actif ? 'aria-current="page"' : ""}>${e(nom)}<sup>${n}</sup></a>`;
    const vides = CATEGORIES.filter(c => !cats.includes(c));
    const contenu = cat && cat.sousCategories
      ? cat.sousCategories.map(sc => { const l = liste.filter(p => p.sousCategorie === sc); return l.length ? `<h2 class="famille">${e(sc)}<sup>${l.length}</sup></h2>${grille(l)}` : ""; }).join("")
        + grille(liste.filter(p => !cat.sousCategories.includes(p.sousCategorie)))
      : grille(liste);
    const infos = PROFIL.lignes || [];
    return `
    <div class="contenu">
      <section class="une">
        <div>
          <p class="sur-titre">Portfolio ${new Date().getFullYear()}</p>
          <h1>${e(PROFIL.nom)}</h1>
          <p class="accroche">${e(PROFIL.accroche || PROFIL.statut)}</p>
        </div>
        <dl class="infos">
          ${infos.map(([g, d]) => `<div><dt>${e(g)}</dt><dd>${e(d)}</dd></div>`).join("")}
          ${PROFIL.stageCourt ? `<div class="stage"><dt>Stage recherché</dt><dd>${e(PROFIL.stageCourt)}</dd></div>` : ""}
        </dl>
      </section>
      <div class="barre-projets" id="onglets">
        <nav class="onglets" aria-label="Catégories">
          ${onglet("", "Tous les projets", PROJETS.length, !cat)}
          ${cats.map(c => onglet(c.id, c.nom, PROJETS.filter(p => p.categorie === c.id).length, cat === c)).join("")}
          ${vides.map(c => `<span class="vide">${e(c.nom)}</span>`).join("")}
        </nav>
      </div>
      ${cat ? `<p class="cat-intro">${e(cat.intro)}</p>` : ""}
      ${contenu}
    </div>`;
  }

  // Aperçu d'image au survol d'une ligne de la liste
  vue.addEventListener("pointerover", ev => {
    const l = ev.target.closest(".index a"); const ap = document.getElementById("apercu");
    if (!ap) return;
    if (!l) { ap.classList.remove("visible"); return; }
    ap.querySelector("img").src = l.dataset.apercu;
    ap.style.top = (l.offsetTop - 40) + "px";
    ap.classList.add("visible");
  });
  vue.addEventListener("pointerleave", () => document.getElementById("apercu")?.classList.remove("visible"), true);

  // Aperçu au survol : la vidéo se lance en silence, ou la série défile.
  let minuteur = null;
  vue.addEventListener("pointerover", ev => {
    const c = ev.target.closest(".carte");
    if (!c || c.contains(ev.relatedTarget) || ev.pointerType === "touch") return;
    const cadre = c.querySelector(".cadre");
    if (c.dataset.video) {
      let v = cadre.querySelector("video");
      if (!v) { v = document.createElement("video"); Object.assign(v, { muted: true, loop: true, playsInline: true, src: c.dataset.video }); cadre.append(v); }
      v.play().then(() => v.classList.add("joue")).catch(() => {});
    } else if (c.dataset.flip) {
      const imgs = JSON.parse(c.dataset.flip), img = cadre.querySelector("img");
      let i = 0; clearInterval(minuteur); cadre.classList.add("flip");
      minuteur = setInterval(() => { i = (i + 1) % imgs.length; img.src = imgs[i]; cadre.classList.toggle("couv", i === 0); }, 700);
    }
  });
  vue.addEventListener("pointerout", ev => {
    const c = ev.target.closest(".carte");
    if (!c || c.contains(ev.relatedTarget)) return;
    const v = c.querySelector("video");
    if (v) { v.pause(); v.classList.remove("joue"); }
    if (c.dataset.flip) { clearInterval(minuteur); c.querySelector(".cadre").classList.remove("flip"); c.querySelector("img").src = JSON.parse(c.dataset.flip)[0]; }
  });

  /* ---------- Page projet ---------- */
  let zoomListe = [];
  function galerie(g) {
    if (g.disposition === "boucles") return `<section class="bloc">${g.titre ? `<h3>${e(g.titre)}</h3>` : ""}<div class="boucles">${g.videos.map((v, k) => `
      <figure><video muted loop playsinline preload="metadata" poster="${e(v.poster || "")}" src="${e(v.src)}"></video>
        <figcaption><b>${String(k + 1).padStart(2, "0")}</b> ${e(v.legende || "")}<span class="son">Son : clic sur la vidéo</span></figcaption></figure>`).join("")}</div></section>`;
    const debut = zoomListe.length;
    zoomListe.push(...g.images);
    const fig = (im, k) => `
      <figure style="--ar:1.4">
        <button type="button" data-zoom="${debut + k}"><img src="${e(im.src)}" alt="${e(im.legende)}" loading="lazy"></button>
        ${im.legende ? `<figcaption><b>${String(k + 1).padStart(2, "0")}</b> ${e(im.legende)}</figcaption>` : ""}
      </figure>`;
    if (g.disposition === "serie") {
      const rangs = [];
      const n = g.parRangee || 3;
      for (let i = 0; i < g.images.length; i += n) rangs.push(g.images.slice(i, i + n).map((im, j) => fig(im, i + j)).join(""));
      return `<section class="bloc${n === 1 ? " seule" : ""}">${g.titre ? `<h3>${e(g.titre)}</h3>` : ""}${rangs.map(r => `<div class="rangee">${r}</div>`).join("")}</section>`;
    }
    return `<section class="bloc">${g.titre ? `<h3>${e(g.titre)}</h3>` : ""}<div class="grille">${g.images.map(fig).join("")}</div></section>`;
  }

  function projet(p) {
    zoomListe = [];
    const i = PROJETS.indexOf(p);
    const prec = PROJETS[(i - 1 + PROJETS.length) % PROJETS.length];
    const suiv = PROJETS[(i + 1) % PROJETS.length];
    const fiche = [["Année", p.annee], ["Type", p.type], ["Pour", p.commanditaire], ["Équipe", p.equipe], ["Outils", (p.outils || []).join(", ")]]
      .filter(([, v]) => v).map(([a, b]) => `<div><dt>${a}</dt><dd>${e(b)}</dd></div>`).join("");
    const texte = `<div class="texte">${(p.description || []).map(t => `<p>${e(t)}</p>`).join("")}
      ${p.lien ? `<a class="bouton" href="${e(p.lien.url)}" target="_blank" rel="noopener">${e(p.lien.label)} ↗</a>` : ""}</div>`;
    const vids = p.videos || [];
    const lecteur = v => `<video controls playsinline preload="metadata" poster="${e(v.poster || "")}" src="${e(v.src)}"></video>`;
    let media;
    if (vids[0] && vids[0].format === "vertical") {
      media = `<div class="media-v"><div class="ecran-v">${lecteur(vids[0])}</div>${texte}</div>` + vids.slice(1).map(v => `<div class="ecran-h">${lecteur(v)}</div>`).join("");
    } else if (vids.length) {
      media = vids.map(v => `<div class="ecran-h">${lecteur(v)}</div>`).join("") + `<div class="partie">${texte}</div>`;
    } else {
      media = `<div class="partie">${texte}</div>`;
    }
    return `
    <article class="contenu">
      <a class="retour" href="#${e(p.categorie)}">← ${e(nomCat(p.categorie))}</a>
      <header class="projet-tete">
        <div><h1>${e(p.titre)}</h1><p class="resume">${e(p.resume)}</p></div>
        <dl class="fiche">${fiche}</dl>
      </header>
      ${media}
      ${(p.galeries || []).map(galerie).join("")}
      <nav class="suivant" aria-label="Autres projets">
        <a href="#${e(prec.id)}"><small>← Précédent</small><strong>${e(prec.titre)}</strong></a>
        <a href="#${e(suiv.id)}"><small>Suivant →</small><strong>${e(suiv.titre)}</strong></a>
      </nav>
    </article>`;
  }

  // Les images d'une série s'alignent à la même hauteur (largeur selon leur format)
  function ajusterSeries() {
    vue.querySelectorAll(".rangee img, .grille img").forEach(img => {
      const fixer = () => img.naturalWidth && img.closest("figure").style.setProperty("--ar", (img.naturalWidth / img.naturalHeight).toFixed(3));
      img.complete ? fixer() : img.addEventListener("load", fixer, { once: true });
    });
  }

  // Boucles vidéo : jouent quand elles sont à l'écran ; un clic remet le son (et coupe les autres)
  const obsBoucles = new IntersectionObserver(es => es.forEach(en => en.isIntersecting ? en.target.play().catch(() => {}) : en.target.pause()), { threshold: .3 });
  function preparerBoucles() {
    vue.querySelectorAll(".boucles video").forEach(v => {
      obsBoucles.observe(v);
      v.addEventListener("click", () => {
        const allumer = v.muted;
        vue.querySelectorAll(".boucles video").forEach(o => { o.muted = true; o.closest("figure").classList.remove("sonore"); });
        if (allumer) { v.muted = false; v.currentTime = 0; v.play().catch(() => {}); v.closest("figure").classList.add("sonore"); }
      });
    });
  }

  /* ---------- À propos ---------- */
  const apropos = () => `
    <div class="contenu apropos">
      <figure class="portrait" style="margin:0"><img src="${e(PROFIL.portrait)}" alt="Portrait de ${e(PROFIL.nom)}"></figure>
      <div>
        <h1>À propos</h1>
        <div class="bio">${PROFIL.bio.map(t => `<p>${e(t)}</p>`).join("")}<p>${e(PROFIL.stage)}</p></div>
        <div class="colonnes">
          ${PROFIL.competences.map(g => `<div><h2>${e(g.groupe)}</h2><ul>${g.items.map(x => `<li>${e(x)}</li>`).join("")}</ul></div>`).join("")}
          <div><h2>Parcours</h2><ul>${PROFIL.parcours.map(x => `<li>${e(x.titre)}<small>${e(x.annee)} — ${e(x.lieu)}</small></li>`).join("")}</ul></div>
        </div>
      </div>
    </div>`;

  /* ---------- Routeur ---------- */
  let surAccueil = false;
  function afficher() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h === "contact" && vue.innerHTML) { document.getElementById("contact").scrollIntoView(); return; }
    const p = PROJETS.find(x => x.id === h);
    const etaitAccueil = surAccueil;
    let lien = "accueil";
    surAccueil = false;
    clearInterval(minuteur);
    if (p) { vue.innerHTML = projet(p); lien = ""; document.title = `${p.titre} — ${PROFIL.nom}`; ajusterSeries(); preparerBoucles(); }
    else if (h === "a-propos") { vue.innerHTML = apropos(); lien = "a-propos"; document.title = `À propos — ${PROFIL.nom}`; }
    else { vue.innerHTML = accueil(h); surAccueil = true; const c = cats.find(c => c.id === h); document.title = `${c ? c.nom + " — " : ""}${PROFIL.nom} — Portfolio`; }
    document.querySelectorAll(".barre nav a").forEach(a => a.toggleAttribute("aria-current", a.dataset.lien === lien));
    if (h === "contact") document.getElementById("contact").scrollIntoView();
    else if (surAccueil && (etaitAccueil || cats.some(c => c.id === h))) {
      // changement d'onglet : on reste au niveau des onglets
      const o = document.getElementById("onglets"); if (o.getBoundingClientRect().top < 0 || !etaitAccueil) o.scrollIntoView();
    } else window.scrollTo(0, 0);
  }

  /* ---------- Visionneuse ---------- */
  const vis = document.getElementById("visionneuse");
  const visImg = vis.querySelector("img"), visTxt = vis.querySelector("p");
  let pos = 0, retour = null;
  vue.addEventListener("click", ev => { const b = ev.target.closest("[data-zoom]"); if (b) ouvrir(+b.dataset.zoom, b); });
  const montrer = () => { const im = zoomListe[pos]; visImg.src = im.src; visImg.alt = im.legende; visTxt.textContent = `${pos + 1} / ${zoomListe.length}${im.legende ? " — " + im.legende : ""}`; };
  function ouvrir(k, b) { pos = k; retour = b; montrer(); vis.classList.add("ouverte"); vis.querySelector(".fermer").focus(); }
  function fermer() { vis.classList.remove("ouverte"); retour?.focus?.(); }
  const bouger = d => { pos = (pos + d + zoomListe.length) % zoomListe.length; montrer(); };
  vis.querySelector(".fermer").addEventListener("click", fermer);
  vis.querySelector(".prec").addEventListener("click", () => bouger(-1));
  vis.querySelector(".suiv").addEventListener("click", () => bouger(1));
  vis.addEventListener("click", ev => { if (ev.target === vis) fermer(); });
  document.addEventListener("keydown", ev => {
    if (!vis.classList.contains("ouverte")) return;
    if (ev.key === "Escape") fermer();
    if (ev.key === "ArrowLeft") bouger(-1);
    if (ev.key === "ArrowRight") bouger(1);
  });

  window.addEventListener("hashchange", afficher);
  afficher();
}
