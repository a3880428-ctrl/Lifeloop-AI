const fs = require('fs');
const file = '/Users/vishnu.sastryhk/.gemini/antigravity/scratch/lifeloop/index.html';
let html = fs.readFileSync(file, 'utf8');

// ═══════════════════════════════════════════════════════════
// 1. INJECT AGENT DEMO CSS before </style>
// ═══════════════════════════════════════════════════════════
const agentDemoCSS = `
/* ═══ AGENT DEMO SIMULATION ══════════════════════════════════ */
.agent-activate-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:11px 16px;margin-top:16px;background:transparent;color:var(--agent-color);font-family:var(--mono);font-size:10px;letter-spacing:1.5px;font-weight:700;border:1px solid var(--agent-border);border-radius:6px;cursor:pointer;text-transform:uppercase;transition:all .3s;position:relative;overflow:hidden}
.agent-activate-btn::before{content:'';position:absolute;inset:0;background:var(--agent-bg);opacity:0;transition:opacity .3s}
.agent-activate-btn:hover{transform:translateY(-2px);box-shadow:0 0 30px var(--agent-bg)}
.agent-activate-btn:hover::before{opacity:1}
.agent-activate-btn span{position:relative;z-index:1}
.agent-activate-btn.running{border-color:var(--agent-color);background:var(--agent-bg);pointer-events:none}
.agent-activate-btn.running span::after{content:'';display:inline-block;width:12px;height:12px;border:2px solid var(--agent-color);border-top-color:transparent;border-radius:50%;animation:agSpin .6s linear infinite;margin-left:8px;vertical-align:middle}
@keyframes agSpin{to{transform:rotate(360deg)}}
.agent-card.active-demo{border-color:var(--agent-border) !important;box-shadow:0 0 50px var(--agent-bg),0 20px 60px rgba(0,0,0,.5) !important;z-index:5}

/* Agent Demo Panel */
.agent-demo-panel{max-width:1200px;margin:40px auto 0;display:none;gap:28px;animation:fadeUp .5s ease both}
.agent-demo-panel.show{display:grid;grid-template-columns:1fr 360px}
@media(max-width:900px){.agent-demo-panel.show{grid-template-columns:1fr !important}}
.agent-demo-term{background:#000;border:1px solid var(--br2);border-radius:12px;overflow:hidden;font-family:var(--mono);box-shadow:0 20px 60px rgba(0,0,0,.5)}
.agent-demo-term-head{background:#080808;padding:10px 16px;display:flex;align-items:center;gap:7px;border-bottom:1px solid #111}
.agent-demo-term-dots{display:flex;gap:6px}.agent-demo-term-dots span{width:10px;height:10px;border-radius:50%}
.agent-demo-term-title{font-size:10px;color:#333;letter-spacing:2px;margin-left:10px;text-transform:uppercase;flex:1}
.agent-demo-term-badge{font-size:9px;letter-spacing:1px;padding:3px 8px;border-radius:3px;text-transform:uppercase}
.agent-demo-term-body{padding:16px 20px;overflow-y:auto;min-height:280px;max-height:380px}
.agent-demo-term-body::-webkit-scrollbar{width:3px}.agent-demo-term-body::-webkit-scrollbar-track{background:transparent}.agent-demo-term-body::-webkit-scrollbar-thumb{background:#222;border-radius:2px}
.ag-log{font-size:11px;line-height:1.8;margin-bottom:1px;opacity:0;animation:logIn .2s ease forwards}

/* Agent Results Panel */
.agent-demo-results{display:flex;flex-direction:column;gap:12px}
.ag-result{background:var(--bg2);border:1px solid var(--br);border-radius:10px;padding:18px 20px;opacity:0;transform:translateY(16px);transition:all .5s cubic-bezier(.16,1,.3,1);position:relative;overflow:hidden}
.ag-result.show{opacity:1;transform:translateY(0)}
.ag-result::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--ag-color,var(--accent)),transparent)}
.ag-result-head{display:flex;align-items:center;gap:10px;margin-bottom:10px}
.ag-result-icon{font-size:20px}
.ag-result-title{font-family:var(--sans);font-size:14px;font-weight:800;color:var(--text)}
.ag-result-items{display:flex;flex-direction:column;gap:5px}
.ag-result-item{display:flex;align-items:center;gap:8px;font-size:11px;color:var(--t2)}
.ag-result-dot{width:4px;height:4px;border-radius:50%;background:var(--ag-color,var(--accent));flex-shrink:0}
.ag-result-metric{display:flex;align-items:baseline;gap:8px;margin-top:10px;padding:8px 12px;background:var(--bg3);border:1px solid var(--br);border-radius:6px}
.ag-result-metric-val{font-family:var(--sans);font-size:20px;font-weight:800}
.ag-result-metric-label{font-size:9px;color:var(--t3);letter-spacing:.5px}

.agent-demo-controls{text-align:center;margin-top:20px;max-width:1200px;margin-left:auto;margin-right:auto}
.agent-run-all{display:inline-flex;align-items:center;gap:10px;padding:14px 36px;background:linear-gradient(135deg,var(--accent),var(--cyan));color:var(--bg);font-family:var(--mono);font-size:11px;letter-spacing:2px;font-weight:700;border:none;border-radius:6px;cursor:pointer;text-transform:uppercase;box-shadow:0 0 40px rgba(0,232,122,.25);transition:all .3s;margin-top:28px}
.agent-run-all:hover{transform:translateY(-3px);box-shadow:0 0 60px rgba(0,232,122,.4)}
.agent-run-all.running{pointer-events:none;opacity:.6}

body.light .agent-demo-term{background:#1a1a2e !important}
body.light .agent-demo-term-head{background:#16162a !important}
body.light .ag-result{background:var(--bg2);box-shadow:0 4px 20px rgba(0,0,0,.06)}
`;

html = html.replace('</style>', agentDemoCSS + '\n</style>');

// ═══════════════════════════════════════════════════════════
// 2. ADD ACTIVATE BUTTONS & DEMO PANEL TO AGENTS SECTION HTML
// ═══════════════════════════════════════════════════════════

// Add "Activate" button to each agent card (before closing </div> of each card)
const agentBtnA = `<button class="agent-activate-btn" onclick="activateAgent('A')"><span>⚡ Activate Agent A</span></button>`;
const agentBtnB = `<button class="agent-activate-btn" onclick="activateAgent('B')"><span>⚡ Activate Agent B</span></button>`;
const agentBtnC = `<button class="agent-activate-btn" onclick="activateAgent('C')"><span>⚡ Activate Agent C</span></button>`;
const agentBtnD = `<button class="agent-activate-btn" onclick="activateAgent('D')"><span>⚡ Activate Agent D</span></button>`;

// Insert buttons before each agent card's closing stat div
// Agent A
html = html.replace(
    `<div class="agent-stat-val">847</div>
            <div class="agent-stat-label">Docs<br>Scanned</div>
          </div>
        </div>`,
    `<div class="agent-stat-val" id="agStatA">847</div>
            <div class="agent-stat-label">Docs<br>Scanned</div>
          </div>
          ${agentBtnA}
        </div>`
);

// Agent B
html = html.replace(
    `<div class="agent-stat-val">2,341</div>
            <div class="agent-stat-label">Orgs<br>Profiled</div>
          </div>
        </div>`,
    `<div class="agent-stat-val" id="agStatB">2,341</div>
            <div class="agent-stat-label">Orgs<br>Profiled</div>
          </div>
          ${agentBtnB}
        </div>`
);

// Agent C
html = html.replace(
    `<div class="agent-stat-val">18</div>
            <div class="agent-stat-label">Grants<br>Secured</div>
          </div>
        </div>`,
    `<div class="agent-stat-val" id="agStatC">18</div>
            <div class="agent-stat-label">Grants<br>Secured</div>
          </div>
          ${agentBtnC}
        </div>`
);

// Agent D
html = html.replace(
    `<div class="agent-stat-val">∞</div>
            <div class="agent-stat-label">Blueprints<br>Growing</div>
          </div>
        </div>`,
    `<div class="agent-stat-val" id="agStatD">∞</div>
            <div class="agent-stat-label">Blueprints<br>Growing</div>
          </div>
          ${agentBtnD}
        </div>`
);

// Add "Run All Agents" button and demo panel after the agents grid
const agentDemoPanel = `
    <!-- AGENT DEMO PANEL -->
    <div class="agent-demo-controls" id="agentDemoControls">
      <button class="agent-run-all" id="agRunAllBtn" onclick="runAllAgents()">🚀 Run Full Agent Orchestration Demo</button>
    </div>
    <div class="agent-demo-panel" id="agentDemoPanel">
      <div class="agent-demo-term">
        <div class="agent-demo-term-head">
          <div class="agent-demo-term-dots"><span style="background:#ff5f57"></span><span style="background:#febc2e"></span><span style="background:#28c840"></span></div>
          <div class="agent-demo-term-title" id="agTermTitle">lifeloop · agent-runtime</div>
          <div class="agent-demo-term-badge" id="agTermBadge" style="color:var(--accent);background:rgba(0,232,122,.1);border:1px solid rgba(0,232,122,.2)">READY</div>
        </div>
        <div class="agent-demo-term-body" id="agTermBody"></div>
      </div>
      <div class="agent-demo-results" id="agResults"></div>
    </div>`;

html = html.replace(
    `</div>
  </section>

  <!-- TERMINAL SECTION -->`,
    `</div>
    ${agentDemoPanel}
  </section>

  <!-- TERMINAL SECTION -->`
);

fs.writeFileSync(file, html);
console.log('Agent demo step 1: CSS + HTML injected. Size:', html.length);
