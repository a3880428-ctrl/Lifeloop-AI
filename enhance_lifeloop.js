const fs = require('fs');
const file = '/Users/vishnu.sastryhk/.gemini/antigravity/scratch/lifeloop/index.html';
let html = fs.readFileSync(file, 'utf8');

// 1. Add light theme CSS variables after the dark theme :root
const lightThemeCSS = `
/* LIGHT THEME */
body.light{
  --bg:#eef4fb;--bg2:#ffffff;--bg3:#f0f4f8;--bg4:#e2e8f0;--bg5:#d8e0ea;
  --accent:#00a86b;--a2:#00c97f;--a3:rgba(0,168,107,0.10);--aglow:rgba(0,168,107,0.22);
  --red:#e53935;--orng:#f4511e;--amber:#f9a825;--blue:#1e88e5;--cyan:#0097a7;--purple:#6d5cff;
  --text:#0d1b2a;--t2:#5d7287;--t3:#94a3b8;
  --br:rgba(0,0,0,0.06);--br2:rgba(0,0,0,0.12);
}
body.light::before{background:none !important}
body.light::after{background:none !important}
body.light nav{background:rgba(255,255,255,.78) !important;border-color:rgba(0,0,0,.08) !important}
body.light nav.scrolled{background:rgba(255,255,255,.95) !important}
body.light .nav-cta{color:#fff}
body.light .btn-primary{color:#fff}
body.light .mkt-submit{color:#fff}
body.light .terminal-window{background:#1a1a2e !important}
body.light .t-header{background:#16162a !important}
body.light .pstat{background:var(--bg2);box-shadow:0 4px 20px rgba(0,0,0,.06)}
body.light .sol-card{background:var(--bg2);box-shadow:0 4px 20px rgba(0,0,0,.06)}
body.light .agent-card{background:var(--bg2);box-shadow:0 4px 20px rgba(0,0,0,.06)}
body.light .mkt-card{background:var(--bg2);box-shadow:0 2px 12px rgba(0,0,0,.04)}
body.light .step-card{background:var(--bg2);box-shadow:0 4px 20px rgba(0,0,0,.06)}
body.light .diff-col{background:var(--bg2);box-shadow:0 4px 20px rgba(0,0,0,.06)}
body.light .dvm{background:var(--bg2)}
body.light .demo-detail-panel{background:var(--bg2)}
body.light .hero-stats{background:rgba(255,255,255,.85);box-shadow:0 8px 40px rgba(0,0,0,.08)}
body.light .ppill{background:var(--bg2)}
body.light .mkt-form-card{background:var(--bg2);box-shadow:0 4px 20px rgba(0,0,0,.06)}
body.light .runway-form{background:var(--bg2);box-shadow:0 4px 20px rgba(0,0,0,.06)}
body.light .runway-result{background:var(--bg2);box-shadow:0 4px 20px rgba(0,0,0,.06)}
body.light .runway-ai-advice{background:var(--bg2)}
body.light .credit-meter{background:var(--bg2)}
body.light .dv-chart-box{background:var(--bg2);box-shadow:0 4px 20px rgba(0,0,0,.06)}
body.light .graph-canvas-wrap{background:var(--bg2);box-shadow:0 4px 20px rgba(0,0,0,.06)}
body.light .problem-canvas-wrap{background:var(--bg2);box-shadow:0 4px 20px rgba(0,0,0,.06)}
body.light .live-feed{background:var(--bg2)}
body.light .feed-badge span{background:rgba(0,168,107,.08)}
body.light .ddp-item{background:var(--bg3)}
body.light .demo-orb{background:var(--bg2);box-shadow:0 4px 20px rgba(0,0,0,.08)}
body.light .agent-stat{background:var(--bg3)}
body.light .mkt-field input,body.light .mkt-field select,body.light .mkt-field textarea{background:var(--bg3);border-color:rgba(0,0,0,.1);color:var(--text)}
body.light footer{background:var(--bg2) !important}
body.light .advice-card.grant{background:rgba(0,168,107,.06)}
body.light .advice-card.loan{background:rgba(30,136,229,.06)}
body.light .advice-card.wait{background:rgba(249,168,37,.06)}
body.light .credit-detail-item{background:var(--bg3)}
body.light .gl-item{background:rgba(255,255,255,.9)}

/* THEME TOGGLE BUTTON */
.theme-toggle{position:fixed;bottom:28px;right:28px;width:54px;height:54px;border-radius:50%;border:1px solid var(--br2);background:var(--bg2);color:var(--text);cursor:pointer;font-size:22px;z-index:10000;display:flex;align-items:center;justify-content:center;box-shadow:0 8px 32px rgba(0,0,0,.25);backdrop-filter:blur(12px);transition:all .4s cubic-bezier(.16,1,.3,1)}
.theme-toggle:hover{transform:rotate(20deg) scale(1.12);box-shadow:0 12px 40px rgba(0,232,122,.25);border-color:var(--accent)}

/* MOUSE GLOW */
#mouseGlow{position:fixed;width:350px;height:350px;border-radius:50%;background:radial-gradient(circle,rgba(0,232,122,.12),transparent 70%);pointer-events:none;transform:translate(-50%,-50%);z-index:-1;transition:opacity .3s}
body.light #mouseGlow{background:radial-gradient(circle,rgba(0,168,107,.08),transparent 70%)}

/* FLOATING BACKGROUND ORBS */
.bg-orbs{position:fixed;inset:0;overflow:hidden;z-index:-2;pointer-events:none}
.bg-orb{position:absolute;border-radius:50%;filter:blur(120px);opacity:.15;animation:orbFloat 18s ease-in-out infinite}
body.light .bg-orb{opacity:.12;filter:blur(140px)}
.bg-orb-1{width:550px;height:550px;background:var(--accent);top:-120px;left:-120px}
.bg-orb-2{width:400px;height:400px;background:var(--cyan);top:35%;right:-100px;animation-delay:-5s}
.bg-orb-3{width:350px;height:350px;background:var(--purple);bottom:-100px;left:30%;animation-delay:-10s}
@keyframes orbFloat{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-35px) scale(1.1)}}

/* GLASSMORPHISM ENHANCEMENTS */
.sol-card,.agent-card,.step-card,.mkt-form-card,.diff-col,.demo-detail-panel,.runway-form,.runway-result,.runway-ai-advice,.pstat,.credit-meter{
  backdrop-filter:blur(16px) saturate(140%);-webkit-backdrop-filter:blur(16px) saturate(140%);
}

/* SMOOTH BODY TRANSITION */
body{transition:background .5s ease,color .4s ease}

/* ENHANCED CARD HOVER GLOW */
.sol-card:hover{transform:perspective(800px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) scale(1.04) !important;box-shadow:0 25px 70px rgba(0,0,0,.4),0 0 40px rgba(0,232,122,.08) !important}
.agent-card:hover{box-shadow:0 25px 70px rgba(0,0,0,.4),0 0 0 1px var(--agent-border),0 0 40px var(--agent-bg) !important}

/* CURSOR — make it work in light mode */
body.light .cursor{background:var(--accent);box-shadow:0 0 14px var(--accent)}
body.light .cursor-ring{border-color:rgba(0,168,107,.4)}
body.light .cursor.big{background:rgba(0,168,107,.3)}
body.light .cursor-ring.big{border-color:rgba(0,168,107,.6)}

/* SCROLL PROGRESS — light mode */
body.light #prog{background:linear-gradient(90deg,var(--accent),var(--blue),var(--purple));box-shadow:0 0 8px var(--accent)}

/* RESPONSIVE NAV HAMBURGER */
.nav-hamburger{display:none;flex-direction:column;gap:5px;background:none;border:none;cursor:pointer;padding:8px;z-index:1001}
.nav-hamburger span{display:block;width:24px;height:2px;background:var(--text);border-radius:2px;transition:.3s}
@media(max-width:900px){
  .nav-links{display:none !important;position:fixed;top:64px;left:0;right:0;background:var(--bg2);border-bottom:1px solid var(--br);flex-direction:column;padding:16px 24px;gap:0}
  .nav-links.open{display:flex !important}
  .nav-link{padding:12px 0;border-bottom:1px solid var(--br)}
  .nav-hamburger{display:flex}
  .nav-cta{display:none}
  .agents-grid{grid-template-columns:1fr 1fr !important}
  .solution-grid{grid-template-columns:1fr !important}
  .problem-grid{grid-template-columns:1fr !important}
  .terminal-inner{grid-template-columns:1fr !important}
  .diff-grid{grid-template-columns:1fr !important}
  .dataviz-grid{grid-template-columns:1fr !important}
  .demo-steps{grid-template-columns:repeat(3,1fr) !important}
  .ddp-content{grid-template-columns:1fr !important}
  .mkt-grid{grid-template-columns:1fr !important}
  .runway-grid{grid-template-columns:1fr !important}
  .story-step{grid-template-columns:1fr 60px 1fr !important}
}
@media(max-width:600px){
  .agents-grid{grid-template-columns:1fr !important}
  .demo-steps{grid-template-columns:1fr 1fr !important}
  .hero-stats{flex-direction:column}
  .hs-cell:not(:last-child){border-right:none;border-bottom:1px solid var(--br)}
  .marketplace-tabs{flex-wrap:wrap}
  .credit-arc-wrap{flex-direction:column;text-align:center}
}
`;

// Insert light theme CSS before </style>
html = html.replace('</style>', lightThemeCSS + '\n</style>');

// 2. Add theme toggle button, mouse glow, and background orbs after <body>
const bodyAdditions = `
<button class="theme-toggle" id="themeToggle" aria-label="Toggle theme">🌙</button>
<div id="mouseGlow"></div>
<div class="bg-orbs">
  <div class="bg-orb bg-orb-1"></div>
  <div class="bg-orb bg-orb-2"></div>
  <div class="bg-orb bg-orb-3"></div>
</div>
`;
html = html.replace('<div id="prog">', bodyAdditions + '\n<div id="prog">');

// 3. Add hamburger button to nav
html = html.replace(
  '<div class="nav-links">',
  '<button class="nav-hamburger" id="navHamburger" onclick="document.querySelector(\'.nav-links\').classList.toggle(\'open\')"><span></span><span></span><span></span></button>\n  <div class="nav-links">'
);

// 4. Add theme toggle + mouse glow JS before closing </script>
const enhancedJS = `

// ── THEME TOGGLE ─────────────────────────────────────────────────
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('lifeloop-theme');
if(savedTheme === 'light'){
  document.body.classList.add('light');
  themeToggle.innerHTML = '☀️';
}
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  const isLight = document.body.classList.contains('light');
  themeToggle.innerHTML = isLight ? '☀️' : '🌙';
  localStorage.setItem('lifeloop-theme', isLight ? 'light' : 'dark');
});

// ── MOUSE GLOW ───────────────────────────────────────────────────
const mouseGlow = document.getElementById('mouseGlow');
let glowX = 0, glowY = 0, glowTargetX = 0, glowTargetY = 0;
window.addEventListener('mousemove', (e) => {
  glowTargetX = e.clientX;
  glowTargetY = e.clientY;
});
function animGlow() {
  glowX += (glowTargetX - glowX) * 0.08;
  glowY += (glowTargetY - glowY) * 0.08;
  mouseGlow.style.left = glowX + 'px';
  mouseGlow.style.top = glowY + 'px';
  requestAnimationFrame(animGlow);
}
animGlow();

// ── MARKETPLACE TABS (was missing) ───────────────────────────────
function switchMktTab(btn, tab) {
  document.querySelectorAll('.mkt-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.mkt-panel').forEach(p => p.classList.remove('active'));
  if(tab === 'apply') document.getElementById('mktApply').classList.add('active');
  if(tab === 'post') document.getElementById('mktPost').classList.add('active');
  if(tab === 'listings') document.getElementById('mktListings').classList.add('active');
}

function submitApply() {
  document.getElementById('applyNotify').style.display = 'block';
  setTimeout(() => { document.getElementById('applyNotify').style.display = 'none'; }, 5000);
}
function submitPost() {
  document.getElementById('postNotify').style.display = 'block';
  setTimeout(() => { document.getElementById('postNotify').style.display = 'none'; }, 5000);
}

// ── AI RUNWAY CALCULATOR ─────────────────────────────────────────
function updateRunway() {
  const cash = +document.getElementById('rwCash').value;
  const burn = +document.getElementById('rwBurn').value;
  const rev = +document.getElementById('rwRev').value;
  const credit = +document.getElementById('rwCredit').value;
  const orders = +document.getElementById('rwOrders').value;

  document.getElementById('rwCashVal').textContent = '₹' + cash + 'L';
  document.getElementById('rwBurnVal').textContent = '₹' + burn + 'L';
  document.getElementById('rwRevVal').textContent = '₹' + rev + 'L';
  document.getElementById('rwCreditVal').textContent = credit;
  document.getElementById('rwOrdersVal').textContent = '₹' + orders + 'L';

  const netBurn = Math.max(0.5, burn - rev);
  const totalCash = cash + orders * 0.6;
  const creditBoost = credit / 1000 * 0.25;
  const days = Math.round((totalCash / netBurn) * 30 * (1 + creditBoost));

  document.getElementById('rwDaysOut').textContent = days + ' days';
  document.getElementById('rwBarBurnVal').textContent = '₹' + burn + 'L/mo';
  document.getElementById('rwBarRevVal').textContent = '₹' + rev + 'L/mo';
  document.getElementById('rwBarOrdersVal').textContent = '₹' + orders + 'L';
  document.getElementById('rwBarCreditVal').textContent = credit + ' pts';
  document.getElementById('rwBarBurn').style.width = Math.min(100, burn / 50 * 100) + '%';
  document.getElementById('rwBarRev').style.width = Math.min(100, rev / 80 * 100) + '%';
  document.getElementById('rwBarOrders').style.width = Math.min(100, orders / 100 * 100) + '%';
  document.getElementById('rwBarCredit').style.width = Math.min(100, credit / 1000 * 100) + '%';

  let situation, labelColor;
  if (days > 180) { situation = 'Healthy runway — focus on growth'; labelColor = 'var(--accent)'; }
  else if (days > 90) { situation = 'Moderate pressure — action recommended within 30 days'; labelColor = 'var(--amber)'; }
  else if (days > 30) { situation = 'Critical — immediate funding required'; labelColor = 'var(--orng)'; }
  else { situation = 'Emergency — survival mode activated'; labelColor = 'var(--red)'; }
  document.getElementById('rwSituationLabel').textContent = situation;
  document.getElementById('rwSituationLabel').style.color = labelColor;

  // Credit score arc
  const arcFill = document.getElementById('creditArcFill');
  const arcLen = 125.66;
  const offset = arcLen - (credit / 1000) * arcLen;
  arcFill.setAttribute('stroke-dashoffset', offset);
  document.getElementById('creditScoreBig').textContent = credit;

  let scoreTier;
  if (credit >= 800) scoreTier = 'EXCELLENT';
  else if (credit >= 600) scoreTier = 'GOOD';
  else if (credit >= 400) scoreTier = 'MODERATE';
  else if (credit >= 200) scoreTier = 'BUILDING';
  else scoreTier = 'NEW';
  document.getElementById('creditScoreLabel').textContent = scoreTier;

  // Credit details
  const placed = Math.floor(credit / 140);
  const grants = Math.floor(credit / 210);
  const coops = Math.floor(credit / 420);
  const supplier = Math.round(credit * 100);
  document.getElementById('cdPlaced').textContent = placed;
  document.getElementById('cdGrants').textContent = grants;
  document.getElementById('cdCoops').textContent = coops;
  document.getElementById('cdSupplier').textContent = '₹' + (supplier >= 1000 ? Math.round(supplier/1000) + 'K' : supplier);

  // AI Advice
  const adviceEl = document.getElementById('adviceCards');
  let adviceHTML = '';

  if (days <= 90) {
    adviceHTML += '<div class="advice-card grant"><div class="advice-card-header"><div class="advice-card-title">🎯 Apply for Grants Immediately</div><div class="advice-card-badge">HIGH PRIORITY</div></div><p>Your runway is below safe threshold. LifeLoop has identified matching grants:</p><div class="advice-card-grants"><div class="grant-item"><div class="grant-dot"></div>MSME Emergency Support: ₹15L (12 days left)</div><div class="grant-item"><div class="grant-dot"></div>State Working Capital Scheme: ₹8L (ongoing)</div></div></div>';
  }
  if (burn > rev * 1.5) {
    adviceHTML += '<div class="advice-card loan"><div class="advice-card-header"><div class="advice-card-title">🏦 Consider Bridge Financing</div><div class="advice-card-badge">RECOMMENDED</div></div><p>Burn rate significantly exceeds revenue. A bridge loan can extend runway while grants are processed.</p></div>';
  }
  if (days > 180) {
    adviceHTML += '<div class="advice-card wait"><div class="advice-card-header"><div class="advice-card-title">⏳ Monitor — No Urgent Action</div><div class="advice-card-badge">LOW RISK</div></div><p>Runway is healthy. Continue building credit score through marketplace placements for better future grant access.</p></div>';
  }
  if (!adviceHTML) {
    adviceHTML = '<div class="advice-card grant"><div class="advice-card-header"><div class="advice-card-title">📊 Moderate Risk Profile</div><div class="advice-card-badge">MONITOR</div></div><p>Keep improving credit score and explore grant opportunities to extend runway.</p></div>';
  }
  adviceEl.innerHTML = adviceHTML;
}
updateRunway();
`;

html = html.replace('</script>', enhancedJS + '\n</script>');

// 5. Fix the broken footer CSS (line 473 has missing "footer{")
html = html.replace(
  'padding:24px 40px;background:rgba(2,6,10,.98);border-top:1px solid var(--br);display:flex;align-items:center;justify-content:space-between;font-size:10px;color:var(--t3)}',
  'footer{padding:24px 40px;background:rgba(2,6,10,.98);border-top:1px solid var(--br);display:flex;align-items:center;justify-content:space-between;font-size:10px;color:var(--t3)}'
);

// 6. Remove cursor:none from body (let custom cursor work but don't hide on touch devices)
html = html.replace('cursor:none}', 'cursor:default}');

// Write the enhanced file
fs.writeFileSync(file, html);
console.log('Enhanced file written! Size:', html.length, 'bytes');
