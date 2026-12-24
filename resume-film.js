// Resume ka film-strip design. Saari likhai data.js se aati hai.
(function () {
  const S = SITE, esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ul = (a) => a && a.length ? `<ul>${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
  const M = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
  const start = (e) => { const m = e.period.match(/(?:(\w{3}) )?(\d{4})/); return +m[2] * 12 + Math.max(0, M.indexOf(m[1])); };
  const soft = (t) => /Premiere/.test(t) ? "pr" : /After/.test(t) ? "ae" : /Photoshop/.test(t) ? "ps" : "ca";
  const story = [...S.experience].sort((a, b) => start(a) - start(b));

  // Skills ek editing timeline ki tarah: video skills upar (V), audio skills neeche (A)
  const USE = { pr: "Editing, color and sound", ae: "Motion graphics and titles", ps: "Covers and cut-outs", ca: "Quick designs" };
  const PIC = [["Motion", "motion-hormuz"], ["Editing", "reel-ras-seminar"], ["Grading", "free-fitness-clean"], ["Correction", "motion-bermuda"]];
  const au = S.skills.filter((x) => /audio|sound|voice/i.test(x)), vi = S.skills.filter((x) => !au.includes(x));
  const cut = (a) => a.length > 2 ? [a.slice(0, Math.ceil(a.length / 2)), a.slice(Math.ceil(a.length / 2))] : [a];
  const V = cut(vi), A = cut(au), F = [[4, 5], [5.6, 3.4], [5, 4], [1, 1]];
  const tracks = [...V.map((c, i) => ({ k: "v", n: "V" + (V.length - i), c })), ...A.map((c, i) => ({ k: "a", n: "A" + (i + 1), c }))].map((t, i) => ({ ...t, f: F[i % 4] }));
  const wave = (n) => { let d = ""; for (let i = 0; i < 160; i++) { const h = 3 + 15 * Math.abs(Math.sin(i * .37 + n) * Math.sin(i * .11 + n * 2) * Math.cos(i * 1.7)); d += `M${i * 5 + 2} ${(20 - h).toFixed(1)}V${(20 + h).toFixed(1)}`; } return `<svg viewBox="0 0 800 40" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>`; };
  const clip = (t, k, f) => { const p = PIC.find((x) => t.includes(x[0])); return `<div class="c" style="flex:${f} 1 0${k === "v" && p ? `;--p:url(thumbs/${p[1]}.webp)` : ""}">${k === "a" ? wave(t.length) : ""}<span>${esc(t)}</span></div>`; };

  document.getElementById("film").innerHTML = `
    <div class="strip"><div class="in"><div class="holes"></div><div class="fr">${story.map((x, i) => {
      const now = /present/i.test(x.period);
      return `<div class="f${now ? " last" : ""}"><div class="clap"></div><div class="b">
        <div class="sc"><span>Scene ${i + 1}</span>${now ? "<span>● Now</span>" : ""}</div>
        <div class="y">${x.period.match(/\d{4}/)[0]}</div><h3>${esc(x.title)}</h3>
        <div class="pl">${esc(x.place)}<br>${esc(x.period)}</div>${ul(x.points)}</div></div>`;
    }).join("")}</div><div class="holes"></div></div></div>
    <div class="kit">
      <h3>Skills</h3>
      <div class="tl"><div class="rul">${["00:00", "00:15", "00:30", "00:45", "01:00"].map((t) => `<span>${t}</span>`).join("")}</div>
        ${tracks.map((t) => `<div class="tr ${t.k}"><b>${t.n}</b><div class="cl">${t.c.map((c, i) => clip(c, t.k, t.f[i] || 1)).join("")}</div></div>`).join("")}
        <i class="ph" aria-hidden="true"></i></div>
      <h3>Software</h3>
      <div class="apps">${S.tools.map((t) => { const c = soft(t); return `<div class="app ${c}"><span>${c[0].toUpperCase() + c[1]}</span><div><b>${esc(t)}</b><small>${USE[c]}</small></div></div>`; }).join("")}</div>
      <div class="low">
        <div><h3>Education</h3><div class="edu">${S.education.map((x) => `<div><em>${esc(x.period)}</em><b>${esc(x.title)}</b><small>${esc(x.place)}</small></div>`).join("")}</div></div>
        <div><h3>Languages</h3><div class="lang">${S.languages.map((l) => `<div>${esc(l)}</div>`).join("")}</div></div>
      </div>
    </div>`;
})();
