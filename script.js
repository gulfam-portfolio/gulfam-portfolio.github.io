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
  $("whoName").textContent = S.name; $("whoRole").textContent = S.role;
  $("services").innerHTML = S.services
    .map((s, i) => `<div class="service reveal"><i>0${i + 1}</i><h4>${esc(s.title)}</h4><p>${esc(s.text)}</p></div>`).join("");

  const rb = $("resumeBtn");
  if (S.resumePdf) { rb.href = S.resumePdf; rb.setAttribute("download", ""); $("resumeNote").textContent = "Click to download the PDF"; }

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

  // ---------- work: har type ka alag hissa ----------
  const vids = [...S.videos].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  const cardHtml = (v) => {
    const cls = ["card", "reveal", v.ratio === "16:9" ? "wide" : "", v.featured ? "featured" : ""].join(" ");
    const preview = v.type === "file" ? `<video class="media" muted loop playsinline preload="none" src="${esc(v.src)}"></video>` : "";
    return `<article class="${cls}" data-i="${vids.indexOf(v)}">
      <img class="media" loading="lazy" src="${esc(thumbOf(v))}" alt="${esc(v.title)}">
      ${preview}
      <div class="play">▶</div>
      <div class="overlay">${v.client ? `<span class="tag">${esc(v.client)}</span>` : ""}<h3>${esc(v.title)}</h3></div>
    </article>`;
  };
  const groups = S.sections.map((g) => ({ ...g, list: vids.filter((v) => v.category === g.id) })).filter((g) => g.list.length);
  $("filters").innerHTML = groups.map((g) => `<a href="#work-${esc(g.id)}">${esc(g.title)} <b>${g.list.length}</b></a>`).join("");
  // ek hi khadi video wala hissa "solo" hota hai: do solo saath-saath baithte hain
  // 1 video + 3 video wale do hisse ek hi line me: chaaron card barabar
  const tall = groups.filter((g) => g.list.every((v) => v.ratio !== "16:9")).map((g) => g.list.length);
  const pair = tall.filter((n) => n === 1).length === 1 && tall.includes(3);
  // 1 video (badi) + uske turant baad 6 video wala hissa (3 + 3)
  const si = groups.findIndex((g) => g.list.length === 1 && g.list[0].ratio !== "16:9");
  const next = groups[si + 1];
  const six = si >= 0 && next && (next.list.length === 6 || next.list.length === 8) && next.list.every((v) => v.ratio !== "16:9") ? next.id : "";
  $("groups").innerHTML = groups.map((g) => {
    const solo = g.list.length === 1 && g.list[0].ratio !== "16:9";
    const one = g.list[0];
    const note = solo ? `${one.points ? `<ul class="solo-points">${one.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
      <div class="solo-note"><b>${esc(one.title)}</b><span>${esc(one.desc || "")}</span>
      <button class="btn btn-ghost" data-open="${vids.indexOf(one)}">▶ Watch video</button></div>` : "";
    const duo = g.points && (g.list.length === 2 || g.list.length === 3) && g.list.every((v) => v.ratio !== "16:9");
    const row = !solo && g.list.every((v) => v.ratio !== "16:9");
    return `<section class="group${solo ? " solo" : ""}${duo ? " duo" : ""}${duo && g.list.length === 3 ? " trio" : ""}${duo && g.flip ? " flip" : ""}${six ? (solo ? " s1" : g.id === six ? (g.list.length === 8 ? " s6 s8" : " s6") : "") : ""}${pair && !six ? (solo ? " q1" : row && !duo && g.list.length === 3 ? " q3" : "") : ""}" id="work-${esc(g.id)}">
      <div class="group-head"><h3>${esc(g.title)}</h3><p>${esc(g.text)}</p>${note}${duo ? `<ul class="duo-points">${g.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}</div>
      <div class="grid${row ? " row" : ""}${row && g.list.length === 9 ? " mix" : ""}${row && (g.list.length === 6 || (g.id === six && g.list.length === 8)) ? " six" : ""}${g.list.length === 3 && g.list.every((v) => v.ratio === "16:9") ? " big3" : ""}" style="--n:${Math.min(5, Math.max(3, g.list.length))}">${g.list.map(cardHtml).join("")}</div>
    </section>`;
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

  document.querySelectorAll("[data-open]").forEach((b) => { b.onclick = () => openVideo(vids[b.dataset.open]); });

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
    lb.classList.toggle("tall", r === "r916");
    history.pushState({ video: 1 }, "");   // phone ka back button video band kare, website nahi
  }
  function closeVideo() {
    body.innerHTML = ""; lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  const leave = () => { if (!lb.classList.contains("open")) return; if (history.state && history.state.video) history.back(); else closeVideo(); };
  addEventListener("popstate", () => { if (lb.classList.contains("open")) closeVideo(); });
  $("lbClose").onclick = leave;
  lb.addEventListener("click", (e) => { if (e.target === lb) leave(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape") leave(); });

  // ---------- hero showreel ----------
  if (S.showreel) {
    $("playReel").onclick = () => openVideo({ type: "file", src: S.showreel, ratio: "16:9", title: "Showreel" });
  } else $("playReel").remove();

  // ---------- nav + reveal ----------
  const nav = document.querySelector(".nav");
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 40), { passive: true });
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // ---------- phone: neeche ka menu aur work ke buttons apni jagah dikhayein ----------
  const tabs = [...document.querySelectorAll("#tabbar a")], chips = [...document.querySelectorAll("#filters a")];
  const at = (links, line) => { let on = null; links.forEach((a) => { const el = document.querySelector(a.hash); if (el && el.getBoundingClientRect().top <= line) on = a; }); return on; };
  let lastChip = null, tick = 0;
  const spy = () => {
    tick = 0; if (innerWidth > 720) return;
    const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    const t = end ? tabs[tabs.length - 1] : at(tabs, innerHeight * 0.4) || tabs[0], c = at(chips, 190) || chips[0];
    tabs.forEach((a) => { a.classList.toggle("on", a === t); a === t ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); });
    if (c !== lastChip) {
      lastChip = c; chips.forEach((a) => a.classList.toggle("on", a === c));
      const box = $("filters"); box.scrollTo({ left: c.offsetLeft - (box.clientWidth - c.offsetWidth) / 2, behavior: "smooth" });
    }
  };
  const ask = () => { if (!tick) tick = requestAnimationFrame(spy); };
  addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); spy();
})();
