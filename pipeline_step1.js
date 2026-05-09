const fs = require('fs');
const file = '/Users/vishnu.sastryhk/.gemini/antigravity/scratch/lifeloop/index.html';
let html = fs.readFileSync(file, 'utf8');

// ═══════════════════════════════════════════════════════════
// 1. INJECT PIPELINE CSS before </style>
// ═══════════════════════════════════════════════════════════
const pipelineCSS = `
/* ═══ PIPELINE DEMO ═══════════════════════════════════════════ */
.pipe-dropzone{border:2px dashed var(--br2);border-radius:16px;padding:48px 32px;text-align:center;background:var(--bg3);transition:all .4s;cursor:pointer;position:relative;overflow:hidden}
.pipe-dropzone::before{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,rgba(0,232,122,.06),transparent 70%);opacity:0;transition:opacity .4s}
.pipe-dropzone.dragover{border-color:var(--accent);background:var(--a3);transform:scale(1.01)}.pipe-dropzone.dragover::before{opacity:1}
.pipe-dropzone.uploaded{border-color:var(--accent);border-style:solid}
.pipe-drop-icon{font-size:48px;margin-bottom:16px;display:block;opacity:.7}
.pipe-drop-title{font-family:var(--sans);font-size:18px;font-weight:800;color:var(--text);margin-bottom:8px}
.pipe-drop-sub{font-size:12px;color:var(--t2);line-height:1.7;margin-bottom:16px}
.pipe-file-input{display:none}
.pipe-or{font-size:11px;color:var(--t3);margin:12px 0;letter-spacing:2px}
.pipe-auto-btn{display:inline-flex;align-items:center;gap:8px;padding:12px 28px;background:var(--accent);color:var(--bg);font-family:var(--mono);font-size:11px;letter-spacing:1.5px;font-weight:700;border:none;border-radius:6px;cursor:pointer;text-transform:uppercase;box-shadow:0 0 30px rgba(0,232,122,.2);transition:all .3s}
.pipe-auto-btn:hover{transform:translateY(-3px);box-shadow:0 0 50px rgba(0,232,122,.4)}
.pipe-file-info{display:flex;align-items:center;gap:14px;padding:14px 18px;background:var(--bg4);border:1px solid var(--br2);border-radius:8px;margin-top:16px}
.pipe-file-icon{font-size:28px}
.pipe-file-name{font-family:var(--sans);font-size:14px;font-weight:700;color:var(--text)}
.pipe-file-meta{font-size:10px;color:var(--t3);letter-spacing:.5px;margin-top:2px}

/* Pipeline Progress Tracker */
.pipe-tracker{display:flex;align-items:center;gap:0;margin:36px 0 28px;position:relative}
.pipe-tracker::before{content:'';position:absolute;top:50%;left:24px;right:24px;height:2px;background:var(--bg4);transform:translateY(-50%);z-index:0}
.pipe-tracker-fill{position:absolute;top:50%;left:24px;height:2px;background:linear-gradient(90deg,var(--accent),var(--cyan));transform:translateY(-50%);z-index:1;transition:width 1s cubic-bezier(.16,1,.3,1);width:0%}
.pipe-step{flex:1;display:flex;flex-direction:column;align-items:center;gap:8px;position:relative;z-index:2}
.pipe-step-dot{width:36px;height:36px;border-radius:50%;border:2px solid var(--bg4);background:var(--bg2);display:flex;align-items:center;justify-content:center;font-size:14px;transition:all .5s cubic-bezier(.16,1,.3,1)}
.pipe-step.active .pipe-step-dot{border-color:var(--accent);box-shadow:0 0 20px rgba(0,232,122,.3);animation:pipePulse 1.5s infinite}
.pipe-step.done .pipe-step-dot{border-color:var(--accent);background:var(--accent);color:var(--bg);font-size:14px}
.pipe-step-label{font-size:9px;letter-spacing:1.2px;color:var(--t3);text-transform:uppercase;text-align:center;transition:color .3s;max-width:80px}
.pipe-step.active .pipe-step-label,.pipe-step.done .pipe-step-label{color:var(--accent)}
@keyframes pipePulse{0%,100%{box-shadow:0 0 20px rgba(0,232,122,.3)}50%{box-shadow:0 0 40px rgba(0,232,122,.6)}}

/* Processing Terminal */
.pipe-terminal{background:#000;border:1px solid var(--br2);border-radius:12px;overflow:hidden;font-family:var(--mono);box-shadow:0 20px 60px rgba(0,0,0,.5);max-height:420px;display:flex;flex-direction:column}
.pipe-term-header{background:#080808;padding:10px 16px;display:flex;align-items:center;gap:7px;border-bottom:1px solid #111;flex-shrink:0}
.pipe-term-dots{display:flex;gap:6px}.pipe-term-dots span{width:10px;height:10px;border-radius:50%}
.pipe-term-title{font-size:10px;color:#333;letter-spacing:2px;margin-left:10px;text-transform:uppercase;flex:1}
.pipe-term-status{font-size:9px;letter-spacing:1px;padding:3px 8px;border-radius:3px;text-transform:uppercase}
.pipe-term-status.running{color:var(--accent);background:rgba(0,232,122,.1);border:1px solid rgba(0,232,122,.2)}
.pipe-term-status.complete{color:var(--blue);background:rgba(41,184,245,.1);border:1px solid rgba(41,184,245,.2)}
.pipe-term-body{padding:16px 20px;overflow-y:auto;flex:1;min-height:240px;max-height:360px}
.pipe-term-body::-webkit-scrollbar{width:3px}.pipe-term-body::-webkit-scrollbar-track{background:transparent}.pipe-term-body::-webkit-scrollbar-thumb{background:#222;border-radius:2px}
.pipe-log{font-size:11px;line-height:1.8;margin-bottom:1px;opacity:0;animation:logIn .2s ease forwards}
@keyframes logIn{from{opacity:0;transform:translateX(-6px)}to{opacity:1;transform:translateX(0)}}
.pipe-log.green{color:#00e87a}.pipe-log.blue{color:#29b8f5}.pipe-log.purple{color:#9b6dff}.pipe-log.amber{color:#ffbf2e}.pipe-log.red{color:#ff3d3d}.pipe-log.dim{color:#2d4454}.pipe-log.white{color:#c8dde8}

/* Result Cards */
.pipe-results{display:flex;flex-direction:column;gap:14px}
.pipe-result-card{background:var(--bg2);border:1px solid var(--br);border-radius:10px;padding:20px 24px;position:relative;overflow:hidden;opacity:0;transform:translateY(20px);transition:all .6s cubic-bezier(.16,1,.3,1)}
.pipe-result-card.show{opacity:1;transform:translateY(0)}
.pipe-result-card::before{content:'';position:absolute;top:0;left:0;right:0;height:2px}
.pipe-result-card.step1::before{background:linear-gradient(90deg,var(--accent),transparent)}
.pipe-result-card.step2::before{background:linear-gradient(90deg,var(--blue),transparent)}
.pipe-result-card.step3::before{background:linear-gradient(90deg,var(--purple),transparent)}
.pipe-result-card.step4::before{background:linear-gradient(90deg,var(--amber),transparent)}
.pipe-result-card.step5::before{background:linear-gradient(90deg,var(--cyan),transparent)}
.pipe-rc-header{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.pipe-rc-icon{font-size:22px}
.pipe-rc-title{font-family:var(--sans);font-size:15px;font-weight:800;color:var(--text)}
.pipe-rc-badge{font-size:8px;letter-spacing:1.5px;padding:3px 8px;border-radius:3px;text-transform:uppercase;margin-left:auto}
.pipe-rc-badge.ok{color:var(--accent);background:rgba(0,232,122,.1);border:1px solid rgba(0,232,122,.2)}
.pipe-rc-body{display:flex;flex-direction:column;gap:6px}
.pipe-rc-row{display:flex;align-items:center;gap:10px;font-size:11px;color:var(--t2);line-height:1.6}
.pipe-rc-dot{width:5px;height:5px;border-radius:50%;flex-shrink:0}
.pipe-rc-metric{display:inline-flex;align-items:baseline;gap:6px;margin-top:10px;padding:10px 14px;background:var(--bg3);border:1px solid var(--br);border-radius:6px}
.pipe-rc-metric-val{font-family:var(--sans);font-size:22px;font-weight:800;color:var(--accent)}
.pipe-rc-metric-label{font-size:10px;color:var(--t3);letter-spacing:.5px}

/* Pipeline Layout */
.pipe-main{display:grid;grid-template-columns:1fr 380px;gap:28px;margin-top:0}
@media(max-width:900px){.pipe-main{grid-template-columns:1fr !important}}

.pipe-reset{display:inline-flex;align-items:center;gap:8px;padding:12px 28px;background:transparent;color:var(--t2);font-family:var(--mono);font-size:11px;letter-spacing:1.5px;border:1px solid var(--br2);border-radius:6px;cursor:pointer;text-transform:uppercase;transition:all .3s;margin-top:20px}
.pipe-reset:hover{color:var(--accent);border-color:var(--accent);background:var(--a3)}

body.light .pipe-terminal{background:#1a1a2e !important}
body.light .pipe-term-header{background:#16162a !important}
body.light .pipe-dropzone{background:var(--bg2)}
body.light .pipe-result-card{background:var(--bg2);box-shadow:0 4px 20px rgba(0,0,0,.06)}
body.light .pipe-file-info{background:var(--bg3)}
`;

html = html.replace('</style>', pipelineCSS + '\n</style>');

// ═══════════════════════════════════════════════════════════
// 2. REPLACE DEMO SECTION HTML
// ═══════════════════════════════════════════════════════════
const oldDemoStart = '<!-- DEMO SECTION -->';
const oldDemoEnd = '</section>\n\n<!-- DATA VIZ -->';
const oldDemoIdx = html.indexOf(oldDemoStart);
const oldDemoEndIdx = html.indexOf(oldDemoEnd, oldDemoIdx);

if (oldDemoIdx === -1 || oldDemoEndIdx === -1) {
    console.error('Could not find demo section markers!');
    process.exit(1);
}

const newDemoHTML = `<!-- DEMO SECTION — INTERACTIVE PIPELINE -->
<section id="demo" class="section">
  <div class="demo-inner">
    <div class="demo-header r0">
      <div class="sec-tag">Interactive Pipeline</div>
      <h2 class="sec-h2">Upload a Grant.<br><em>Watch the System Work.</em></h2>
      <p class="sec-desc" style="margin:0 auto;text-align:center">Drop a grant PDF below — or run with sample data — and watch LifeLoop's four agents process it through the entire pipeline in real time.</p>
    </div>

    <!-- FILE DROP ZONE -->
    <div class="pipe-dropzone r0" id="pipeDropzone" style="transition-delay:.1s">
      <span class="pipe-drop-icon">📄</span>
      <div class="pipe-drop-title">Drop a Grant PDF Here</div>
      <div class="pipe-drop-sub">Or click to browse. Any file works for this demo — we'll simulate AI analysis on any document.</div>
      <input type="file" class="pipe-file-input" id="pipeFileInput" accept=".pdf,.doc,.docx,.txt,.xlsx,.csv">
      <div class="pipe-or">— OR —</div>
      <button class="pipe-auto-btn" id="pipeAutoBtn" onclick="pipelineStart(null)">⚡ Run Demo with Sample Data</button>
      <div class="pipe-file-info" id="pipeFileInfo" style="display:none">
        <span class="pipe-file-icon">📎</span>
        <div>
          <div class="pipe-file-name" id="pipeFileName"></div>
          <div class="pipe-file-meta" id="pipeFileMeta"></div>
        </div>
      </div>
    </div>

    <!-- PROGRESS TRACKER -->
    <div class="pipe-tracker r0" id="pipeTracker" style="display:none;transition-delay:.15s">
      <div class="pipe-tracker-fill" id="pipeTrackerFill"></div>
      <div class="pipe-step" id="ps1"><div class="pipe-step-dot">📄</div><div class="pipe-step-label">Parse</div></div>
      <div class="pipe-step" id="ps2"><div class="pipe-step-dot">🔍</div><div class="pipe-step-label">Detect</div></div>
      <div class="pipe-step" id="ps3"><div class="pipe-step-dot">🕸</div><div class="pipe-step-label">Match</div></div>
      <div class="pipe-step" id="ps4"><div class="pipe-step-dot">✍️</div><div class="pipe-step-label">Execute</div></div>
      <div class="pipe-step" id="ps5"><div class="pipe-step-dot">🧠</div><div class="pipe-step-label">Memory</div></div>
    </div>

    <!-- MAIN: TERMINAL + RESULTS -->
    <div class="pipe-main" id="pipeMain" style="display:none">
      <!-- Terminal -->
      <div class="pipe-terminal">
        <div class="pipe-term-header">
          <div class="pipe-term-dots"><span style="background:#ff5f57"></span><span style="background:#febc2e"></span><span style="background:#28c840"></span></div>
          <div class="pipe-term-title">lifeloop · pipeline · processing</div>
          <div class="pipe-term-status running" id="pipeTermStatus">RUNNING</div>
        </div>
        <div class="pipe-term-body" id="pipeTermBody"></div>
      </div>
      <!-- Results -->
      <div class="pipe-results" id="pipeResults"></div>
    </div>

    <button class="pipe-reset" id="pipeResetBtn" style="display:none" onclick="pipelineReset()">↺ Reset &amp; Run Again</button>
  </div>
</section>

<!-- DATA VIZ -->`;

html = html.substring(0, oldDemoIdx) + newDemoHTML + html.substring(oldDemoEndIdx + oldDemoEnd.length);

fs.writeFileSync(file, html);
console.log('Step 1: CSS + HTML injected. Size:', html.length);
