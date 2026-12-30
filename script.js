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

  if ((S.workedWith || []).length) $("workedList").innerHTML = S.workedWith.map((n) => `<li>${esc(n)}</li>`).join(""); else $("worked").remove();

  $("aboutText").innerHTML = S.about.map((p) => `<p>${esc(p)}</p>`).join("");
  $("avatar").innerHTML = S.photo ? `<img loading="lazy" src="${esc(S.photo)}" alt="${esc(S.name)}">` : initials;
  $("whoName").textContent = S.name; $("whoRole").textContent = S.role;
  // har kaam ke card me usi kaam ki jhalak, aur dabane par wahi videos. WAVE = showreel ki asli aawaz.
  const WAVE = (S.reelWave || []).filter((_, i) => i % 3 === 0);
  const wave = `<svg viewBox="0 0 ${WAVE.length * 6} 120" preserveAspectRatio="none" aria-hidden="true">${WAVE.map((h, i) => { const y = Math.max(4, (h - 40) * 0.88); return `<rect x="${i * 6 + 1}" y="${(60 - y).toFixed(1)}" width="3.6" height="${(y * 2).toFixed(1)}"/>`; }).join("")}</svg>`;
  $("services").innerHTML = S.services.map((s) => {
    const n = S.videos.filter((v) => v.category === s.work).length, reel = s.reel && S.showreel;
    const pic = reel ? wave : s.image ? `<img loading="lazy" src="${esc(s.image)}" alt="" style="object-position:${esc(s.pos || "50% 50%")}">` : "";
    const go = reel ? "Hear the showreel" : n ? `See ${n} video${n > 1 ? "s" : ""}` : "";
    const tag = go ? "a" : "div", href = reel ? ' href="#v-showreel" data-reel' : n ? ` href="#work-${esc(s.work)}"` : "";
    return `<${tag} class="service reveal"${href}>${pic ? `<span class="pic">${pic}</span>` : ""}<span class="in-s"><h4>${esc(s.title)}</h4><p>${esc(s.text)}</p>${go ? `<b>${go}</b>` : ""}</span></${tag}>`;
  }).join("");

  if (S.resumePdf) $("resumePdf").href = S.resumePdf; else $("resumePdf").remove();

  // ---------- contact ----------
  const hasBrief = S.whatsapp && (S.brief || []).length;
  const links = [
    S.email && { label: "✉ Email me", href: `mailto:${S.email}`, primary: !hasBrief },
    S.whatsapp && !hasBrief && { label: "WhatsApp", href: `https://wa.me/${S.whatsapp}?text=${encodeURIComponent("Hi " + S.name.split(" ")[0] + ", I saw your portfolio and have a video project.")}` },
    S.instagram && { label: "Instagram", href: S.instagram },
    S.youtube && { label: "YouTube", href: S.youtube },
    S.linkedin && { label: "LinkedIn", href: S.linkedin }
  ].filter(Boolean);
  $("contactBtns").innerHTML = links
    .map((l) => `<a class="btn ${l.primary ? "btn-primary" : "btn-ghost"}" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("");

  // client 3 cheezein chunta hai, WhatsApp me message likha hua milta hai (kuch bhi yahan save nahi hota)
  const bf = $("brief");
  if (!hasBrief) bf.remove(); else {
    bf.innerHTML = S.brief.map((q) => `<fieldset><legend>${esc(q.label)}</legend><div>${q.options.map((o) => `<label><input type="radio" name="${esc(q.id)}" value="${esc(o)}"><span>${esc(o)}</span></label>`).join("")}</div></fieldset>`).join("")
      + `<div class="brief-end"><p id="briefMsg" aria-live="polite"></p><button class="btn btn-primary" type="submit">Send on WhatsApp</button></div>`;
    const SAY = { type: "Video", length: "Length", footage: "Footage" };
    const msg = () => { const d = new FormData(bf), rows = S.brief.filter((q) => d.get(q.id)).map((q) => `${SAY[q.id] || q.label}: ${d.get(q.id)}`);
      return `Hi ${S.name.split(" ")[0]}, I saw your portfolio and have a video project.${rows.length ? "\n" + rows.join("\n") : ""}`; };
    const show = () => { $("briefMsg").textContent = msg(); };
    bf.addEventListener("change", show); show();
    bf.addEventListener("submit", (e) => { e.preventDefault(); window.open(`https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg())}`, "_blank", "noopener"); });
  }

  // email aur number saamne likhe hue, ek click me copy
  const reach = [S.email, S.whatsapp && "+" + S.whatsapp.replace(/^(91)(\d{5})(\d{5})$/, "$1 $2 $3")].filter(Boolean);
  $("reach").innerHTML = reach.map((t) => `<button data-copy="${esc(t)}" aria-label="Copy ${esc(t)}">${esc(t)}<span aria-live="polite">Copy</span></button>`).join("");
  $("reach").querySelectorAll("button").forEach((b) => { b.onclick = async () => {
    const s = b.querySelector("span");
    try { await navigator.clipboard.writeText(b.dataset.copy); s.textContent = "Copied"; }
    catch { const r = document.createRange(); r.selectNode(b.firstChild); getSelection().removeAllRanges(); getSelection().addRange(r); s.textContent = "Selected"; }
    setTimeout(() => { s.textContent = "Copy"; }, 1800);
  }; });

  // ---------- video helpers ----------
  const ytId = (u) => (u.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/) || [])[1];
  const driveId = (u) => (u.match(/\/d\/([\w-]+)/) || u.match(/id=([\w-]+)/) || [])[1];
  const thumbOf = (v) => v.thumb || (v.type === "youtube" && ytId(v.src) ? `https://i.ytimg.com/vi/${ytId(v.src)}/hqdefault.jpg` : "");

  // ---------- work: har type ka alag hissa ----------
  const vids = [...S.videos].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  const cardHtml = (v) => {
    const cls = ["card", "reveal", v.ratio === "16:9" ? "wide" : "", v.featured ? "featured" : ""].join(" ");
    const preview = v.type === "file" ? `<video class="media" muted loop playsinline preload="none" src="${esc(v.src)}"></video>` : "";
    return `<article class="${cls}" data-i="${vids.indexOf(v)}" role="button" tabindex="0" aria-label="Play ${esc(v.title)}">
      <img class="media" loading="lazy" src="${esc(thumbOf(v))}" alt="${esc(v.title)}">
      ${preview}
      <div class="play">▶</div>
      <div class="overlay">${v.client ? `<span class="tag">${esc(v.client)}</span>` : ""}<h3>${esc(v.title)}</h3>${v.len ? `<span class="len">${esc(v.len)}</span>` : ""}</div>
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
      <div class="grid${row ? " row" : ""}${row && g.list.length === 9 ? " mix" : ""}${row && g.list.length === 7 ? " seven" : ""}${row && (g.list.length === 6 || (g.id === six && g.list.length === 8)) ? " six" : ""}${g.list.length === 3 && g.list.every((v) => v.ratio === "16:9") ? " big3" : ""}" style="--n:${g.list.length === 8 ? 4 : Math.min(5, Math.max(3, g.list.length))}">${g.list.map(cardHtml).join("")}</div>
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
    card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openVideo(vids[card.dataset.i]); } });
  });

  document.querySelectorAll("[data-open]").forEach((b) => { b.onclick = () => openVideo(vids[b.dataset.open]); });

  // ---------- lightbox ----------
  const lb = $("lightbox"), body = $("lbBody");
  let list = [], pos = 0, from = null;
  // har video ka apna link: gulfam-portfolio.github.io/#v-naam (naam = file ka naam)
  const REEL = S.showreel ? { type: "file", src: S.showreel, ratio: "16:9", title: "Showreel", thumb: "images/reel/cover.webp", desc: "35 seconds of my work, cut to the beat.", reel: true } : null;
  const slug = (v) => "v-" + (v.type === "youtube" ? ytId(v.src) : v.type === "drive" ? driveId(v.src) : v.src.split("/").pop().replace(/\.\w+$/, ""));
  const linkOf = (v) => document.querySelector("link[rel=canonical]").href + "#" + slug(v);
  const actions = (v) => {
    const text = `Hi ${S.name.split(" ")[0]}, ${v.reel ? "I saw your showreel and have a video project." : `I want a video like “${v.title}”.`}\n${linkOf(v)}`;
    return `<div class="lb-act">${S.whatsapp ? `<a class="btn btn-primary" href="https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}" target="_blank" rel="noopener">${v.reel ? "Message me" : "I want one like this"}</a>` : ""}
      <button class="btn btn-ghost" id="lbShare" aria-label="Share this video"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a4.500 4.500 0 0 0 6.400 0l3-3a4.500 4.500 0 0 0-6.400-6.400l-1 1M14 10a4.500 4.500 0 0 0-6.400 0l-3 3a4.500 4.500 0 0 0 6.400 6.400l1-1"/></svg><span aria-live="polite">Copy link</span></button></div>`;
  };
  // phone par share ka menu, laptop par link copy
  async function share(v) {
    const s = $("lbShare").querySelector("span"), url = linkOf(v);
    if (navigator.share && matchMedia("(hover:none)").matches) { try { await navigator.share({ title: `${v.title} — ${S.name}`, url }); } catch {} return; }
    try { await navigator.clipboard.writeText(url); s.textContent = "Copied"; setTimeout(() => { s.textContent = "Copy link"; }, 1800); }
    catch { prompt("Copy this link", url); }
  }
  // laptop par video ke bagal me: usi hisse ki baaki videos (akeli video ya showreel ho to har hisse se ek)
  const moreHtml = (v, g) => {
    const own = list.length > 1, rest = groups.filter((x) => x !== g).map((x) => x.list.filter((y) => y.ratio !== "16:9"));
    const show = own ? list : [0, 1].flatMap((n) => rest.map((l) => l[n])).filter(Boolean).slice(0, v.reel ? 6 : 3), wide = show.every((x) => x.ratio === "16:9");
    return `<div class="lb-more"><h4>${own ? `More in ${esc(g.title)} <span>${pos + 1} of ${list.length}</span>` : "More work"}</h4>
      <div class="lb-grid${wide ? " wide" : show.length > 8 ? " c5" : show.length > 6 ? " c4" : show.length > 3 ? " crop" : ""}">${show.map((x) => `<button data-v="${vids.indexOf(x)}" title="${esc(x.title)}" aria-label="${x === v ? "Now playing: " : "Play "}${esc(x.title)}"${x === v ? ' aria-current="true"' : ""}><img loading="lazy" src="${esc(x.thumb)}" alt=""></button>`).join("")}</div></div>`;
  };
  // video khatam: agli video ki photo aur naam. Hissa khatam ho to agle hisse ki pehli video.
  const nextOf = (v) => {
    if (list.length > 1 && list[pos + 1]) return list[pos + 1];
    const i = groups.findIndex((g) => g.list.includes(v));
    return groups[(i + 1) % groups.length].list[0];
  };
  function endScreen(v) {
    const p = body.querySelector("video"), n = nextOf(v);
    if (!p || !n || n === v) return;
    p.addEventListener("ended", () => {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else if (p.webkitDisplayingFullscreen) p.webkitExitFullscreen();
      if (body.querySelector(".lb-end")) return;
      const g = groups.find((x) => x.list.includes(n));
      body.insertAdjacentHTML("beforeend", `<div class="lb-end"><div class="lb-end-in">
        <img class="${n.ratio === "9:16" ? "" : "wide"}" src="${esc(n.thumb)}" alt="">
        <div><p>Up next in ${esc(g.title)}</p><h4>${esc(n.title)}</h4>
        <div class="lb-end-act"><button class="btn btn-primary" data-n>▶ Play next</button><button class="btn btn-ghost" data-r>Watch again</button></div></div></div></div>`);
      const end = body.querySelector(".lb-end");
      const hide = () => { const had = end.contains(document.activeElement); end.remove(); if (had) p.focus({ preventScroll: true }); };
      p.addEventListener("play", hide, { once: true });
      end.querySelector("[data-n]").onclick = () => { openVideo(n); body.querySelector("video")?.focus({ preventScroll: true }); };
      end.querySelector("[data-r]").onclick = () => { p.currentTime = 0; p.play(); };
      if (!$("lbInfo").contains(document.activeElement)) end.querySelector("[data-n]").focus({ preventScroll: true });
    });
  }
  const go = (d) => { const n = list[pos + d]; if (n) openVideo(n); };
  // video khuli ho to Tab se peeche ki website par na jaaye
  const behind = (off) => [...document.body.children].forEach((el) => { if (el !== lb && el.tagName !== "SCRIPT") el.inert = off; });
  function openVideo(v) {
    const again = lb.classList.contains("open");
    if (!again) from = document.activeElement;
    const g = groups.find((g) => g.list.includes(v)); list = g ? g.list : [v]; pos = list.indexOf(v);
    $("lbPrev").hidden = list.length < 2; $("lbNext").hidden = list.length < 2;
    $("lbPrev").disabled = pos === 0; $("lbNext").disabled = pos === list.length - 1;
    const r = v.ratio === "9:16" ? "r916" : "r169";
    let html = "";
    if (v.type === "youtube") html = `<iframe class="${r}" src="https://www.youtube.com/embed/${ytId(v.src)}?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`;
    else if (v.type === "drive") html = `<iframe class="${r}" src="https://drive.google.com/file/d/${driveId(v.src)}/preview" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
    else html = `<video class="${r}" src="${esc(v.src)}" ${v.thumb ? `poster="${esc(v.thumb)}"` : ""} controls autoplay playsinline></video>`;
    body.innerHTML = html; endScreen(v);
    const inside = $("lbInfo").contains(document.activeElement);
    $("lbInfo").innerHTML = v.title ? `<div class="lb-txt">${v.client ? `<div class="lb-meta"><b>${esc(v.client)}</b>${v.len ? `<span>${esc(v.len)}</span>` : ""}</div>` : ""}<h3>${esc(v.title)}${g && list.length > 1 ? ` <small>${pos + 1} of ${list.length} in ${esc(g.title)}</small>` : ""}</h3>${v.desc ? `<p>${esc(v.desc)}</p>` : ""}</div>${actions(v)}${moreHtml(v, g)}` : "";
    $("lbInfo").querySelectorAll("[data-v]").forEach((b) => { b.onclick = () => { if (!b.hasAttribute("aria-current")) openVideo(vids[b.dataset.v]); }; });
    lb.style.setProperty("--poster", v.thumb ? `url("${v.thumb}")` : "none");
    if ($("lbShare")) $("lbShare").onclick = () => share(v);
    lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lb.classList.toggle("tall", r === "r916");
    behind(true);
    if (again && inside) $("lbInfo").querySelector("[aria-current]")?.focus({ preventScroll: true });
    if (again) { history.replaceState({ video: 1 }, "", "#" + slug(v)); return; }
    $("lbClose").focus({ preventScroll: true });
    history.pushState({ video: 1 }, "", "#" + slug(v));   // phone ka back button video band kare, website nahi
  }
  function closeVideo() {
    body.innerHTML = ""; lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = ""; behind(false);
    if (from) from.focus({ preventScroll: true });
  }
  const leave = () => { if (!lb.classList.contains("open")) return; if (history.state && history.state.video) history.back(); else closeVideo(); };
  addEventListener("popstate", () => { if (lb.classList.contains("open")) closeVideo(); });
  $("lbClose").onclick = leave; $("lbPrev").onclick = () => go(-1); $("lbNext").onclick = () => go(1);
  lb.addEventListener("click", (e) => { if (e.target === lb) leave(); });
  addEventListener("keydown", (e) => { 
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") leave();
    if (e.target.tagName !== "VIDEO" && e.key === "ArrowLeft") go(-1);
    if (e.target.tagName !== "VIDEO" && e.key === "ArrowRight") go(1);
  });

  // ---------- hero showreel ----------
  if (S.showreel) {
    $("playReel").onclick = () => openVideo(REEL);
    document.querySelectorAll("[data-reel]").forEach((a) => { a.onclick = (e) => { e.preventDefault(); openVideo(REEL); }; });
  } else $("playReel").remove();

  // ---------- showreel page par: neeche asli cuts ki timeline, jis hisse par dabao wahan se chale ----------
  (() => {
    const sec = $("showreel"), L = S.reelLen, cuts = S.reelCuts || [];
    const parts = (S.reelParts || []).map((p) => ({ ...p, g: groups.find((g) => g.id === p.id) })).filter((p) => p.g);
    if (!S.showreel || !L || !parts.length) { sec.remove(); return; }
    parts.forEach((p, i) => { p.end = p.end || parts[i + 1].at; });
    const pc = (t) => (t / L * 100).toFixed(3) + "%", clock = (t) => "0:" + String(Math.floor(t)).padStart(2, "0");
    $("reelBox").innerHTML = `<video playsinline preload="none" src="${esc(S.showreel)}"></video><button id="reelStart" aria-label="Play showreel"><img loading="lazy" src="images/reel/cover.webp" alt=""><span class="go"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg></span></button>`;
    $("reelTl").innerHTML = `<div class="rt-in">
      <div class="rt-rul" aria-hidden="true">${[0, 5, 10, 15, 20, 25, 30].map((t) => `<span style="left:${pc(t)}">${clock(t)}</span>`).join("")}</div>
      <div class="rt-v2">${parts.map((p, i) => `<button data-p="${i}" style="left:${pc(p.at)};width:${pc(p.end - p.at)}">${esc(p.g.title)}</button>`).join("")}</div>
      <div class="rt-v1" aria-hidden="true">${cuts.map((t, i) => `<i data-f="images/reel/r${String(i).padStart(2, "0")}.webp" style="left:${pc(t)};width:${pc((cuts[i + 1] || L) - t)}"></i>`).join("")}</div>
      <div class="rt-a1" aria-hidden="true"><svg viewBox="0 0 ${S.reelWave.length * 6} 100" preserveAspectRatio="none">${S.reelWave.map((h, i) => { const y = Math.max(2, h * 0.46); return `<rect x="${i * 6 + 1}" y="${(50 - y).toFixed(1)}" width="3.5" height="${(y * 2).toFixed(1)}"/>`; }).join("")}</svg></div>
      <i class="rt-ph" aria-hidden="true"></i></div>`;
    $("reelParts").innerHTML = parts.map((p, i) => `<button data-p="${i}"><b>${clock(p.at)}</b><span>${esc(p.g.title)}</span><small>${p.g.list.length} videos</small></button>`).join("");
    const v = sec.querySelector("video"), ph = sec.querySelector(".rt-ph"), tl = sec.querySelector(".rt-in"), link = $("reelLink");
    let on = -1, raf = 0;
    link.textContent = `See all ${vids.length} videos`;
    const paint = (t) => {
      ph.style.left = pc(Math.min(t, L));
      const k = parts.findIndex((p) => t >= p.at - 0.02 && t < p.end - 0.02);
      if (k === on) return;
      on = k; sec.querySelectorAll("[data-p]").forEach((b) => b.classList.toggle("on", +b.dataset.p === k));
      if (k >= 0) { const g = parts[k].g, n = g.list.length; link.href = "#work-" + g.id; link.textContent = `See ${n} ${g.title} videos`; }
    };
    const loop = () => { paint(v.currentTime); raf = v.paused ? 0 : requestAnimationFrame(loop); };
    // jab tak file ka naap nahi aata, seek yaad rakho
    const seek = (t) => { paint(t); if (v.readyState) v.currentTime = t; else v.addEventListener("loadedmetadata", () => { v.currentTime = t; }, { once: true }); };
    const start = () => { $("reelStart")?.remove(); v.controls = true; v.play().catch(() => {}); };
    $("reelStart").onclick = () => { start(); v.focus({ preventScroll: true }); };
    sec.querySelectorAll("[data-p]").forEach((b) => { b.onclick = () => { seek(parts[b.dataset.p].at + 0.04); start(); const r = v.getBoundingClientRect(); if (r.top < 60 || r.top > innerHeight * 0.6) $("reelBox").scrollIntoView({ block: "center" }); }; });
    tl.onclick = (e) => { if (e.target.closest("button")) return; const r = tl.getBoundingClientRect(); seek(Math.max(0, Math.min(L - 0.3, (e.clientX - r.left) / r.width * L))); start(); };
    v.onplay = () => { if (!raf) loop(); }; v.onseeked = () => paint(v.currentTime);
    new IntersectionObserver(([e], o) => { if (!e.isIntersecting) return; o.disconnect(); sec.querySelectorAll("[data-f]").forEach((i) => { i.style.backgroundImage = `url(${i.dataset.f})`; }); }, { rootMargin: "500px" }).observe(sec);
    // screen se poora bahar jaaye ya koi doosri video khule to ruk jaaye
    new IntersectionObserver(([e]) => { if (!e.isIntersecting) v.pause(); }).observe(sec);
    new MutationObserver(() => { if ($("lightbox").classList.contains("open")) v.pause(); }).observe($("lightbox"), { attributeFilter: ["class"] });
  })();

  // pehli screen ki 3 jhalak: phone aur laptop dono par, aur tabhi chalti hain jab dikh rahi hon
  const hr = $("heroReels"), still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const heroList = (S.heroReels || []).map((h) => ({ ...h, v: vids.find((v) => v.src === h.open) })).filter((h) => h.v);
  const fillHero = () => {
    hr.innerHTML = heroList.map((h, i) => `<button data-h="${i}" aria-label="Play ${esc(h.v.title)}"><video muted loop playsinline poster="${esc(h.v.thumb)}" src="${esc(h.loop)}"></video><span>${esc(h.v.title)}</span></button>`).join("");
    hr.querySelectorAll("button").forEach((b) => { b.onclick = () => openVideo(heroList[b.dataset.h].v); });
    if (!still) new IntersectionObserver(([e]) => hr.querySelectorAll("video").forEach((x) => { x.muted = true; e.isIntersecting ? x.play().catch(() => {}) : x.pause(); })).observe(hr);
  };
  if (!heroList.length) hr.remove(); else fillHero();

  // kisi ne ek video ka link khola: wahi video saamne aaye
  const asked = location.hash.startsWith("#v-") && [...vids, REEL].find((v) => v && "#" + slug(v) === decodeURIComponent(location.hash));
  if (location.hash.startsWith("#v-")) history.replaceState(null, "", location.pathname + location.search);
  if (asked) openVideo(asked);

  // ---------- nav + reveal ----------
  const nav = document.querySelector(".nav");
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 40), { passive: true });
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // ---------- phone: neeche ka menu aur work ke buttons apni jagah dikhayein ----------
  const tabs = [...document.querySelectorAll("#tabbar a")], chips = [...document.querySelectorAll("#filters a")];
  const tops = [...document.querySelectorAll(".nav nav a:not(.nav-cta)")];
  const at = (links, line) => { let on = null; links.forEach((a) => { const el = document.querySelector(a.hash); if (el && el.getBoundingClientRect().top <= line) on = a; }); return on; };
  let lastChip = null, tick = 0;
  const spy = () => {
    tick = 0;
    const cur = $("contact").getBoundingClientRect().top <= innerHeight * 0.4 ? null : at(tops, innerHeight * 0.4); tops.forEach((a) => a.classList.toggle("on", a === cur));
    if (innerWidth > 720) return;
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
