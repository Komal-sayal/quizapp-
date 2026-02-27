// ─────────────────────────────────────────────
//  MARKS – Study Dashboard · app.js
//  AI: Groq (llama-3.3-70b-versatile) — Free tier
// ─────────────────────────────────────────────

const GROQ_API_KEY = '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'; // 👉 Get free key at console.groq.com
const GROQ_URL     = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL   = 'llama-3.3-70b-versatile';

// ── Groq fetch helper ─────────────────────────
async function groqChat(messages, { temperature = 0.7, maxTokens = 4096 } = {}) {
  const resp = await fetch(GROQ_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages,
      max_tokens: maxTokens,
      temperature,
    }),
  });
  if (!resp.ok) {
    const e = await resp.json().catch(() => ({}));
    throw new Error(e?.error?.message || `HTTP ${resp.status}`);
  }
  const data = await resp.json();
  return data.choices?.[0]?.message?.content || '';
}

const quotes = [
  { text: "Discipline is choosing between what you want now and what you want most.", author: "Unknown" },
  { text: "Success is the sum of small efforts repeated day in and day out.", author: "Robert Collier" },
  { text: "Push yourself, because no one else is going to do it for you.", author: "Unknown" },
  { text: "Great things never come from comfort zones.", author: "Unknown" },
  { text: "Don't stop when you're tired. Stop when you're done.", author: "Unknown" },
  { text: "Hard work beats talent when talent doesn't work hard.", author: "Tim Notke" },
];

const chapters = {
  11: {
    Physics:   ['Units & Measurement','Motion in a Straight Line','Laws of Motion','Work Energy Power','Gravitation','Thermodynamics','Waves'],
    Chemistry: ['Basic Concepts','Structure of Atom','Periodic Table','Chemical Bonding','States of Matter','Thermodynamics','Equilibrium'],
    Maths:     ['Sets','Relations & Functions','Trigonometry','Complex Numbers','Linear Inequalities','Permutation & Combination','Sequences & Series','Straight Lines','Conic Sections'],
    Biology:   ['Diversity in Living World','Cell Structure','Plant Tissues','Morphology of Plants','Anatomy of Plants','Biomolecules','Plant Physiology'],
  },
  12: {
    Physics:   ['Electrostatics','Current Electricity','Magnetic Effects','Electromagnetic Induction','AC Circuits','Ray Optics','Wave Optics','Dual Nature','Atoms & Nuclei','Semiconductors'],
    Chemistry: ['Solid State','Solutions','Electrochemistry','Chemical Kinetics','Surface Chemistry','Metallurgy','Coordination Compounds','Haloalkanes','Alcohols & Phenols','Aldehydes & Ketones','Amines','Biomolecules','Polymers'],
    Maths:     ['Relations & Functions','Inverse Trigonometry','Matrices','Determinants','Continuity & Differentiability','Application of Derivatives','Integrals','Differential Equations','Vectors','3D Geometry','Linear Programming','Probability'],
    Biology:   ['Reproduction','Genetics & Evolution','Human Health','Biotechnology','Ecology'],
  },
};

const resources = {
  11: {
    Physics: { book:'https://ncert.nic.in/textbook.php?keph1=1-7', chapters:{
      'Units & Measurement':       {textbookUrl:'https://ncert.nic.in/textbook/pdf/keph102.pdf',video:'https://www.youtube.com/watch?v=BB43j3fu1E4'},
      'Motion in a Straight Line': {textbookUrl:'https://ncert.nic.in/textbook/pdf/keph103.pdf',video:'https://www.youtube.com/watch?v=pncuQ7bVNz4'},
      'Laws of Motion':            {textbookUrl:'https://ncert.nic.in/textbook/pdf/keph104.pdf',video:'https://www.youtube.com/watch?v=4XaP38HY51w'},
      'Work Energy Power':         {textbookUrl:'https://ncert.nic.in/textbook/pdf/keph105.pdf',video:''},
      'Gravitation':               {textbookUrl:'https://ncert.nic.in/textbook/pdf/keph106.pdf',video:''},
      'Thermodynamics':            {textbookUrl:'https://ncert.nic.in/textbook/pdf/keph111.pdf',video:''},
      'Waves':                     {textbookUrl:'https://ncert.nic.in/textbook/pdf/keph114.pdf',video:''},
    }},
    Chemistry: { book:'https://ncert.nic.in/textbook.php?kech1=0-14', chapters:{
      'Basic Concepts':    {textbookUrl:'https://ncert.nic.in/textbook/pdf/kech101.pdf',video:''},
      'Structure of Atom': {textbookUrl:'https://ncert.nic.in/textbook/pdf/kech102.pdf',video:''},
      'Periodic Table':    {textbookUrl:'https://ncert.nic.in/textbook/pdf/kech103.pdf',video:''},
      'Chemical Bonding':  {textbookUrl:'https://ncert.nic.in/textbook/pdf/kech104.pdf',video:''},
      'States of Matter':  {textbookUrl:'https://ncert.nic.in/textbook/pdf/kech105.pdf',video:''},
      'Thermodynamics':    {textbookUrl:'https://ncert.nic.in/textbook/pdf/kech106.pdf',video:''},
      'Equilibrium':       {textbookUrl:'https://ncert.nic.in/textbook/pdf/kech107.pdf',video:''},
    }},
    Maths:   {book:'#',chapters:{}},
    Biology: {book:'#',chapters:{}},
  },
  12: {
    Physics: { book:'https://ncert.nic.in/textbook.php?leph1=0-6', chapters:{
      'Electrostatics':            {textbookUrl:'https://ncert.nic.in/textbook/pdf/leph101.pdf',video:''},
      'Current Electricity':       {textbookUrl:'https://ncert.nic.in/textbook/pdf/leph102.pdf',video:''},
      'Magnetic Effects':          {textbookUrl:'https://ncert.nic.in/textbook/pdf/leph103.pdf',video:''},
      'Electromagnetic Induction': {textbookUrl:'https://ncert.nic.in/textbook/pdf/leph104.pdf',video:''},
      'AC Circuits':               {textbookUrl:'https://ncert.nic.in/textbook/pdf/leph105.pdf',video:''},
      'Ray Optics':                {textbookUrl:'https://ncert.nic.in/textbook/pdf/leph106.pdf',video:''},
      'Wave Optics':               {textbookUrl:'https://ncert.nic.in/textbook/pdf/leph107.pdf',video:''},
      'Dual Nature':               {textbookUrl:'https://ncert.nic.in/textbook/pdf/leph201.pdf',video:''},
      'Atoms & Nuclei':            {textbookUrl:'https://ncert.nic.in/textbook/pdf/leph202.pdf',video:''},
      'Semiconductors':            {textbookUrl:'https://ncert.nic.in/textbook/pdf/leph204.pdf',video:''},
    }},
    Chemistry: { book:'https://ncert.nic.in/textbook.php?lech1=0-16', chapters:{
      'Solid State':            {textbookUrl:'https://ncert.nic.in/textbook/pdf/lech101.pdf',video:''},
      'Solutions':              {textbookUrl:'https://ncert.nic.in/textbook/pdf/lech102.pdf',video:''},
      'Electrochemistry':       {textbookUrl:'https://ncert.nic.in/textbook/pdf/lech103.pdf',video:''},
      'Chemical Kinetics':      {textbookUrl:'https://ncert.nic.in/textbook/pdf/lech104.pdf',video:''},
      'Surface Chemistry':      {textbookUrl:'https://ncert.nic.in/textbook/pdf/lech105.pdf',video:''},
      'Metallurgy':             {textbookUrl:'https://ncert.nic.in/textbook/pdf/lech106.pdf',video:''},
      'Coordination Compounds': {textbookUrl:'https://ncert.nic.in/textbook/pdf/lech107.pdf',video:''},
      'Haloalkanes':            {textbookUrl:'https://ncert.nic.in/textbook/pdf/lech108.pdf',video:''},
      'Alcohols & Phenols':     {textbookUrl:'https://ncert.nic.in/textbook/pdf/lech109.pdf',video:''},
      'Aldehydes & Ketones':    {textbookUrl:'https://ncert.nic.in/textbook/pdf/lech110.pdf',video:''},
      'Amines':                 {textbookUrl:'https://ncert.nic.in/textbook/pdf/lech111.pdf',video:''},
      'Biomolecules':           {textbookUrl:'https://ncert.nic.in/textbook/pdf/lech112.pdf',video:''},
      'Polymers':               {textbookUrl:'https://ncert.nic.in/textbook/pdf/lech113.pdf',video:''},
    }},
    Maths:   {book:'#',chapters:{}},
    Biology: {book:'#',chapters:{}},
  },
};

// ── State ─────────────────────────────────────
let profile       = {};
let quizQuestions = [];
let quizTimer     = null;
let quizStartTime = 0;
let utterance     = null;
let isPlaying     = false;
let profileStep   = 1;
let chatMessages  = [];
const profileSteps = ['nameStep','classStep','yearStep','profileSummary'];

// ── Helpers ───────────────────────────────────
function ld(k)    { try { return JSON.parse(localStorage.getItem(k)||'{}'); } catch { return {}; } }
function sv(k,v)  { localStorage.setItem(k, JSON.stringify(v)); }
function getEffectiveClass(cls) { return cls==='11'?'11':'12'; }
function esc(s)   { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function fmt(t)   { return t.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\*(.*?)\*/g,'<em>$1</em>').replace(/\n/g,'<br>'); }

// ── DOM refs ──────────────────────────────────
const subjectSelect   = document.getElementById('subjectSelect');
const chapterSelect   = document.getElementById('chapterSelect');
const numQuestionsEl  = document.getElementById('numQuestions');
const quizTimeInput   = document.getElementById('quizTime');
const generateQuizBtn = document.getElementById('generateQuizBtn');
const quizContainer   = document.getElementById('quizContainer');
const timerDisplay    = document.getElementById('timer');

// ── Theme ─────────────────────────────────────
function toggleTheme() {
  const d = document.documentElement;
  d.dataset.theme = d.dataset.theme==='dark'?'':'dark';
  localStorage.setItem('theme', d.dataset.theme);
}
if (localStorage.getItem('theme')==='dark') document.documentElement.dataset.theme='dark';

// ── Quote ─────────────────────────────────────
function setRandomQuote() {
  const q  = quotes[Math.floor(Math.random()*quotes.length)];
  const el = document.getElementById('quoteText');
  if (el) el.innerHTML = `"${q.text}" <strong>— ${q.author}</strong>`;
}

// ── Stats ─────────────────────────────────────
function loadStats() {
  const s = ld('stats');
  const e1 = document.getElementById('streak');
  const e2 = document.getElementById('dpp');
  const e3 = document.getElementById('greet');
  if (e1) e1.innerText = s.streak||0;
  if (e2) e2.innerText = s.dpp||0;
  if (e3) e3.innerText = `Hey, ${profile.name||'Aspirant'}!`;
}
function incStreak() {
  const s = ld('stats'); s.streak=(s.streak||0)+1; sv('stats',s); loadStats(); pop('streak');
}
function solveDPP() {
  const s = ld('stats'); s.dpp=(s.dpp||0)+1; sv('stats',s); loadStats(); pop('dpp');
}
function pop(id) {
  const el = document.getElementById(id); if (!el) return;
  el.style.transition='transform .15s'; el.style.transform='scale(1.5)';
  setTimeout(()=>{ el.style.transform='scale(1)'; }, 180);
}
function goQuiz() { switchTab('practice'); }

// ── Subjects ──────────────────────────────────
function buildSubjects() {
  const cls  = getEffectiveClass(profile.cls);
  const subs = chapters[cls]||chapters['11'];
  let html   = '';
  for (const [sub,chaps] of Object.entries(subs)) {
    html += `<div class="card"><h3>${sub} <span class="toggle-btn" onclick="toggleChapters(this)">▼</span></h3><div class="chapter-list">`;
    chaps.forEach(c => {
      const res  = resources[cls]?.[sub]?.chapters?.[c]||{};
      const book = resources[cls]?.[sub]?.book||'#';
      html += `<div class="chapter-tile"><span class="chapter-name">${c}</span>
        <a href="${res.textbookUrl||book}" target="_blank">NCERT PDF</a>`;
      if (res.video) html += `<a href="${res.video}" target="_blank">PW Video</a>`;
      html += `</div>`;
    });
    html += `</div></div>`;
  }
  document.getElementById('subjects').innerHTML = html;
}
function toggleChapters(btn) {
  const list = btn.parentElement.nextElementSibling;
  list.classList.toggle('show');
  btn.textContent = list.classList.contains('show')?'▲':'▼';
}

// ── Tab switching ─────────────────────────────
function switchTab(name) {
  document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('active',t.dataset.tab===name));
  ['home','practice','audiobook','chat','profile'].forEach(t=>{
    document.getElementById(t+'Content').style.display=t===name?'block':'none';
  });
  if (name==='profile')   loadProfileForm();
  if (name==='practice')  populateChapters();
  if (name==='chat')      renderChatHistory();
  if (name==='audiobook') checkTTSSupport();
}

// ── Profile ───────────────────────────────────
function showProfileStep(n) {
  profileSteps.forEach(id=>document.getElementById(id).style.display='none');
  document.getElementById(profileSteps[n-1]).style.display='block';
  document.getElementById('prog').style.width=`${(n/profileSteps.length)*100}%`;
  document.getElementById('prevBtn').style.display=n===1?'none':'inline-flex';
  document.getElementById('nextBtn').style.display=n===profileSteps.length?'none':'inline-flex';
  const hdr = document.querySelector('#profileContent header');
  if (hdr) hdr.textContent = n<profileSteps.length?`Let's complete your profile (${n}/${profileSteps.length-1})`:'Profile Complete ✓';
  if (n===profileSteps.length) {
    document.getElementById('summaryName').textContent  = profile.name||'—';
    document.getElementById('summaryClass').textContent = profile.cls||'—';
    document.getElementById('summaryYear').textContent  = profile.year||'—';
  }
}
function nextStep() {
  if (profileStep===1 && !document.getElementById('name').value.trim()) { alert('Enter your name'); return; }
  if (profileStep===2 && !document.querySelector('.profile-tile.selected')) { alert('Choose your class'); return; }
  if (profileStep===profileSteps.length) return;
  if (profileStep===1) profile.name = document.getElementById('name').value.trim();
  if (profileStep===2) profile.cls  = document.querySelector('.profile-tile.selected').dataset.cls;
  if (profileStep===3) profile.year = document.getElementById('yearSel').value;
  sv('profile', profile);
  profileStep++;
  showProfileStep(profileStep);
  if (profileStep===profileSteps.length) { document.getElementById('greet').innerText=`Hey, ${profile.name}!`; buildSubjects(); }
}
function prevStep() { if (profileStep>1){profileStep--;showProfileStep(profileStep);} }
function loadProfileForm() {
  const p = ld('profile');
  if (p.name) {
    profile = p;
    if (p.name&&p.cls&&p.year) profileStep = profileSteps.length;
    document.getElementById('name').value = p.name||'';
    const tile = document.querySelector(`.profile-tile[data-cls="${p.cls}"]`);
    if (tile) tile.classList.add('selected');
    document.getElementById('yearSel').value = p.year||'2026';
  }
  showProfileStep(profileStep);
  displayQuizHistory();
}
document.addEventListener('click', e=>{
  if (e.target.classList.contains('profile-tile')) {
    document.querySelectorAll('.profile-tile').forEach(t=>t.classList.remove('selected'));
    e.target.classList.add('selected');
  }
});

// ══════════════════════════════════════════════
//  QUIZ
// ══════════════════════════════════════════════
function populateChapters() {
  const cls   = getEffectiveClass(profile.cls);
  const chaps = chapters[cls]?.[subjectSelect.value]||[];
  chapterSelect.innerHTML = '<option value="">— Select Chapter —</option>';
  chaps.forEach(c=>{
    const o = document.createElement('option');
    o.value=c; o.textContent=c;
    chapterSelect.appendChild(o);
  });
}

function startQuizTimer(minutes) {
  if (quizTimer) clearInterval(quizTimer);
  let left = minutes*60;
  quizStartTime = Date.now();
  timerDisplay.style.display='flex';
  timerDisplay.innerHTML=`<div class="timer-circle"><div class="timer-fill"></div></div><span></span>`;
  const fill = timerDisplay.querySelector('.timer-fill');
  const span = timerDisplay.querySelector('span');
  function tick() {
    const m = String(Math.floor(left/60)).padStart(2,'0');
    const s = String(left%60).padStart(2,'0');
    span.textContent=`Time Left: ${m}:${s}`;
    fill.style.transform=`scaleY(${left/(minutes*60)})`;
    if (left<=0) { clearInterval(quizTimer); span.textContent="⏰ Time's up!"; if(window._currentQuiz)submitQuiz(window._currentQuiz); return; }
    left--;
  }
  tick();
  quizTimer = setInterval(tick, 1000);
}
function stopTimer() { clearInterval(quizTimer); quizTimer=null; timerDisplay.style.display='none'; }

function updateQuizProgress() {
  const answered = quizContainer.querySelectorAll('input[type="radio"]:checked').length;
  const total    = quizQuestions.length;
  if (!total) return;
  document.getElementById('quizProgress').style.width=`${(answered/total)*100}%`;
  document.querySelector('.quiz-progress').classList.remove('hidden');
}

async function generateQuiz() {
  const subject  = subjectSelect.value;
  const chapter  = chapterSelect.value;
  const num      = parseInt(numQuestionsEl.value);
  const quizTime = parseInt(quizTimeInput.value);
  if (!subject)            { quizContainer.innerHTML=`<p style="color:var(--incorrect);padding:12px">⚠ Select a subject.</p>`; return; }
  if (!chapter)            { quizContainer.innerHTML=`<p style="color:var(--incorrect);padding:12px">⚠ Select a chapter.</p>`; return; }
  if (!num||num<1||num>20) { quizContainer.innerHTML=`<p style="color:var(--incorrect);padding:12px">⚠ Questions must be 1–20.</p>`; return; }
  if (!quizTime||quizTime<1){ quizContainer.innerHTML=`<p style="color:var(--incorrect);padding:12px">⚠ Enter valid quiz time.</p>`; return; }

  quizContainer.innerHTML=`<div style="text-align:center;padding:40px 20px"><div class="spinner"></div><p style="color:var(--muted);margin-top:16px;font-size:.9rem">Generating ${num} questions on ${chapter}…</p></div>`;
  stopTimer();
  document.querySelector('.quiz-progress').classList.add('hidden');

  const cls    = getEffectiveClass(profile.cls);
  const prompt = `You are an expert teacher for Indian class ${cls} ${subject}.
Generate exactly ${num} multiple-choice questions on: "${chapter}".
Rules:
- Each question has exactly 4 options
- correct_answer_index is 0, 1, 2, or 3
- Explanation is 1-2 sentences
- Relevant to NCERT / JEE / NEET level
Return ONLY a raw JSON array, no markdown, no code fences, no extra text:
[{"question":"...","options":["A","B","C","D"],"correct_answer_index":0,"explanation":"..."}]`;

  try {
    const raw = await groqChat(
      [{ role: 'user', content: prompt }],
      { temperature: 0.7, maxTokens: 4096 }
    );
    const clean = raw.replace(/```json|```/gi,'').trim();
    const questions = JSON.parse(clean);
    if (!Array.isArray(questions)||!questions.length) throw new Error('Empty response from AI');
    quizQuestions = questions.slice(0, num);
    startQuizTimer(quizTime);
    displayQuiz(quizQuestions);
  } catch(err) {
    console.error('Quiz error:', err);
    quizContainer.innerHTML=`<div class="card" style="border-color:var(--incorrect);text-align:center;padding:24px">
      <p style="font-size:1.3rem;margin-bottom:8px">⚠️</p>
      <p style="font-weight:600;color:var(--text);display:block;margin-bottom:6px">Failed to generate quiz</p>
      <p style="color:var(--muted);font-size:.85rem;display:block;margin-bottom:16px">${esc(err.message)}</p>
      <button class="btn primary" onclick="generateQuiz()">Try Again</button>
    </div>`;
  }
}

function displayQuiz(questions) {
  const quiz = {questions};
  window._currentQuiz = quiz;
  let html = `<div style="font-family:var(--font-display);font-size:1.4rem;letter-spacing:.05em;margin-bottom:16px;color:var(--text)">${subjectSelect.value} · ${chapterSelect.value}</div>`;
  questions.forEach((q,i)=>{
    html+=`<div class="card" id="q${i}">
      <p style="font-weight:600;color:var(--text);display:block;margin-bottom:12px;line-height:1.5">${i+1}. ${esc(q.question)}</p>`;
    q.options.forEach((opt,j)=>{
      html+=`<label><input type="radio" name="q${i}" value="${j}" onchange="updateQuizProgress()"> ${esc(opt)}</label>`;
    });
    html+=`<div class="explanation hidden" id="exp${i}"><strong>Explanation:</strong> ${esc(q.explanation)}</div></div>`;
  });
  html+=`<div class="btn-row">
    <button class="btn primary" id="submitQuiz">Submit Quiz</button>
    <button class="btn secondary hidden" id="retryQuiz">↺ Retry</button>
  </div>`;
  quizContainer.innerHTML = html;
  updateQuizProgress();
  document.getElementById('submitQuiz').addEventListener('click',()=>submitQuiz(quiz));
  document.getElementById('retryQuiz').addEventListener('click',generateQuiz);
}

function submitQuiz(quiz) {
  if (quizTimer) clearInterval(quizTimer);
  stopTimer();
  let score = 0;
  quiz.questions.forEach((q,index)=>{
    const selected      = document.querySelector(`input[name="q${index}"]:checked`);
    const questionCard  = document.getElementById(`q${index}`);
    const explanationDiv= document.getElementById(`exp${index}`);
    if (selected) {
      const isCorrect = parseInt(selected.value)===q.correct_answer_index;
      if (isCorrect) { score++; questionCard.classList.add('correct'); }
      else {
        questionCard.classList.add('incorrect');
        const labels = questionCard.querySelectorAll('label');
        if (labels[q.correct_answer_index]) { labels[q.correct_answer_index].style.color='var(--correct)'; labels[q.correct_answer_index].style.fontWeight='600'; }
      }
    } else { questionCard.classList.add('incorrect'); }
    questionCard.querySelectorAll('input[type="radio"]').forEach(r=>r.disabled=true);
    explanationDiv.classList.remove('hidden');
  });
  const total=quiz.questions.length;
  const pct=((score/total)*100).toFixed(1);
  const timeTaken=Math.floor((Date.now()-quizStartTime)/1000);
  const min=Math.floor(timeTaken/60), sec=timeTaken%60;
  const grade=pct>=80?'🏆 Excellent!':pct>=60?'👍 Good job!':'📚 Keep practising!';
  const stats=ld('stats')||{};
  stats.quizScores=stats.quizScores||[];
  stats.quizScores.push({subject:subjectSelect.value,chapter:chapterSelect.value,score,total,time:timeTaken,date:new Date().toISOString(),questions:quiz.questions.map((q,i)=>{const sel=document.querySelector(`input[name="q${i}"]:checked`);return{...q,userAnswer:sel?parseInt(sel.value):undefined};})});
  sv('stats',stats);
  quizContainer.innerHTML+=`<div class="card score-card">
    <div class="score-main">${score}<span>/${total}</span></div>
    <div class="score-pct">${pct}%</div>
    <div class="score-grade">${grade}</div>
    <div class="score-meta"><i class="fas fa-clock"></i> ${min}m ${sec}s</div>
  </div>`;
  document.getElementById('submitQuiz').classList.add('hidden');
  document.getElementById('retryQuiz').classList.remove('hidden');
  quizContainer.lastElementChild.scrollIntoView({behavior:'smooth',block:'center'});
  displayQuizHistory();
}

function displayQuizHistory() {
  const container = document.getElementById('quizHistory');
  if (!container) return;
  const scores = (ld('stats')||{}).quizScores||[];
  let html = `<p class="section-label" style="margin-top:20px"><i class="fas fa-history"></i> &nbsp;Quiz History</p>`;
  if (!scores.length) { html+=`<p style="color:var(--muted);font-size:.88rem;padding:4px 2px">No quizzes yet — go to Practice!</p>`; }
  else {
    scores.slice(-5).reverse().forEach((q,i)=>{
      const pct=((q.score/q.total)*100).toFixed(1);
      const min=Math.floor(q.time/60), sec=q.time%60;
      const date=new Date(q.date).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'});
      const idx=scores.length-1-i;
      html+=`<div class="card" style="cursor:pointer" onclick="showQuizDetails(${idx})">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div>
            <p style="display:block;font-weight:700;color:var(--text);font-size:.92rem">${q.subject} · ${q.chapter}</p>
            <p style="display:block;font-size:.78rem;color:var(--muted);margin-top:3px">${date} · ${min}m ${sec}s</p>
          </div>
          <div style="text-align:right;flex-shrink:0">
            <p style="font-family:var(--font-mono);font-size:1.15rem;color:var(--accent);display:block">${q.score}/${q.total}</p>
            <p style="display:block;font-size:.75rem;color:var(--muted)">${pct}%</p>
          </div>
        </div>
      </div>`;
    });
  }
  container.innerHTML = html;
}

function showQuizDetails(index) {
  const quiz = ((ld('stats')||{}).quizScores||[])[index];
  const container = document.getElementById('quizHistory');
  if (!quiz) return;
  let html=`<button class="btn secondary" style="margin-bottom:14px" onclick="displayQuizHistory()"><i class="fas fa-arrow-left"></i> Back</button>
  <p style="font-family:var(--font-display);font-size:1.25rem;color:var(--text);margin-bottom:12px">${quiz.subject} · ${quiz.chapter}</p>`;
  quiz.questions.forEach((q,i)=>{
    const correct=q.options?.[q.correct_answer_index]??'—';
    const userAns=q.userAnswer!==undefined?q.options?.[q.userAnswer]??'Invalid':'Not answered';
    const isCorrect=q.userAnswer===q.correct_answer_index;
    html+=`<div class="card ${isCorrect?'correct':'incorrect'}">
      <p style="display:block;font-weight:600;color:var(--text);margin-bottom:8px">Q${i+1}: ${esc(q.question)}</p>
      <p style="display:block;font-size:.84rem;color:${isCorrect?'var(--correct)':'var(--incorrect)'};margin-bottom:3px">Your: ${esc(userAns)}</p>
      <p style="display:block;font-size:.84rem;color:var(--correct);margin-bottom:8px">Correct: ${esc(correct)}</p>
      <p style="display:block;font-size:.82rem;color:var(--muted);border-left:3px solid var(--accent);padding-left:10px;line-height:1.5">${esc(q.explanation)}</p>
    </div>`;
  });
  container.innerHTML = html;
}

// ══════════════════════════════════════════════
//  CHATBOT
// ══════════════════════════════════════════════
function renderChatHistory() {
  const container = document.getElementById('chatContainer');
  if (!container) return;
  const saved = (ld('stats')||{}).chatHistory||[];
  chatMessages = [];
  container.innerHTML = '';
  saved.forEach(({query,answer})=>{
    addMsg(container,'user',esc(query));
    addMsg(container,'bot',fmt(answer));
    chatMessages.push({role:'user', content: query});
    chatMessages.push({role:'assistant', content: answer});
  });
  container.scrollTop = container.scrollHeight;
}

function addMsg(container, role, html) {
  const div = document.createElement('div');
  div.className = `chat-message ${role}`;
  div.innerHTML = html;
  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
  return div;
}

async function handleChatInput() {
  const input     = document.getElementById('chatInput');
  const status    = document.getElementById('chatStatus');
  const container = document.getElementById('chatContainer');
  const query     = input.value.trim();
  if (!query) return;
  input.value = '';
  status.textContent = '';

  addMsg(container, 'user', esc(query));

  // Typing indicator
  const typingDiv = addMsg(container, 'bot',
    '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>');
  typingDiv.id = 'typingIndicator';

  chatMessages.push({ role: 'user', content: query });

  const sysPrompt = `You are MARKS AI — a friendly expert tutor for Indian class 11/12 students (JEE, NEET, Boards).
Give clear, accurate, concise answers. Show step-by-step for math/science problems. Use simple language.`;

  try {
    // Build messages with system prompt for Groq (OpenAI format)
    const messages = [
      { role: 'system', content: sysPrompt },
      ...chatMessages.slice(-20), // keep last 20 messages for context
    ];

    const answer = await groqChat(messages, { temperature: 0.8, maxTokens: 1024 });

    chatMessages.push({ role: 'assistant', content: answer });
    if (chatMessages.length > 40) chatMessages = chatMessages.slice(-40);

    document.getElementById('typingIndicator')?.remove();
    addMsg(container, 'bot', fmt(answer));

    const stats = ld('stats')||{};
    stats.chatHistory = stats.chatHistory||[];
    stats.chatHistory.push({query, answer, date: new Date().toISOString()});
    if (stats.chatHistory.length > 50) stats.chatHistory = stats.chatHistory.slice(-50);
    sv('stats', stats);

  } catch(err) {
    console.error('Chat error:', err);
    document.getElementById('typingIndicator')?.remove();
    addMsg(container, 'bot', `<span style="color:var(--incorrect)">⚠ ${esc(err.message)}</span><br><span style="color:var(--muted);font-size:.83rem">Check your API key or internet connection.</span>`);
    chatMessages.pop();
  }
}

function clearChatHistory() {
  document.getElementById('chatContainer').innerHTML='';
  chatMessages=[];
  const stats=ld('stats')||{}; stats.chatHistory=[]; sv('stats',stats);
  const s=document.getElementById('chatStatus');
  s.textContent='✓ Chat cleared';
  setTimeout(()=>{s.textContent='';},2000);
}

// ══════════════════════════════════════════════
//  AUDIOBOOK
// ══════════════════════════════════════════════
function checkTTSSupport() {
  const status = document.getElementById('audiobookStatus');
  const btn    = document.getElementById('generateAudiobookBtn');
  if (!window.speechSynthesis) {
    if (status) status.textContent='⚠ Text-to-speech not supported. Use Chrome or Edge.';
    if (btn) btn.disabled=true;
  } else {
    if (status) status.textContent='';
    if (btn) btn.disabled=false;
  }
}

async function extractTextFromPDF(file) {
  if (typeof pdfjsLib==='undefined') throw new Error('PDF.js library not loaded.');
  const ab=await file.arrayBuffer();
  pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  const pdf=await pdfjsLib.getDocument({data:ab}).promise;
  let text='';
  for (let i=1;i<=pdf.numPages;i++) {
    const page=await pdf.getPage(i);
    const content=await page.getTextContent();
    text+=content.items.map(it=>it.str).join(' ')+' ';
  }
  return text.trim();
}

async function extractTextFromEPUB(file) {
  if (typeof ePub==='undefined') throw new Error('epub.js library not loaded.');
  const ab=await file.arrayBuffer();
  const book=ePub(ab);
  await book.ready;
  let text='';
  for (const item of book.spine.items) {
    try { const doc=await item.load(book.load.bind(book)); text+=doc.documentElement.textContent+' '; } catch(e){}
  }
  return text.trim();
}

function getVoice(lang) {
  const voices=speechSynthesis.getVoices();
  if (!voices.length) return null;
  return voices.find(v=>v.lang===lang)||voices.find(v=>v.lang.startsWith(lang.split('-')[0]))||voices[0];
}

async function generateAudiobook() {
  const fileInput=document.getElementById('file');
  const langSel  =document.getElementById('language');
  const status   =document.getElementById('audiobookStatus');
  const spinner  =document.getElementById('spinner');
  const playBtn  =document.getElementById('playAudiobookBtn');
  const pauseBtn =document.getElementById('pauseAudiobookBtn');

  if (!window.speechSynthesis) { status.textContent='⚠ TTS not supported.'; return; }
  if (!fileInput.files[0]) { status.textContent='⚠ Please upload a PDF or EPUB file first.'; return; }

  const file=fileInput.files[0];
  const ext =file.name.split('.').pop().toLowerCase();

  if (isPlaying) { speechSynthesis.cancel(); isPlaying=false; }
  utterance=null;
  playBtn.classList.add('hidden');
  pauseBtn.classList.add('hidden');
  spinner.classList.remove('hidden');
  status.textContent=`📄 Reading "${file.name}"…`;

  try {
    let text='';
    if      (ext==='pdf')  text=await extractTextFromPDF(file);
    else if (ext==='epub') text=await extractTextFromEPUB(file);
    else throw new Error('Unsupported format. Upload a PDF or EPUB file.');

    if (!text||text.length<20) throw new Error('No readable text found in this file.');

    const chunk=text.slice(0,10000);
    const lang =langSel.value;

    await new Promise(resolve=>{
      if (speechSynthesis.getVoices().length) { resolve(); return; }
      speechSynthesis.onvoiceschanged=()=>resolve();
      setTimeout(resolve,2500);
    });

    utterance=new SpeechSynthesisUtterance(chunk);
    utterance.lang   = lang;
    utterance.rate   = 0.95;
    utterance.pitch  = 1;
    utterance.volume = 1;
    utterance.voice  = getVoice(lang);

    utterance.onend=()=>{
      isPlaying=false;
      playBtn.classList.remove('hidden');
      pauseBtn.classList.add('hidden');
      status.textContent='✓ Playback finished.';
    };
    utterance.onerror=(e)=>{
      isPlaying=false;
      status.textContent=`⚠ Speech error: ${e.error}`;
      playBtn.classList.remove('hidden');
      pauseBtn.classList.add('hidden');
    };

    const words=chunk.split(/\s+/).length;
    const voiceName=utterance.voice?.name||'Default';
    status.textContent=`✓ Ready! ${words.toLocaleString()} words · ${voiceName} · Press Play ▶`;
    playBtn.classList.remove('hidden');

  } catch(err) {
    status.textContent=`⚠ ${err.message}`;
    console.error('Audiobook error:',err);
  } finally {
    spinner.classList.add('hidden');
  }
}

function playAudiobook() {
  if (!utterance) { document.getElementById('audiobookStatus').textContent='⚠ Generate an audiobook first.'; return; }
  const playBtn=document.getElementById('playAudiobookBtn');
  const pauseBtn=document.getElementById('pauseAudiobookBtn');
  const status=document.getElementById('audiobookStatus');
  if (speechSynthesis.paused) { speechSynthesis.resume(); }
  else { speechSynthesis.cancel(); speechSynthesis.speak(utterance); }
  isPlaying=true;
  playBtn.classList.add('hidden');
  pauseBtn.classList.remove('hidden');
  status.textContent='🔊 Playing…';
}

function pauseAudiobook() {
  if (!isPlaying) return;
  speechSynthesis.pause();
  isPlaying=false;
  document.getElementById('playAudiobookBtn').classList.remove('hidden');
  document.getElementById('pauseAudiobookBtn').classList.add('hidden');
  document.getElementById('audiobookStatus').textContent='⏸ Paused.';
}

// ── Events ────────────────────────────────────
document.getElementById('generateAudiobookBtn').addEventListener('click',generateAudiobook);
document.getElementById('playAudiobookBtn').addEventListener('click',playAudiobook);
document.getElementById('pauseAudiobookBtn').addEventListener('click',pauseAudiobook);
generateQuizBtn.addEventListener('click',generateQuiz);
subjectSelect.addEventListener('change',populateChapters);
document.getElementById('chatInput').addEventListener('keypress',e=>{
  if (e.key==='Enter'&&!e.shiftKey){e.preventDefault();handleChatInput();}
});
document.querySelectorAll('.tab').forEach(t=>{
  t.addEventListener('click',()=>switchTab(t.dataset.tab));
});

// ── Boot ──────────────────────────────────────
window.addEventListener('load',()=>{
  profile=ld('profile');
  loadStats();
  buildSubjects();
  loadProfileForm();
  populateChapters();
  renderChatHistory();
  checkTTSSupport();
  setRandomQuote();
});