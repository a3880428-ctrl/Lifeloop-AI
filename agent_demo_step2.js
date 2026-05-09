const fs = require('fs');
const file = '/Users/vishnu.sastryhk/.gemini/antigravity/scratch/lifeloop/index.html';
let html = fs.readFileSync(file, 'utf8');

const agentDemoJS = `
// ═══════════════════════════════════════════════════════════════
// AGENT DEMO SIMULATION ENGINE
// ═══════════════════════════════════════════════════════════════
let agRunning = false;
const agTermBody = document.getElementById('agTermBody');
const agResults = document.getElementById('agResults');

function agLog(text, color) {
  const div = document.createElement('div');
  div.className = 'ag-log ' + (color || 'dim');
  div.style.cssText = 'font-size:11px;line-height:1.8;margin-bottom:1px;opacity:0;animation:logIn .2s ease forwards;color:' +
    ({green:'#00e87a',blue:'#29b8f5',purple:'#9b6dff',amber:'#ffbf2e',red:'#ff3d3d',dim:'#2d4454',white:'#c8dde8'}[color]||'#2d4454');
  div.textContent = text;
  agTermBody.appendChild(div);
  agTermBody.scrollTop = agTermBody.scrollHeight;
}

function agResult(icon, title, items, metricVal, metricLabel, color) {
  const card = document.createElement('div');
  card.className = 'ag-result';
  card.style.setProperty('--ag-color', color);
  card.innerHTML = \`
    <div class="ag-result-head"><span class="ag-result-icon">\${icon}</span><span class="ag-result-title">\${title}</span></div>
    <div class="ag-result-items">\${items.map(r => \`<div class="ag-result-item"><div class="ag-result-dot" style="background:\${color}"></div>\${r}</div>\`).join('')}</div>
    <div class="ag-result-metric"><span class="ag-result-metric-val" style="color:\${color}">\${metricVal}</span><span class="ag-result-metric-label">\${metricLabel}</span></div>\`;
  agResults.appendChild(card);
  setTimeout(() => card.classList.add('show'), 50);
}

function agDelay(ms) { return new Promise(r => setTimeout(r, ms)); }

function showAgentPanel() {
  const panel = document.getElementById('agentDemoPanel');
  panel.classList.add('show');
  panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function highlightCard(agent) {
  document.querySelectorAll('.agent-card').forEach(c => c.classList.remove('active-demo'));
  const cards = document.querySelectorAll('.agent-card');
  const idx = {A:0,B:1,C:2,D:3}[agent];
  if (cards[idx]) cards[idx].classList.add('active-demo');
}

async function runAgentA() {
  highlightCard('A');
  document.getElementById('agTermTitle').textContent = 'lifeloop · agent-a · hunter';
  document.getElementById('agTermBadge').textContent = 'SCANNING';
  document.getElementById('agTermBadge').style.color = 'var(--accent)';

  agLog('[AGENT-A] >> Intelligence & Discovery Engine booting...', 'green');
  agLog('─'.repeat(44), 'dim');
  await agDelay(350);
  agLog('[SCAN] Connecting to 847 government portals...', 'blue');
  await agDelay(500);
  agLog('[SCAN] ✓ Connected. Indexing 12,481 policy documents', 'green');
  await agDelay(350);
  agLog('[SCAN] Running NLP extraction on live circulars...', 'blue');
  await agDelay(400);
  agLog('[SCAN] ✓ 23 new opportunities detected today', 'green');
  await agDelay(300);
  agLog('[ALERT] ⚠ CRITICAL: Expiring opportunity found:', 'amber');
  agLog('        › MoT Textile Subsidy GJ-WEAVE-2025-08', 'white');
  agLog('        › Amount: ₹38,00,000 | Deadline: 18 days', 'white');
  agLog('        › Applications received: 0/1 — UNCLAIMED', 'red');
  await agDelay(400);
  agLog('[SCAN] Pre-NOFA signal detected: NITI Aayog draft leaked', 'amber');
  agLog('       › ₹1.2Cr women employment fund, 7 days pre-NOFA', 'white');
  await agDelay(300);
  agLog('[AGENT-A] ✓ Scan complete. 23 opportunities, 2 critical.', 'green');

  // Update stat counter
  const statEl = document.getElementById('agStatA');
  let count = 847;
  const interval = setInterval(() => { count += Math.floor(Math.random()*3)+1; statEl.textContent = count.toLocaleString(); }, 80);
  setTimeout(() => clearInterval(interval), 2000);

  agResult('🔍', 'Intelligence Scan Complete', [
    '847 portals scanned in 0.4 seconds',
    '12,481 documents indexed via NLP',
    '23 new opportunities detected',
    '2 CRITICAL: ₹38L textile + ₹1.2Cr NITI'
  ], '23', 'Opportunities Found', 'var(--accent)');
}

async function runAgentB() {
  highlightCard('B');
  document.getElementById('agTermTitle').textContent = 'lifeloop · agent-b · mapper';
  document.getElementById('agTermBadge').textContent = 'MATCHING';
  document.getElementById('agTermBadge').style.color = 'var(--amber)';

  agLog('', 'dim');
  agLog('[AGENT-B] >> Compatibility Graph Engine activated', 'amber');
  agLog('─'.repeat(44), 'dim');
  await agDelay(350);
  agLog('[GRAPH] Loading socioeconomic relationship database...', 'blue');
  await agDelay(400);
  agLog('[GRAPH] 2,341 organizations in active profile pool', 'white');
  await agDelay(350);
  agLog('[GRAPH] Computing compatibility vectors (80+ dims)...', 'blue');
  await agDelay(500);
  agLog('[MATCH] Cluster 1: Textile sector — Surat region', 'amber');
  agLog('        › 18 women stitchers — eligibility: ✓ HIGH', 'green');
  agLog('        › Mahila Mandal NGO — machines: ✓ AVAILABLE', 'green');
  agLog('        › Municipal School — uniform demand: ✓ ACTIVE', 'green');
  agLog('        › Textile Recycler #3 — circular fit: ✓ 94%', 'green');
  await agDelay(400);
  agLog('[GRAPH] Sustainability probability: 91.4%', 'purple');
  agLog('[GRAPH] Synergy score: 94% — EXCELLENT', 'purple');
  await agDelay(300);
  agLog('[GRAPH] Adversarial eligibility check: ALL CLEAR', 'green');
  agLog('[AGENT-B] ✓ 4 actors matched. Ecosystem viable.', 'green');

  const statEl = document.getElementById('agStatB');
  let count = 2341;
  const interval = setInterval(() => { count += Math.floor(Math.random()*5)+1; statEl.textContent = count.toLocaleString(); }, 80);
  setTimeout(() => clearInterval(interval), 2000);

  agResult('🕸', 'Compatibility Graph Built', [
    '2,341 orgs profiled across 80+ vectors',
    '4 actors matched in textile cluster',
    'Synergy: 94% | Sustainability: 91.4%',
    'Adversarial eligibility: ALL CLEAR'
  ], '94%', 'Synergy Score', 'var(--amber)');
}

async function runAgentC() {
  highlightCard('C');
  document.getElementById('agTermTitle').textContent = 'lifeloop · agent-c · executor';
  document.getElementById('agTermBadge').textContent = 'EXECUTING';
  document.getElementById('agTermBadge').style.color = 'var(--blue)';

  agLog('', 'dim');
  agLog('[AGENT-C] >> Automation & Deployment workflow started', 'blue');
  agLog('─'.repeat(44), 'dim');
  await agDelay(350);
  agLog('[EXEC] Generating grant application #1 (MoT-WEAVE)...', 'white');
  await agDelay(600);
  agLog('[EXEC] ✓ Application #1 — 14 pages, all fields validated', 'green');
  await agDelay(350);
  agLog('[EXEC] Generating application #2 (NITI-WOMEN-2025)...', 'white');
  await agDelay(500);
  agLog('[EXEC] ✓ Application #2 — submitted to portal', 'green');
  await agDelay(350);
  agLog('[EXEC] Drafting cooperative MOU & legal structure...', 'blue');
  await agDelay(450);
  agLog('[EXEC] ✓ MOU ready. Legal validation: APPROVED', 'green');
  await agDelay(300);
  agLog('[EXEC] Compiling eligibility proof package (14 docs)...', 'blue');
  await agDelay(400);
  agLog('[EXEC] ✓ Package assembled. Digital signatures applied.', 'green');
  await agDelay(300);
  agLog('[NOTIFY] WhatsApp → 18 workers: onboarding details sent', 'green');
  agLog('[NOTIFY] Email → 3 NGOs: MOU + timeline attached', 'green');
  agLog('[NOTIFY] Dashboard → All stakeholders updated', 'green');
  await agDelay(250);
  agLog('[AGENT-C] ✓ 2 applications submitted, 16 days before deadline', 'green');

  const statEl = document.getElementById('agStatC');
  let count = 18;
  const interval = setInterval(() => { count += 1; statEl.textContent = count; }, 400);
  setTimeout(() => clearInterval(interval), 2000);

  agResult('✍️', 'Execution Complete', [
    '2 grant applications auto-generated & submitted',
    'Cooperative MOU drafted, legally validated',
    '14-document proof package compiled',
    '23 stakeholders notified (WhatsApp + Email)'
  ], '4.2h', 'Total Execution Time', 'var(--blue)');
}

async function runAgentD() {
  highlightCard('D');
  document.getElementById('agTermTitle').textContent = 'lifeloop · agent-d · memory';
  document.getElementById('agTermBadge').textContent = 'LEARNING';
  document.getElementById('agTermBadge').style.color = 'var(--purple)';

  agLog('', 'dim');
  agLog('[AGENT-D] >> Economic Memory Engine processing...', 'purple');
  agLog('─'.repeat(44), 'dim');
  await agDelay(350);
  agLog('[MEMORY] Encoding recovery pattern into blueprint...', 'blue');
  await agDelay(500);
  agLog('[MEMORY] Blueprint #64: TEXTILE-WOMEN-COOP-v3', 'purple');
  await agDelay(300);
  agLog('[MEMORY] Components stored:', 'white');
  agLog('         › Stakeholder map: 4 actors, 3 sectors', 'white');
  agLog('         › Funding: 2 grants, ₹38L + ₹1.2Cr', 'white');
  agLog('         › Workflow: 8 sequential steps encoded', 'white');
  agLog('         › Outcome: 18 jobs, 2 schools, 1 coop', 'white');
  await agDelay(400);
  agLog('[MEMORY] Cross-referencing with existing blueprints...', 'blue');
  await agDelay(400);
  agLog('[MEMORY] ✓ Similar to BP #47 (Nagpur) — 87% faster', 'green');
  agLog('[MEMORY] ✓ 14 districts: immediate deployment ready', 'green');
  await agDelay(300);
  agLog('[MEMORY] Updating prediction models with new outcome...', 'blue');
  await agDelay(350);
  agLog('[MEMORY] ✓ GP accuracy improved: 91.4% → 92.1%', 'green');
  agLog('[AGENT-D] ✓ Blueprint #64 stored permanently. Memory grows.', 'green');
  agLog('─'.repeat(44), 'dim');
  agLog('[SYSTEM] ✓ Full orchestration complete. All agents idle.', 'green');

  agResult('🧠', 'Blueprint Stored Permanently', [
    'Pattern: TEXTILE-WOMEN-COOP-v3',
    '14 districts: instant deployment ready',
    'Recovery 87% faster than baseline',
    'Model accuracy: 91.4% → 92.1%'
  ], '∞', 'Memory Permanent', 'var(--purple)');
}

async function activateAgent(agent) {
  if (agRunning) return;
  agRunning = true;
  agTermBody.innerHTML = '';
  agResults.innerHTML = '';
  showAgentPanel();

  const btn = document.querySelector('.agent-card:nth-child(' + ({A:1,B:2,C:3,D:4}[agent]) + ') .agent-activate-btn');
  if (btn) { btn.classList.add('running'); btn.querySelector('span').textContent = 'Running...'; }

  if (agent === 'A') await runAgentA();
  if (agent === 'B') await runAgentB();
  if (agent === 'C') await runAgentC();
  if (agent === 'D') await runAgentD();

  document.getElementById('agTermBadge').textContent = 'COMPLETE';
  document.getElementById('agTermBadge').style.color = 'var(--cyan)';
  document.querySelectorAll('.agent-card').forEach(c => c.classList.remove('active-demo'));
  if (btn) { btn.classList.remove('running'); btn.querySelector('span').textContent = '⚡ Activate Agent ' + agent; }
  agRunning = false;
}

async function runAllAgents() {
  if (agRunning) return;
  agRunning = true;
  agTermBody.innerHTML = '';
  agResults.innerHTML = '';
  showAgentPanel();

  const allBtn = document.getElementById('agRunAllBtn');
  allBtn.classList.add('running');
  allBtn.textContent = '🔄 Running Full Orchestration...';

  // Disable individual buttons
  document.querySelectorAll('.agent-activate-btn').forEach(b => b.style.pointerEvents = 'none');

  await runAgentA();
  await agDelay(600);
  await runAgentB();
  await agDelay(600);
  await runAgentC();
  await agDelay(600);
  await runAgentD();

  document.getElementById('agTermBadge').textContent = 'ALL COMPLETE';
  document.getElementById('agTermBadge').style.color = 'var(--cyan)';
  document.querySelectorAll('.agent-card').forEach(c => c.classList.remove('active-demo'));
  document.querySelectorAll('.agent-activate-btn').forEach(b => b.style.pointerEvents = '');
  allBtn.classList.remove('running');
  allBtn.textContent = '🚀 Run Full Agent Orchestration Demo';
  agRunning = false;
}
`;

html = html.replace('</script>', agentDemoJS + '\n</script>');

fs.writeFileSync(file, html);
console.log('Agent demo step 2: JS injected. Final size:', html.length);
