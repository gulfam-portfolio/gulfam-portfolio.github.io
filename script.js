(function () {
  const S = SITE;
  const $ = (id) => document.getElementById(id);
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const initials = S.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  // ---------- text ----------
  document.title = `${S.name} — ${S.role}`;
  $("brand").textContent = initials;
  $("heroRole").textContent = S.role;
  $("heroName").textContent = S.name;
  $("heroTag").textContent = S.tagline;
  $("footName").textContent = `© ${S.name}`;
  $("year").textContent = new Date().getFullYear();
  $("stats").innerHTML = S.stats.map((s) => `<div class="stat"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("");
  if (!S.stats.length) $("stats").remove();

  $("aboutText").innerHTML = S.about.map((p) => `<p>${esc(p)}</p>`).join("");
  $("avatar").innerHTML = S.photo ? `<img src="${esc(S.photo)}" alt="${esc(S.name)}">` : initials;
  $("services").innerHTML = S.services
    .map((s, i) => `<div class="service reveal"><i>0${i + 1}</i><h4>${esc(s.title)}</h4><p>${esc(s.text)}</p></div>`).join("");

  const timeline = (list) => list.map((e) => `
    <div class="t-item reveal">
      <div class="t-period">${esc(e.period)}</div>
      <h4>${esc(e.title)}</h4>
      <div class="t-place">${esc(e.place)}</div>
      ${e.points && e.points.length ? `<ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
    </div>`).join("");
  $("experience").innerHTML = timeline(S.experience);
  $("education").innerHTML = timeline(S.education);
  const chips = (l) => l.map((x) => `<span>${esc(x)}</span>`).join("");
  $("skills").innerHTML = chips(S.skills);
  $("tools").innerHTML = chips(S.tools);
  $("languages").innerHTML = chips(S.languages);

  const rb = $("resumeBtn");
  if (S.resumePdf) { rb.href = S.resumePdf; rb.setAttribute("download", ""); }
  else { rb.href = "resume.html"; rb.textContent = "Open printable resume ↗"; }

  // ---------- contact ----------
  const links = [
    S.email && { label: "✉ Email me", href: `mailto:${S.email}`, primary: true },
    S.whatsapp && { label: "WhatsApp", href: `https://wa.me/${S.whatsapp}` },
    S.instagram && { label: "Instagram", href: S.instagram },
    S.youtube && { label: "YouTube", href: S.youtube },
    S.linkedin && { label: "LinkedIn", href: S.linkedin }
  ].filter(Boolean);
  $("contactBtns").innerHTML = links
    .map((l) => `<a class="btn ${l.primary ? "btn-primary" : "btn-ghost"}" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("");

  // ---------- video helpers ----------
  const ytId = (u) => (u.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/) || [])[1];
  const driveId = (u) => (u.match(/\/d\/([\w-]+)/) || u.match(/id=([\w-]+)/) || [])[1];
  const thumbOf = (v) => v.thumb || (v.type === "youtube" && ytId(v.src) ? `https://i.ytimg.com/vi/${ytId(v.src)}/hqdefault.jpg` : "");
  const labels = { reels: "Reel", documentary: "Documentary", motion: "Motion Graphics", ads: "Promo / Ad" };

  // ---------- grid ----------
  const vids = [...S.videos].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  $("grid").innerHTML = vids.map((v, i) => {
    const wide = v.ratio === "16:9";
    const cls = ["card", "reveal", wide ? "wide" : "", v.featured ? "featured" : ""].join(" ");
    const preview = v.type === "file" ? `<video class="media" muted loop playsinline preload="none" src="${esc(v.src)}"></video>` : "";
    return `<article class="${cls}" data-i="${i}" data-cat="${esc(v.category)}">
      <img class="media" loading="lazy" src="${esc(thumbOf(v))}" alt="${esc(v.title)}">
      ${preview}
      <div class="play">▶</div>
      <div class="overlay"><span class="tag">${esc(labels[v.category] || v.category)}${v.client ? " · " + esc(v.client) : ""}</span><h3>${esc(v.title)}</h3></div>
    </article>`;
  }).join("");

  // hover preview (desktop only)
  const canHover = matchMedia("(hover:hover)").matches;
  document.querySelectorAll(".card").forEach((card) => {
    const pv = card.querySelector("video");
    if (pv && canHover) {
      card.addEventListener("mouseenter", () => { pv.play().then(() => card.classList.add("playing")).catch(() => {}); });
      card.addEventListener("mouseleave", () => { pv.pause(); card.classList.remove("playing"); });
    }
    card.addEventListener("click", () => openVideo(vids[card.dataset.i]));
  });

  // masonry: each card spans as many 4px rows as its height needs
  function layout() {
    document.querySelectorAll(".card:not(.hidden)").forEach((c) => {
      c.style.gridRowEnd = "";
      c.style.gridRowEnd = `span ${Math.ceil((c.getBoundingClientRect().height + 18) / 4)}`;
    });
  }
  addEventListener("resize", layout);
  addEventListener("load", layout);
  layout();

  // filters
  $("filters").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    document.querySelectorAll("#filters button").forEach((x) => x.classList.toggle("active", x === b));
    document.querySelectorAll(".card").forEach((c) => c.classList.toggle("hidden", b.dataset.f !== "all" && c.dataset.cat !== b.dataset.f));
    layout();
  });

  // ---------- lightbox ----------
  const lb = $("lightbox"), body = $("lbBody");
  function openVideo(v) {
    const r = v.ratio === "9:16" ? "r916" : "r169";
    let html = "";
    if (v.type === "youtube") html = `<iframe class="${r}" src="https://www.youtube.com/embed/${ytId(v.src)}?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
    else if (v.type === "drive") html = `<iframe class="${r}" src="https://drive.google.com/file/d/${driveId(v.src)}/preview" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
    else html = `<video class="${r}" src="${esc(v.src)}" controls autoplay playsinline></video>`;
    body.innerHTML = html;
    $("lbInfo").innerHTML = v.title ? `<h3>${esc(v.title)}</h3><p>${esc(v.desc || "")}</p>` : "";
    lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("heroVideo").pause();
  }
  function closeVideo() {
    body.innerHTML = ""; lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = ""; $("heroVideo").play().catch(() => {});
  }
  $("lbClose").onclick = closeVideo;
  lb.addEventListener("click", (e) => { if (e.target === lb) closeVideo(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape") closeVideo(); });

  // ---------- hero showreel ----------
  const hv = $("heroVideo");
  if (S.showreel) {
    hv.src = S.showreel;
    $("playReel").onclick = () => openVideo({ type: "file", src: S.showreel, ratio: "16:9", title: "Showreel" });
  } else { hv.remove(); $("playReel").remove(); }

  // ---------- nav + reveal ----------
  const nav = document.querySelector(".nav");
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 40), { passive: true });
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
})();
