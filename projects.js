const GH = "https://github.com/noeljoel77776-cmd/";
const dl = (repo, file) => `${GH}${repo}/releases/download/v1.0/${file}`;

// cat: mac | windows | web | ext | design
const PROJECTS = [
  { name: "MacPollar", repo: "macpollar", cats: ["mac"], tech: ["Swift", "SwiftUI", "AppKit"],
    desc: "Menu-bar app that combines fan control, your public IP and an animated runner icon. The notch shows what's playing, with controls.",
    downloads: [["Mac", dl("macpollar", "MacPollar-Mac.zip")]] },
  { name: "BigSend", repo: "bigsend", cats: ["mac", "windows"], tech: ["Go", "croc"],
    desc: "Send very large files between Mac and Windows with a simple app. Transfers are encrypted and resume after a dropped connection.",
    downloads: [["Mac", dl("bigsend", "BigSend-Mac.zip")], ["Windows", dl("bigsend", "BigSend-Windows.zip")]] },
  { name: "Lazaro Terminal", repo: "lazaro-terminal", cats: ["mac"], tech: ["Swift", "Metal"],
    desc: "Charting app like TradingView, with GPU-rendered charts and live data from Deriv, Binance, Yahoo and OANDA.",
    downloads: [["Mac", dl("lazaro-terminal", "LazaroTerminal.dmg")]] },
  { name: "Lazaro Gaming Bridge", repo: "lazaro-gaming-bridge", cats: ["mac"], tech: ["Swift", "Wine", "GPTK"],
    desc: "Runs Windows games on Apple Silicon Macs. It's a SwiftUI launcher over a Wine + D3DMetal runtime, with a command-line tool too.",
    downloads: [["Mac", dl("lazaro-gaming-bridge", "LazaroGamingBridge-0.3.0.dmg")]] },
  { name: "Geo Kill Switch", repo: "geo-kill-switch-macos", cats: ["mac"], tech: ["Swift", "Network"],
    desc: "Compliance menu-bar app that cuts internet access when your connection leaves the allowed country. It has alerts, a dashboard and a per-app block list.",
    downloads: [["Mac (.dmg)", dl("geo-kill-switch-macos", "GeoComplianceKillSwitch-2.0.0.dmg")], ["Mac (.pkg)", dl("geo-kill-switch-macos", "GeoComplianceKillSwitch-Installer-2.0.0.pkg")]] },
  { name: "Geo Kill Switch for Windows", repo: "geo-kill-switch-windows", cats: ["windows"], tech: ["C#", "WPF"],
    desc: "The Windows edition of Geo Kill Switch, with a dashboard, alerts, program selection and a crash reporter.", downloads: [] },
  { name: "AutoClicker", repo: "autoclicker", cats: ["mac"], tech: ["Swift", "AppKit"],
    desc: "Native macOS auto clicker with global hotkeys and recorded keyboard shortcuts, built on a low-level event tap.",
    downloads: [["Mac", dl("autoclicker", "AutoClicker.dmg")]] },
  { name: "AudioSplit", repo: "audiosplit", cats: ["mac", "ext"], tech: ["Swift", "Chrome MV3"],
    desc: "Send each Chrome tab's audio to a different speaker or headset. It pairs a Swift audio engine with a Chrome extension.",
    downloads: [["Mac", dl("audiosplit", "AudioSplit.dmg")]] },
  { name: "Agent Map", repo: "agent-map", cats: ["mac"], tech: ["Swift", "SwiftUI"],
    desc: "Shows a visual node map of every AI agent, MCP server and background service on a Mac, and lets you switch each one on or off.",
    downloads: [["Mac", dl("agent-map", "AgentMap-Mac.zip")]] },
  { name: "Mouse Studio", repo: "mouse-studio", cats: ["mac"], tech: ["Swift", "IOKit HID"],
    desc: "Visual button remapper for multi-button mice. Click a button on the picture of the mouse and give it any action.",
    downloads: [["Mac", dl("mouse-studio", "MouseStudio-Mac.zip")]] },
  { name: "MouseAnchor", repo: "mouse-anchor", cats: ["mac"], tech: ["Swift"],
    desc: "Pins each mouse or trackpad to its own display. Touch a device and the cursor jumps to that device's screen.", downloads: [] },
  { name: "APK Runner for Windows", repo: "apk-runner-windows", cats: ["windows"], tech: ["Go", "Android emulator", "scrcpy"],
    desc: "Runs Android apps on Windows, each in its own window, like a normal desktop program.",
    downloads: [["Windows (.exe)", dl("apk-runner-windows", "APKRunner.exe")], ["Windows (.zip)", dl("apk-runner-windows", "APKRunner-Windows.zip")]] },
  { name: "KAZI", repo: "kazi", cats: ["web"], tech: ["FastAPI", "PostgreSQL", "Next.js", "Flutter"],
    desc: "On-demand labour marketplace for Tanzania that connects customers with verified workers. One API serves the web app, the mobile app and the admin panels.", downloads: [] },
  { name: "Changia", repo: "changia", cats: ["web"], tech: ["FastAPI", "Next.js 16", "Docker"],
    desc: "Fundraising platform with organisation verification, a campaign page builder, donations, subscriptions, analytics and audit logs.", downloads: [] },
  { name: "Twiga Wallet", repo: "twiga-wallet", cats: ["web"], tech: ["FastAPI", "Flutter"],
    desc: "Mobile wallet with payroll, a demo investment section and a tamper-evident, hash-chained ledger.", downloads: [] },
  { name: "Twiga Token", repo: "twiga-token", cats: ["web"], tech: ["Solidity", "BNB Chain"],
    desc: "ERC-20 token that supports wildlife conservation in Tanzania, deployed live on BNB Chain.", downloads: [] },
  { name: "WordPress MCP", repo: "wordpress-mcp", cats: ["web"], tech: ["Node.js", "MCP", "WordPress"],
    desc: "MCP server that gives AI agents 28 WordPress tools. I used it to build a tour-booking site with Stripe payments.", downloads: [] },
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

const grid = document.getElementById("grid");
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function card(p) {
  const tags = p.tech.map(t => `<span class="tag">${esc(t)}</span>`).join("");
  const dls = p.downloads.map(([label, url]) =>
    `<a class="btn small primary" href="${url}">↓ ${esc(label)}</a>`).join("");
  const badge = p.downloads.length ? `<span class="badge">Installer</span>` : "";
  return `<article class="card" data-cats="${p.cats.join(" ")}">
    <div class="card-top"><h3>${esc(p.name)}</h3>${badge}</div>
    <p>${esc(p.desc)}</p>
    <div class="tags">${tags}</div>
    <div class="card-actions">${dls}<a class="btn small ghost" href="${GH}${p.repo}" target="_blank" rel="noopener">Code ↗</a></div>
  </article>`;
}

grid.innerHTML = PROJECTS.map(card).join("");
document.getElementById("stat-projects").textContent = PROJECTS.length;
document.getElementById("stat-downloads").textContent = PROJECTS.filter(p => p.downloads.length).length;
document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll(".chip").forEach(chip => chip.addEventListener("click", () => {
  document.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c === chip));
  const f = chip.dataset.filter;
  grid.querySelectorAll(".card").forEach(el => {
    el.hidden = f !== "all" && !el.dataset.cats.split(" ").includes(f);
  });
}));
