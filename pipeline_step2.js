const fs = require('fs');
const file = '/Users/vishnu.sastryhk/.gemini/antigravity/scratch/lifeloop/index.html';
let html = fs.readFileSync(file, 'utf8');

const pipelineJS = `
// ═══════════════════════════════════════════════════════════════
// INTERACTIVE PIPELINE ENGINE
// ═══════════════════════════════════════════════════════════════
const pipeDropzone = document.getElementById('pipeDropzone');
const pipeFileInput = document.getElementById('pipeFileInput');
const pipeTermBody = document.getElementById('pipeTermBody');
let pipeRunning = false;

// Drag & Drop handlers
pipeDropzone.addEventListener('dragover', e => { e.preventDefault(); pipeDropzone.classList.add('dragover'); });
pipeDropzone.addEventListener('dragleave', () => pipeDropzone.classList.remove('dragover'));
pipeDropzone.addEventListener('drop', e => {
  e.preventDefault(); pipeDropzone.classList.remove('dragover');
  if (e.dataTransfer.files.length > 0) pipelineStart(e.dataTransfer.files[0]);
});
pipeDropzone.addEventListener('click', e => { if (e.target.tagName !== 'BUTTON') pipeFileInput.click(); });
pipeFileInput.addEventListener('change', e => { if (e.target.files.length > 0) pipelineStart(e.target.files[0]); });

// Simulated file data for auto-run
const sampleFile = { name: 'MoT-WEAVE-GJ-2025-08.pdf', size: 847293, type: 'application/pdf' };

function pipelineStart(file) {
  if (pipeRunning) return;
  pipeRunning = true;
  const f = file || sampleFile;
  const fileName = f.name || 'sample_grant.pdf';
  const fileSize = f.size ? (f.size / 1024).toFixed(1) + ' KB' : '827.4 KB';

  // Show file info
  document.getElementById('pipeFileName').textContent = fileName;
  document.getElementById('pipeFileMeta').textContent = fileSize + ' · ' + (f.type || 'application/pdf');
  document.getElementById('pipeFileInfo').style.display = 'flex';
  pipeDropzone.classList.add('uploaded');

  // Show tracker and main panel
  document.getElementById('pipeTracker').style.display = 'flex';
  document.getElementById('pipeMain').style.display = 'grid';

  // Clear previous
  pipeTermBody.innerHTML = '';
  document.getElementById('pipeResults').innerHTML = '';
  document.querySelectorAll('.pipe-step').forEach(s => { s.classList.remove('active','done'); });
  document.getElementById('pipeTrackerFill').style.width = '0%';
  document.getElementById('pipeTermStatus').textContent = 'RUNNING';
  document.getElementById('pipeTermStatus').className = 'pipe-term-status running';

  // Scroll into view
  document.getElementById('pipeTracker').scrollIntoView({ behavior: 'smooth', block: 'center' });

  // Start pipeline
  setTimeout(() => runPipeline(fileName), 600);
}

function pipeLog(text, color) {
  const div = document.createElement('div');
  div.className = 'pipe-log ' + (color || 'dim');
  div.textContent = text;
  pipeTermBody.appendChild(div);
  pipeTermBody.scrollTop = pipeTermBody.scrollHeight;
}

function pipeResult(stepNum, icon, title, rows, metricVal, metricLabel) {
  const card = document.createElement('div');
  card.className = 'pipe-result-card step' + stepNum;
  card.innerHTML = \`
    <div class="pipe-rc-header">
      <span class="pipe-rc-icon">\${icon}</span>
      <span class="pipe-rc-title">\${title}</span>
      <span class="pipe-rc-badge ok">✓ DONE</span>
    </div>
    <div class="pipe-rc-body">
      \${rows.map((r,i) => \`<div class="pipe-rc-row"><div class="pipe-rc-dot" style="background:\${['var(--accent)','var(--blue)','var(--purple)','var(--amber)','var(--cyan)'][i%5]}"></div>\${r}</div>\`).join('')}
    </div>
    <div class="pipe-rc-metric"><span class="pipe-rc-metric-val">\${metricVal}</span><span class="pipe-rc-metric-label">\${metricLabel}</span></div>
  \`;
  document.getElementById('pipeResults').appendChild(card);
  setTimeout(() => card.classList.add('show'), 50);
}

function setStep(n) {
  document.querySelectorAll('.pipe-step').forEach((s, i) => {
    if (i + 1 < n) { s.classList.remove('active'); s.classList.add('done'); s.querySelector('.pipe-step-dot').textContent = '✓'; }
    else if (i + 1 === n) { s.classList.add('active'); s.classList.remove('done'); }
    else { s.classList.remove('active','done'); }
  });
  const pcts = [0, 5, 25, 50, 75, 100];
  document.getElementById('pipeTrackerFill').style.width = (pcts[n] || 0) + '%';
}

function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

async function runPipeline(fileName) {
  const nameBase = fileName.replace(/\\.[^.]+$/, '').replace(/[-_]/g, ' ');

  // ═══ STEP 1: Parse Document ═══
  setStep(1);
  pipeLog('[SYSTEM] LifeLoop Pipeline v3.2 initialized', 'green');
  pipeLog('─'.repeat(44), 'dim');
  await delay(300);
  pipeLog('[AGENT-A] >> Ingesting document: ' + fileName, 'green');
  await delay(400);
  pipeLog('[PARSE] Reading file structure...', 'blue');
  await delay(350);
  pipeLog('[PARSE] Document type: Government Grant Notification', 'white');
  await delay(280);
  pipeLog('[PARSE] Pages detected: ' + (8 + Math.floor(Math.random()*8)), 'white');
  await delay(300);
  pipeLog('[PARSE] Extracting text layers via OCR + NLP...', 'blue');
  await delay(500);
  pipeLog('[PARSE] ✓ 12 sections identified, 3 tables extracted', 'green');
  await delay(200);
  pipeLog('[PARSE] ✓ Eligibility criteria parsed: 8 vectors', 'green');
  await delay(200);
  pipeLog('[PARSE] ✓ Financial structure mapped: ₹38,00,000', 'green');
  pipeResult(1, '📄', 'Document Parsed', [
    'Document: ' + fileName,
    '12 sections, 3 tables, 8 eligibility vectors',
    'Financial amount: ₹38,00,000 identified',
    'Deadline detected: 18 days remaining'
  ], '0.8s', 'Parse Time');
  await delay(400);

  // ═══ STEP 2: AI Signal Detection ═══
  setStep(2);
  pipeLog('─'.repeat(44), 'dim');
  pipeLog('[AGENT-A] >> Signal Detection Engine activated', 'green');
  await delay(350);
  pipeLog('[SIGNAL] Cross-referencing 847 government portals...', 'blue');
  await delay(500);
  pipeLog('[SIGNAL] Matching against economic distress database...', 'blue');
  await delay(400);
  pipeLog('[ALERT] ⚠ CRITICAL: Expiring opportunity detected', 'amber');
  await delay(300);
  pipeLog('         › Scheme: Ministry of Textiles GJ-WEAVE-2025-08', 'white');
  pipeLog('         › Amount: ₹38,00,000 | Deadline: 18 days', 'white');
  pipeLog('         › Eligible sector: Women SHG cooperatives', 'white');
  await delay(350);
  pipeLog('[SIGNAL] 14 tailoring closures detected in region', 'amber');
  await delay(250);
  pipeLog('[SIGNAL] Women unemployment spike: +22% in 60 days', 'red');
  await delay(250);
  pipeLog('[SIGNAL] Current applications filed: 0/1', 'red');
  await delay(300);
  pipeLog('[SIGNAL] ✓ Urgency Score computed: 9.1/10 — CRITICAL', 'green');
  pipeResult(2, '🔍', 'Signals Extracted', [
    'Urgency level: CRITICAL (9.1/10)',
    '14 tailoring closures detected nearby',
    'Women unemployment +22% in 60 days',
    '₹38L subsidy: 0 applications received'
  ], '9.1', 'Urgency Score');
  await delay(400);

  // ═══ STEP 3: Compatibility Graph ═══
  setStep(3);
  pipeLog('─'.repeat(44), 'dim');
  pipeLog('[AGENT-B] >> Compatibility Graph activated', 'purple');
  await delay(350);
  pipeLog('[GRAPH] Scanning 2,341 registered organizations...', 'blue');
  await delay(500);
  pipeLog('[GRAPH] Building socioeconomic relationship vectors...', 'blue');
  await delay(400);
  pipeLog('[MATCH] 18 women stitchers — eligibility: ✓ HIGH', 'green');
  await delay(250);
  pipeLog('[MATCH] Mahila Mandal NGO — machines available: ✓', 'green');
  await delay(250);
  pipeLog('[MATCH] Ahmedabad Municipal School — uniforms: ✓', 'green');
  await delay(250);
  pipeLog('[MATCH] Textile Recycler Unit #3 — synergy: ✓ 94%', 'green');
  await delay(300);
  pipeLog('[GRAPH] Ecosystem sustainability probability: 91.4%', 'purple');
  await delay(250);
  pipeLog('[GRAPH] ✓ 4 actors matched, synergy validated', 'green');
  pipeResult(3, '🕸', 'Compatibility Graph Live', [
    '18 unemployed stitchers matched',
    '3 NGOs with sewing machines identified',
    '2 schools need uniforms — procurement match',
    'Ecosystem sustainability: 91.4%'
  ], '94%', 'Synergy Score');
  await delay(400);

  // ═══ STEP 4: Execute & Apply ═══
  setStep(4);
  pipeLog('─'.repeat(44), 'dim');
  pipeLog('[AGENT-C] >> Execution workflow initiated', 'amber');
  await delay(350);
  pipeLog('[EXEC] Generating grant application #1...', 'white');
  await delay(600);
  pipeLog('[EXEC] ✓ Application #1 complete — MoT-WEAVE-GJ', 'green');
  await delay(300);
  pipeLog('[EXEC] Generating grant application #2...', 'white');
  await delay(500);
  pipeLog('[EXEC] ✓ Application #2 complete — NITI-WOMEN-2025', 'green');
  await delay(300);
  pipeLog('[EXEC] Generating grant application #3...', 'white');
  await delay(450);
  pipeLog('[EXEC] ✓ Application #3 complete — MSME-COOP-SURAT', 'green');
  await delay(250);
  pipeLog('[EXEC] Drafting cooperative formation MOU...', 'blue');
  await delay(400);
  pipeLog('[EXEC] ✓ MOU drafted, legal structure validated', 'green');
  await delay(250);
  pipeLog('[EXEC] Compiling eligibility proof package...', 'blue');
  await delay(400);
  pipeLog('[EXEC] ✓ Package ready — 14 documents assembled', 'green');
  await delay(200);
  pipeLog('[NOTIFY] WhatsApp notifications sent: 23/23 ✓', 'green');
  await delay(200);
  pipeLog('[EXEC] ✓ All applications submitted — 16 days remaining', 'green');
  pipeResult(4, '✍️', 'Applications Submitted', [
    '3 grant applications generated & submitted',
    'Cooperative MOU drafted & validated',
    'Eligibility package: 14 documents compiled',
    'WhatsApp notifications sent: 23/23'
  ], '4.2h', 'Time to Submit');
  await delay(400);

  // ═══ STEP 5: Memory Blueprint ═══
  setStep(5);
  pipeLog('─'.repeat(44), 'dim');
  pipeLog('[AGENT-D] >> Economic Memory Engine activated', 'purple');
  await delay(350);
  pipeLog('[MEMORY] Encoding recovery blueprint #64...', 'blue');
  await delay(500);
  pipeLog('[MEMORY] Pattern: TEXTILE-WOMEN-COOP-v3', 'purple');
  await delay(300);
  pipeLog('[MEMORY] Stakeholder map: 4 actors, 3 sectors', 'white');
  pipeLog('[MEMORY] Funding sources: 3 grants, ₹38L total', 'white');
  pipeLog('[MEMORY] Outcome: 18 jobs, 2 schools supplied', 'white');
  await delay(350);
  pipeLog('[MEMORY] Cross-referencing similar districts...', 'blue');
  await delay(400);
  pipeLog('[MEMORY] ✓ 14 districts: immediate deployment ready', 'green');
  await delay(250);
  pipeLog('[MEMORY] ✓ Recovery time reduced by 87% vs baseline', 'green');
  await delay(300);
  pipeLog('[MEMORY] ✓ Blueprint #64 stored permanently', 'green');
  pipeLog('─'.repeat(44), 'dim');
  pipeLog('[SYSTEM] ✓ Pipeline complete. Recovery cycle active.', 'green');
  pipeLog('[SYSTEM] Monitoring resumed. Next scan: 00:03:42', 'blue');
  pipeResult(5, '🧠', 'Blueprint #64 Stored', [
    'Pattern: TEXTILE-WOMEN-COOP-v3 encoded',
    '14 districts: immediate deployment ready',
    'Recovery time reduced by 87% vs baseline',
    '18 women employed, ₹38L secured'
  ], '∞', 'Memory Permanent');

  // Done
  await delay(300);
  document.querySelectorAll('.pipe-step').forEach(s => { s.classList.remove('active'); s.classList.add('done'); s.querySelector('.pipe-step-dot').textContent = '✓'; });
  document.getElementById('pipeTrackerFill').style.width = '100%';
  document.getElementById('pipeTermStatus').textContent = 'COMPLETE';
  document.getElementById('pipeTermStatus').className = 'pipe-term-status complete';
  document.getElementById('pipeResetBtn').style.display = 'inline-flex';
  pipeRunning = false;
}

function pipelineReset() {
  pipeRunning = false;
  pipeTermBody.innerHTML = '';
  document.getElementById('pipeResults').innerHTML = '';
  document.getElementById('pipeTracker').style.display = 'none';
  document.getElementById('pipeMain').style.display = 'none';
  document.getElementById('pipeResetBtn').style.display = 'none';
  document.getElementById('pipeFileInfo').style.display = 'none';
  pipeDropzone.classList.remove('uploaded');
  document.querySelectorAll('.pipe-step').forEach(s => { s.classList.remove('active','done'); });
  document.getElementById('pipeTrackerFill').style.width = '0%';
  pipeDropzone.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
`;

// Inject before closing </script>
html = html.replace('</script>', pipelineJS + '\n</script>');

// Also remove the old setDemoStep call that no longer exists in HTML
// The old demo step JS references demoData and ddpContent which no longer exist
// We need to guard against those errors by wrapping old code or removing the initial call
html = html.replace("setDemoStep(1);", "// setDemoStep removed — replaced by pipeline");

fs.writeFileSync(file, html);
console.log('Step 2: Pipeline JS injected. Final size:', html.length);
