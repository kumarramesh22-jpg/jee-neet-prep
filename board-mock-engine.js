// ============================================================================
// BOARD, JEE & NEET QUALIFICATION MOCK ENGINE (ALL 4 SUBJECTS + CHAPTER-WISE)
// ============================================================================

window.addEventListener('DOMContentLoaded', () => {
  const origSubmit = window.submitMock;

  // 1. Inject Mock Mode Selector (Full Syllabus vs Current Chapter • PCM / PCB / Single Subject)
  const cbtHeader = document.getElementById('cbt-title')?.parentElement;
  if (cbtHeader && !document.getElementById('mock-scope-select')) {
    const bar = document.createElement('div');
    bar.className = 'flex flex-wrap items-center gap-2 mt-2';
    bar.innerHTML = `
      <select id="mock-scope-select" onchange="window.startCbtSession()" class="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs text-slate-200">
        <option value="FULL">Full Syllabus Mock (Class 11 & 12)</option>
        <option value="CHAPTER">Current Chapter Only Mock</option>
      </select>
      <select id="mock-subj-select" onchange="window.startCbtSession()" class="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs text-slate-200">
        <option value="ALL">All Subjects (PCMB)</option>
        <option value="PCM">JEE / Engg Stream (PCM)</option>
        <option value="PCB">NEET / Medical Stream (PCB)</option>
        <option value="Mathematics">Mathematics Only</option>
        <option value="Physics">Physics Only</option>
        <option value="Chemistry">Chemistry Only</option>
        <option value="Biology">Biology Only</option>
      </select>
    `;
    cbtHeader.appendChild(bar);
  }

  // 2. Start Board / JEE / NEET Mock Session
  window.startCbtSession = function () {
    const board = (window.state.board || 'IIT-JEE').toUpperCase();
    const isBoardExam = ['STATE', 'CBSE', 'ICSE'].includes(board);
    const scope = document.getElementById('mock-scope-select')?.value || 'FULL';
    const subjFilter = document.getElementById('mock-subj-select')?.value || (board === 'NEET' ? 'PCB' : 'ALL');
    const activeChapter = window.state.chapter;

    let pool = window.state.questions.filter(q =>
      (q.classLevel === 11 || q.classLevel === 12) &&
      (q.board === 'ALL' || q.board === board)
    );

    if (subjFilter === 'PCM') {
      pool = pool.filter(q => ['Mathematics', 'Physics', 'Chemistry'].includes(q.subject));
    } else if (subjFilter === 'PCB') {
      pool = pool.filter(q => ['Physics', 'Chemistry', 'Biology'].includes(q.subject));
    } else if (subjFilter !== 'ALL') {
      pool = pool.filter(q => q.subject === subjFilter);
    }

    if (scope === 'CHAPTER' && activeChapter) {
      const chapPool = pool.filter(q => q.chapter === activeChapter);
      if (chapPool.length) pool = chapPool;
    }
    if (!pool.length) pool = window.state.questions;

    // Shuffle questions for every attempt
    pool = [...pool].sort(() => Math.random() - 0.5);

    window.state.cbt.list = pool;
    window.state.cbt.idx = 0;
    window.state.cbt.answers = {};
    window.state.cbt.status = { 0: 'not_answered' };
    window.state.cbt.isBoardExam = isBoardExam;

    const modeTag = scope === 'CHAPTER' && activeChapter ? `Chapter: ${activeChapter}` : `${subjFilter} Full Mock`;
    const patternLabel = isBoardExam
      ? `${board} Board Mock (${modeTag} • +1 / 0)`
      : `${board} CBT Mock (${modeTag} • +4 / -1)`;

    document.getElementById('cbt-title').textContent = `${patternLabel} • ${pool.length} Qs`;
    document.getElementById('cbt-result-box').classList.add('hidden');

    if (window.state.cbt.timerId) clearInterval(window.state.cbt.timerId);
    window.state.cbt.seconds = scope === 'CHAPTER' ? 1800 : (isBoardExam ? 5400 : 10800);
    window.state.cbt.timerId = setInterval(() => {
      window.state.cbt.seconds--;
      const h = String(Math.floor(window.state.cbt.seconds / 3600)).padStart(2, '0');
      const m = String(Math.floor((window.state.cbt.seconds % 3600) / 60)).padStart(2, '0');
      const s = String(window.state.cbt.seconds % 60).padStart(2, '0');
      document.getElementById('cbt-timer').textContent = `${h}:${m}:${s}`;
    }, 1000);

    if (typeof renderCbtQuestion === 'function') renderCbtQuestion();
  };

  // 3. Official Qualification Verdict & Readiness Report
  if (typeof origSubmit === 'function') {
    window.submitMock = async function () {
      await origSubmit();
      const { list, correct, wrong, isBoardExam } = window.state.cbt;
      const total = list.length || 1;
      const maxMarks = isBoardExam ? total : total * 4;
      const finalScore = isBoardExam ? correct : Math.max(0, correct * 4 - wrong);
      const pct = Math.round((finalScore / maxMarks) * 100);
      const cutoff = isBoardExam ? 85 : 75;
      const qualified = pct >= cutoff;

      const resBox = document.getElementById('cbt-result-box');
      if (resBox) {
        resBox.innerHTML = `
          <div class="p-4 rounded-xl border ${qualified ? 'border-emerald-500 bg-emerald-950/40' : 'border-amber-500 bg-amber-950/40'} space-y-2 mb-3">
            <div class="flex items-center justify-between">
              <span class="text-lg font-bold ${qualified ? 'text-emerald-400' : 'text-amber-400'}">
                ${qualified ? 'QUALIFIED — EXAM READY!' : 'PRACTICE MORE TO QUALIFY'}
              </span>
              <span class="px-3 py-1 rounded-full text-xs font-bold ${qualified ? 'bg-emerald-600 text-white' : 'bg-amber-600 text-white'}">
                Score: ${finalScore} / ${maxMarks} (${pct}%)
              </span>
            </div>
            <p class="text-sm text-slate-300">
              Correct: <strong class="text-emerald-400">${correct}</strong> &nbsp;|&nbsp;
              Wrong: <strong class="text-rose-400">${wrong}</strong> &nbsp;|&nbsp;
              Unattempted: <strong>${total - correct - wrong}</strong> &nbsp;|&nbsp;
              Qualifying Cutoff: <strong>${cutoff}%</strong>
            </p>
            <p class="text-xs text-slate-400">
              ${qualified
                ? 'Congratulations! You cleared the MathsMax qualification standard and are ready to excel in your official exam.'
                : 'Review your incorrect answers in the Mistake Notebook and retake the mock to cross the qualifying cutoff.'}
            </p>
          </div>
        ` + resBox.innerHTML;
      }
    };
  }
});
