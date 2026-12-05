// ============================================================================
// BOARD & JEE QUALIFICATION MOCK ENGINE (STATE, CBSE, ICSE, IIT-JEE)
// ============================================================================

window.addEventListener('DOMContentLoaded', () => {
  const origStart = window.startCbtSession;
  const origSubmit = window.submitMock;

  // 1. Upgrade Mock Session with Board-Specific Filtering & Real Exam Pattern
  window.startCbtSession = function () {
    const board = (window.state.board || 'IIT-JEE').toUpperCase();
    const cls = Number(window.state.classLevel || 12);
    const isBoardExam = ['STATE', 'CBSE', 'ICSE'].includes(board);

    // Prioritize Class 11 & 12 Maths & Physics questions matching selected board/class
    let pool = window.state.questions.filter(q =>
      (q.subject === 'Mathematics' || q.subject === 'Physics') &&
      (q.classLevel === cls || q.classLevel === 11 || q.classLevel === 12) &&
      (q.board === 'ALL' || q.board === board)
    );
    if (!pool.length) pool = window.state.questions;

    // Shuffle questions for a fresh mock exam every attempt
    pool = [...pool].sort(() => Math.random() - 0.5);

    window.state.cbt.list = pool;
    window.state.cbt.idx = 0;
    window.state.cbt.answers = {};
    window.state.cbt.status = { 0: 'not_answered' };
    window.state.cbt.isBoardExam = isBoardExam;

    const patternLabel = isBoardExam
      ? `${board} Class ${cls} Board Mock (+1 / 0 • 90 Mins)`
      : `IIT-JEE Main CBT Mock (+4 / -1 • 180 Mins)`;

    document.getElementById('cbt-title').textContent = `${patternLabel} • ${pool.length} Qs`;
    document.getElementById('cbt-result-box').classList.add('hidden');

    if (window.state.cbt.timerId) clearInterval(window.state.cbt.timerId);
    window.state.cbt.seconds = isBoardExam ? 5400 : 10800;
    window.state.cbt.timerId = setInterval(() => {
      window.state.cbt.seconds--;
      const h = String(Math.floor(window.state.cbt.seconds / 3600)).padStart(2, '0');
      const m = String(Math.floor((window.state.cbt.seconds % 3600) / 60)).padStart(2, '0');
      const s = String(window.state.cbt.seconds % 60).padStart(2, '0');
      document.getElementById('cbt-timer').textContent = `${h}:${m}:${s}`;
    }, 1000);

    if (typeof renderCbtQuestion === 'function') renderCbtQuestion();
  };

  // 2. Upgrade Result Box with Official Qualification Verdict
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
          <div class="p-4 rounded-xl border ${qualified ? 'border-emerald-500 bg-emerald-950/40' : 'border-amber-500 bg-amber-950/40'} space-y-2">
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
