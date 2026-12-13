const GH = "https://github.com/noeljoel77776-cmd/";
const dl = (repo, file) => `${GH}${repo}/releases/download/v1.0/${file}`;

// cats: mac | windows | web | ext | design
// frame: "mac" (app window) or "browser" (web page), shown around the screenshot
const PROJECTS = [
  { name: "KAZI", repo: "kazi", cats: ["web"], tech: ["FastAPI", "PostgreSQL", "Next.js", "Flutter", "WebSockets"],
    featured: true, img: "kazi-home.jpg", img2: "kazi-admin.jpg", frame: "browser", live: "https://kazi-web-fv2k.onrender.com",
    liveNote: "Free server: first load can take ~50 s",
    tagline: "On-demand labour marketplace for Tanzania.",
    desc: "Customers hire ID-verified cleaners, plumbers and electricians with a fair price up front. One FastAPI backend serves the website, the Flutter mobile app and a full admin console.",
    points: ["Live updates over WebSockets and phone push notifications", "Bidding, hire requests, live chat, SOS and payouts", "Load-tested at 4,000 live apps on one server"],
    caseStudy: {
      problem: "In Dar es Salaam, finding a trusted cleaner, plumber or electrician usually means asking around, with no fixed price and no way to know who is coming. I wanted hiring help to feel as simple and safe as ordering a ride.",
      approach: "One FastAPI + PostgreSQL backend serves three apps: a Next.js website, a Flutter mobile app and a staff console. Every customer and worker is ID-checked by staff before they can hire or work, and staff can never hire or work in their own name.",
      hard: ["Real-time without polling: events are published with Postgres NOTIFY inside the same transaction, so a WebSocket message only goes out once the data is really saved.", "Dispatch: instant jobs only go to workers whose app checked in during the last 60 seconds; if nobody is listening, the job moves straight to bidding.", "Phone push runs as a background worker that claims queued messages with SKIP LOCKED, so several servers never send the same alert twice.", "Safety: workers must be within 300 m of the job to mark arrival, and an SOS button alerts every staff member at once."],
      result: "In load tests, one 4-worker server handled 4,000 live app connections at 336 requests/second with a p95 of 76 ms, about 8× the capacity of the original polling design."
    },
    downloads: [] },
  { name: "M&M Group Travels", repo: null, cats: ["web"], tech: ["WordPress", "PHP", "REST API", "Stripe", "JavaScript"],
    featured: true, img: "mandm-home.jpg", img2: "mandm-builder.jpg", frame: "browser", live: "https://mandmgrouptravels.com",
    tagline: "Small-group trips, day tours and safaris across Jamaica and Tanzania.",
    desc: "A complete tour-operator website with fixed-departure group trips, bookable day tours and safaris, and a trip designer where travellers build their own holiday and see the price update live.",
    points: ["Custom booking engine with live seat availability", "Design-your-trip builder with live pricing", "Stripe deposits, reminders and booking management"],
    caseStudy: {
      problem: "A travel company running trips in Jamaica and Tanzania needed more than a brochure site: customers should be able to see real availability, book a seat on a departure or a day tour, and plan a custom trip without endless emails.",
      approach: "A custom WordPress theme plus my own booking engine plugin. Tours, regions, bookings and enquiries are custom content types, and a REST API handles availability, quotes, bookings and cancellations, with a schedule board for staff in wp-admin.",
      hard: ["No overbooking: each booking takes a database lock, so two people can never buy the last seat at the same time.", "Trip builder: prices are calculated on the server from hotel tier, rooms, nights, region, meals, transfers by drive time, guides and day tours, with group discounts, a deposit and full payment due within 30 days of travel.", "Payments: Stripe Checkout through the REST API with signed webhooks, unpaid holds that expire, and automatic reminder emails for abandoned checkouts and balances.", "SEO built in: page titles, descriptions, social cards, structured data for tours and FAQs, and a clean sitemap."],
      result: "Live at mandmgrouptravels.com with group trips, day tours and safaris in two countries, a shareable trip-designer link, and email confirmations when staff confirm a booking."
    },
    downloads: [], privateCode: true },
  { name: "Changia", repo: "changia", cats: ["web"], tech: ["FastAPI", "Next.js 16", "PostgreSQL", "Docker"],
    featured: true, img: "changia-home.jpg", img2: "changia-org.jpg", frame: "browser", live: "https://changia-web.onrender.com",
    liveNote: "Free server: first load can take ~50 s",
    tagline: "Collect donations by M-Pesa, without the paperwork.",
    desc: "Fundraising platform for NGOs, churches, mosques and schools in Tanzania. Each organisation gets its own verified donation page, campaign builder and dashboard.",
    points: ["Organisation verification with document review", "Campaign page builder, plans and subscriptions", "Donation analytics and a full audit log"],
    caseStudy: {
      problem: "Small NGOs, churches, mosques and schools in Tanzania collect donations through M-Pesa, but tracking who gave what, and proving where it went, is mostly done on paper.",
      approach: "Each organisation gets its own verified donation page and dashboard. A FastAPI backend handles organisations, campaigns, donations, plans and verification; a Next.js 16 frontend renders each organisation's public page.",
      hard: ["Trust: organisations upload registration documents, staff review them, and only verified organisations get the verified badge. Documents are stored privately and never served publicly.", "Security by default: OWASP security headers on every response, rate limiting, and the server refuses to start in production with a default signing key.", "Money safety: simulated payments exist for testing, but are switched off automatically in production, where only a payment provider's signed callback can mark money as received."],
      result: "Running live with demo organisations and campaigns. Visitors can browse verified organisations, see each campaign's progress, and walk through the donation flow."
    },
    downloads: [] },
  { name: "Ataande Enterprise Portal", repo: null, cats: ["web"], tech: ["Next.js", "NestJS", "Prisma", "PostgreSQL"],
    featured: true, img: "ataande-login.jpg", frame: "browser", live: "https://ataande-web.vercel.app",
    tagline: "Payroll, HR and project management for a remote company.",
    desc: "Company portal I built for Ataande & Advisors. Staff and departments each see their own tools, including payroll, payment requests, tech-support tickets, timesheets, a practice quiz and a document-review workspace.",
    points: ["Role- and department-based access for 5 roles", "Secure cookie sessions with token rotation and idle timeout", "Email notifications for every status change"],
    caseStudy: {
      problem: "A remote company with sales, design, video, development and document-review teams needed one place for payroll requests, timesheets, support tickets and training, with each team seeing only its own tools.",
      approach: "A TypeScript monorepo: Next.js 14 web app, NestJS 10 API with Prisma and PostgreSQL, and a shared package of Zod schemas so the web and API always agree on data shapes.",
      hard: ["Access control by role (system admin, admin, HR, tech support, employee) and by department, enforced in the API, not just hidden in the UI.", "Secure sessions: HTTP-only cookies, refresh-token rotation with reuse detection, and an automatic logout after 30 minutes idle with a warning at 28.", "Password reset with single-use, expiring, hashed tokens, and an email for every status change on tickets, payments and timesheets."],
      result: "Deployed live on Vercel. The portal covers payment requests, tech-support tickets, daily sign-outs, a document-review workspace and a practice quiz."
    },
    downloads: [], privateCode: true },
  { name: "BigSend", repo: "bigsend", cats: ["mac", "windows"], tech: ["Go", "Swift", "croc"],
    tagline: "Send huge files from computer to computer.",
    desc: "Drop in a 70 GB folder, share a code, and it goes straight to your friend's computer, encrypted. If the internet drops, the transfer carries on where it stopped.",
    points: ["One app for Mac and Windows", "End-to-end encrypted, with no size limit", "Resumes transfers after a dropped connection"],
    downloads: [["Mac", dl("bigsend", "BigSend-Mac.zip")], ["Windows", dl("bigsend", "BigSend-Windows.zip")]] },
  { name: "Agent Map", repo: "agent-map", cats: ["mac"], tech: ["Swift", "SwiftUI"],
    tagline: "See every AI agent on your Mac as a live map.",
    desc: "Finds every AI agent, MCP server and background service on the Mac, draws them as a live node map, and lets you switch each one on or off safely.",
    points: ["Detects Claude, Codex, VS Code, Gemini and more", "Live running and idle status for each process", "Backs up config files before every change"],
    downloads: [["Download for Mac", dl("agent-map", "AgentMap-Mac.zip")]] },

  { name: "Mouse Studio", repo: "mouse-studio", cats: ["mac"], tech: ["Swift", "IOKit HID"],
    desc: "Visual button remapper for multi-button mice. Press a button and it lights up on screen; click it and give it any action.",
    downloads: [["Mac", dl("mouse-studio", "MouseStudio-Mac.zip")]] },
  { name: "AudioSplit", repo: "audiosplit", cats: ["mac", "ext"], tech: ["Swift", "Chrome MV3"],
    desc: "Send each Chrome tab's audio to a different speaker or headset, using a Swift audio engine paired with a Chrome extension.",
    downloads: [["Mac", dl("audiosplit", "AudioSplit.dmg")]] },
  { name: "AutoClicker", repo: "autoclicker", cats: ["mac"], tech: ["Swift", "AppKit"],
    desc: "Native macOS auto clicker with global hotkeys. It records and replays clicks, drags, scrolling and keyboard shortcuts.",
    downloads: [["Mac", dl("autoclicker", "AutoClicker.dmg")]] },
  { name: "MacPollar", repo: "macpollar", cats: ["mac"], tech: ["Swift", "SwiftUI", "AppKit"],
    desc: "Menu-bar app that combines fan control, your public IP and an animated runner icon. The notch shows what's playing, with controls.",
    downloads: [["Mac", dl("macpollar", "MacPollar-Mac.zip")]] },
  { name: "Lazaro Gaming Bridge", repo: "lazaro-gaming-bridge", cats: ["mac"], tech: ["Swift", "Wine", "GPTK"],
    desc: "Runs Windows games on Apple Silicon Macs through a SwiftUI launcher over a Wine + D3DMetal runtime.",
    downloads: [["Mac", dl("lazaro-gaming-bridge", "LazaroGamingBridge-0.3.0.dmg")]] },
  { name: "Geo Kill Switch", repo: "geo-kill-switch-macos", cats: ["mac"], tech: ["Swift", "Network"],
    desc: "Compliance menu-bar app that cuts internet access when your connection leaves the allowed country.",
    downloads: [["Mac (.dmg)", dl("geo-kill-switch-macos", "GeoComplianceKillSwitch-2.0.0.dmg")], ["Mac (.pkg)", dl("geo-kill-switch-macos", "GeoComplianceKillSwitch-Installer-2.0.0.pkg")]] },
  { name: "Geo Kill Switch for Windows", repo: "geo-kill-switch-windows", cats: ["windows"], tech: ["C#", "WPF"],
    desc: "The Windows edition of Geo Kill Switch, with a dashboard, alerts, program selection and a crash reporter.", downloads: [] },
  { name: "MouseAnchor", repo: "mouse-anchor", cats: ["mac"], tech: ["Swift"],
    desc: "Pins each mouse or trackpad to its own display. Touch a device and the cursor jumps to that device's screen.", downloads: [] },
  { name: "APK Runner for Windows", repo: "apk-runner-windows", cats: ["windows"], tech: ["Go", "Android emulator", "scrcpy"],
    desc: "Runs Android apps on Windows, each in its own window, like a normal desktop program.",
    downloads: [["Windows (.exe)", dl("apk-runner-windows", "APKRunner.exe")]] },
  { name: "WordPress MCP", repo: "wordpress-mcp", cats: ["web"], tech: ["Node.js", "MCP", "WordPress"],
    desc: "MCP server that gives AI agents 28 WordPress tools. I used it to build M&M Group Travels, a live tour-booking site with Stripe payments.", downloads: [] },
  { name: "Sauti Tech Studio", repo: "sauti-tech-studio", cats: ["web"], tech: ["Python", "AI", "Video"],
    desc: "Autopilot for Swahili tech content: it turns trending topics into carousels and narrated videos for Instagram and TikTok.", downloads: [] },
  { name: "WatchTogether", repo: "watch-together", cats: ["ext"], tech: ["Chrome MV3", "WebRTC"],
    desc: "Watch-party extension that keeps two people's videos in sync, with chat and a video call.",
    downloads: [["Chrome", dl("watch-together", "WatchTogether.zip")]] },
  { name: "AdShield", repo: "adshield", cats: ["ext"], tech: ["Chrome MV3"],
    desc: "Blocks ads, pop-under tabs and forced redirects without triggering anti-adblock walls.", downloads: [] },
  { name: "Craft Drafter", repo: "craft-drafter", cats: ["design"], tech: ["Rust", "WebAssembly"],
    desc: "Logo construction tool that draws grids, bounding boxes, construction circles and Bézier handles, as a WebAssembly plug-in.", downloads: [] },
  { name: "Logo Grid Generator", repo: "logo-grid-generator", cats: ["design"], tech: ["ExtendScript", "Illustrator"],
    desc: "Generates logo construction grids directly in Adobe Illustrator. It works fully offline.", downloads: [] },
  { name: "CADCraft Designs", repo: "cadcraft-designs", cats: ["design"], tech: ["Python", "CAD", "Blender"],
    desc: "Generated architectural plans and 3D models: a 4-bedroom family house and a 20-room rental block.", downloads: [] },
];

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const frameHTML = (p, file, cls = "") => {
  if (!file) return "";
  const bar = p.frame === "browser"
    ? `<div class="bar"><i></i><i></i><i></i><span>${esc(p.live ? p.live.replace(/^https?:\/\//, "") : p.name)}</span></div>`
    : "";
  return `<figure class="frame ${p.frame} ${cls}">${bar}<img src="img/${file}" alt="${esc(p.name)} screenshot" loading="lazy" data-zoom></figure>`;
};
const actions = p => {
  const out = p.downloads.map(([l, u]) => `<a class="btn small primary" href="${u}">↓ ${esc(l)}</a>`);
  if (p.live) out.push(`<a class="btn small primary" href="${p.live}" target="_blank" rel="noopener">Live site ↗</a>`);
  if (p.repo) out.push(`<a class="btn small ghost" href="${GH}${p.repo}" target="_blank" rel="noopener">Code ↗</a>`);
  if (p.liveNote) out.push(`<span class="note">${esc(p.liveNote)}</span>`);
  if (p.privateCode) out.push(`<span class="note">Client project · code private</span>`);
  return out.join("");
};

// Featured case studies
document.getElementById("featured").innerHTML = PROJECTS.filter(p => p.featured).map((p, i) => `
  <article class="feature reveal ${i % 2 ? "flip" : ""}">
    <div class="feature-media">${frameHTML(p, p.img)}${p.img2 ? frameHTML(p, p.img2, "second") : ""}</div>
    <div class="feature-text">
      <p class="kicker">${String(i + 1).padStart(2, "0")} · ${p.cats.includes("web") ? "Web platform" : "Desktop app"}</p>
      <h3>${esc(p.name)}</h3>
      <p class="tagline">${esc(p.tagline)}</p>
      <p>${esc(p.desc)}</p>
      <ul class="points">${p.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      <div class="tags">${p.tech.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      <div class="card-actions">${actions(p)}</div>
      ${p.caseStudy ? `<details class="case">
        <summary>Read the case study</summary>
        <div class="case-body">
          <h4>The problem</h4><p>${esc(p.caseStudy.problem)}</p>
          <h4>What I built</h4><p>${esc(p.caseStudy.approach)}</p>
          <h4>The hard parts</h4><ul>${p.caseStudy.hard.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
          <h4>Result</h4><p>${esc(p.caseStudy.result)}</p>
        </div>
      </details>` : ""}
    </div>
  </article>`).join("");

// All projects grid
const grid = document.getElementById("grid");
grid.innerHTML = PROJECTS.map(p => `
  <article class="card reveal" data-cats="${p.cats.join(" ")}">
    ${p.img ? `<div class="thumb"><img src="img/${p.img}" alt="${esc(p.name)} screenshot" loading="lazy" data-zoom></div>` : ""}
    <div class="card-body">
      <div class="card-top"><h3>${esc(p.name)}</h3>${p.downloads.length ? `<span class="badge">Installer</span>` : p.live ? `<span class="badge live">Live</span>` : ""}</div>
      <p>${esc(p.desc)}</p>
      <div class="tags">${p.tech.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      <div class="card-actions">${actions(p)}</div>
    </div>
  </article>`).join("");

document.getElementById("stat-projects").textContent = PROJECTS.length;
document.getElementById("stat-downloads").textContent = PROJECTS.filter(p => p.downloads.length).length;
document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll(".chip").forEach(chip => chip.addEventListener("click", () => {
  document.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c === chip));
  const f = chip.dataset.filter;
  grid.querySelectorAll(".card").forEach(el => { el.hidden = f !== "all" && !el.dataset.cats.split(" ").includes(f); });
}));

// Lightbox
const lb = document.getElementById("lightbox");
document.addEventListener("click", e => {
  const img = e.target.closest("[data-zoom]");
  if (img) { lb.querySelector("img").src = img.src; lb.querySelector("img").alt = img.alt; lb.showModal(); }
});
lb.addEventListener("click", () => lb.close());

// Reveal on scroll
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// ---------- v3 motion ----------
// Rotating words in the hero
const words = ["Mac apps", "web platforms", "Python backends", "Windows tools", "things people use"];
const rot = document.getElementById("rotator");
if (rot && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let w = 0, i = words[0].length, deleting = true;
  setTimeout(function tick() {
    const word = words[w];
    i += deleting ? -1 : 1;
    rot.textContent = word.slice(0, i);
    let delay = deleting ? 45 : 85;
    if (deleting && i === 0) { deleting = false; w = (w + 1) % words.length; delay = 300; }
    else if (!deleting && i === words[w].length) { deleting = true; delay = 1800; }
    if (!deleting && i === 0) rot.textContent = "";
    setTimeout(tick, delay);
  }, 2200);
}
// Count-up numbers
document.querySelectorAll("[data-count]").forEach(el => {
  const end = parseInt(el.textContent, 10), suffix = el.dataset.suffix || "";
  const o = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return; o.disconnect();
    const t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + suffix; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
  o.observe(el);
});
// Scroll progress + nav style
const bar = document.getElementById("progress"), nav = document.querySelector(".nav");
const onScroll = () => {
  const h = document.documentElement; bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
  nav.classList.toggle("top", h.scrollTop < 40);
};
addEventListener("scroll", onScroll, { passive: true }); onScroll();
// Spotlight + tilt
document.addEventListener("pointermove", e => {
  const c = e.target.closest(".card, .service, .skill-card");
  if (c) { const r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px"); }
});
document.querySelectorAll(".feature-media").forEach(m => {
  const f = m.querySelector(".frame");
  m.addEventListener("pointermove", e => { const r = m.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    f.style.setProperty("--ry", x * 8 + "deg"); f.style.setProperty("--rx", -y * 8 + "deg"); });
  m.addEventListener("pointerleave", () => { f.style.setProperty("--ry", "0deg"); f.style.setProperty("--rx", "0deg"); });
});

// ---------- v4 ----------
document.getElementById("theme").addEventListener("click", () => {
  const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = t; localStorage.setItem("theme2", t);
});
const menu = document.getElementById("menu");
menu.addEventListener("click", () => { const o = nav.classList.toggle("open"); menu.setAttribute("aria-expanded", o); menu.textContent = o ? "✕" : "☰"; });
nav.querySelectorAll("nav a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); menu.textContent = "☰"; }));
// Wake the free demo servers so the live demos open faster
["https://changia-api-v20o.onrender.com/docs", "https://kazi-api-hqor.onrender.com/docs"]
  .forEach(u => fetch(u, { mode: "no-cors" }).catch(() => {}));
