const fs = require('fs');
const path = require('path');
const p = path.join(__dirname, 'index.html');
let text = fs.readFileSync(p, 'utf8');

function replaceOnce(src, from, to, label) {
  if (!src.includes(from)) throw new Error('Missing block: ' + label);
  return src.replace(from, to);
}

// 1) Head / cream theme defaults
text = replaceOnce(
  text,
  `    <meta name="theme-color" content="#090d16">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <title>OZS Chess Studio</title>
    <script src="https://cdn.tailwindcss.com"></script>`,
  `    <meta name="theme-color" content="#f5f2e9">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="default">
    <title>OZS Chess</title>
    <link rel="stylesheet" href="styles.css">
    <link rel="stylesheet" href="ozs-phone.css">
    <script src="https://cdn.tailwindcss.com"></script>`,
  'head meta'
);

text = text.replace(':root { color-scheme: dark; }', ':root { color-scheme: light; }');
text = text.replace(/background: #090d16;/g, 'background: #f5f2e9;');
text = text.replace('color: #f8fafc;', 'color: #14171a;');
text = text.replace(
  '.board-theme-slate .sq-light { background-color: #64748b; color: #f8f6ef; }',
  '.board-theme-slate .sq-light { background-color: #cfd6e0; color: #2b3340; }'
);
text = text.replace(
  '.board-theme-slate .sq-dark  { background-color: #334155; color: #cbd5e1; }',
  '.board-theme-slate .sq-dark  { background-color: #4a5d75; color: #d7dee8; }'
);
text = text.replace(
  `background-color: #1e293b !important;
            color: #d4af37 !important;`,
  `background-color: #14171a !important;
            color: #ffffff !important;`
);
text = replaceOnce(
  text,
  '<body class="bg-slate-950 text-slate-900 dark:text-slate-100 select-none">',
  '<body class="bg-[#f5f2e9] text-slate-900 select-none">',
  'body class'
);
text = replaceOnce(
  text,
  '<div id="app-shell" class="bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200 board-theme-slate piece-style-neo">',
  '<div id="app-shell" class="bg-[#f5f2e9] text-slate-900 transition-colors duration-200 board-theme-slate piece-style-neo">',
  'app-shell class'
);

const homeStart = text.indexOf('        <!-- PROFESSIONAL HOME / APP LAUNCH SCREEN -->');
const homeEnd = text.indexOf('        <!-- ===================================================================== -->\n        <!-- SLIDE-OUT NAVIGATION MENU DRAWER');
if (homeStart < 0 || homeEnd < 0) throw new Error('home section markers missing');

const newHome = `        <!-- PROFESSIONAL HOME / APP LAUNCH SCREEN -->
        <section id="screen-home" class="app-screen oz-home-studio hidden flex flex-col max-w-6xl mx-auto">
            <div class="flex items-start justify-between gap-3">
                <div>
                    <h2 class="oz-home-title">Home</h2>
                    <p class="oz-home-sub">Your personal chess studio.</p>
                </div>
                <div class="flex items-center gap-2">
                    <button id="btn-home-tools" class="w-10 h-10 rounded-full bg-white border border-[#e5dfd3] flex items-center justify-center text-slate-600">🔍</button>
                    <button id="btn-home-theme" class="w-10 h-10 rounded-full bg-white border border-[#e5dfd3] flex items-center justify-center text-slate-600">🎨</button>
                    <button id="btn-home-shield" class="w-10 h-10 rounded-full bg-white border border-[#e5dfd3] flex items-center justify-center text-slate-600">🛡️</button>
                </div>
            </div>

            <div class="oz-card p-4">
                <p class="text-[11px] font-bold tracking-[0.14em] uppercase text-[#5d646d]">Welcome back</p>
                <h3 class="oz-welcome mt-1">Omar</h3>
                <p class="text-[12.5px] text-[#5d646d] mt-1 leading-relaxed">Your chess studio is ready. Pick up where you left off, or start something new.</p>
            </div>

            <div class="oz-progress-rail">
                <div class="oz-card p-3 text-center">
                    <div id="home-puzzle-score" class="oz-stat-num">890</div>
                    <div class="text-[10px] font-bold uppercase tracking-wide text-[#5d646d] mt-1">Puzzle score</div>
                </div>
                <div class="oz-card p-3 text-center">
                    <div id="home-day-streak" class="oz-stat-num">1</div>
                    <div class="text-[10px] font-bold uppercase tracking-wide text-[#5d646d] mt-1">Day streak</div>
                </div>
                <div class="oz-card p-3 text-center">
                    <div id="home-lessons-mastered" class="oz-stat-num">1</div>
                    <div class="text-[10px] font-bold uppercase tracking-wide text-[#5d646d] mt-1">Lessons</div>
                </div>
            </div>

            <div class="oz-feature-grid">
                <button data-home-screen="puzzles" class="oz-card p-4 text-left min-h-[168px] flex flex-col justify-between">
                    <div class="flex items-start justify-between gap-2">
                        <div>
                            <div class="text-[#1d4d3a] text-lg">🧩</div>
                            <h4 class="oz-serif text-[22px] leading-none mt-2">Puzzles</h4>
                            <p class="text-[11.5px] text-[#5d646d] mt-1">Today's challenge is waiting.</p>
                        </div>
                        <div class="oz-mini-board shrink-0"></div>
                    </div>
                    <span class="oz-btn-green inline-flex items-center justify-center px-3 py-2.5 text-[12px] mt-3">Solve today's puzzle</span>
                </button>

                <button data-home-screen="engine" class="oz-card p-4 text-left min-h-[168px] flex flex-col justify-between">
                    <div class="flex items-start justify-between">
                        <div>
                            <div class="text-[#1d4d3a] text-lg">🧠</div>
                            <h4 class="oz-serif text-[20px] leading-none mt-2">Engine</h4>
                            <p class="text-[11.5px] text-[#5d646d] mt-1">Rate every legal move.</p>
                        </div>
                        <span class="text-slate-400">↗</span>
                    </div>
                    <div class="oz-mini-board mt-3"></div>
                </button>
            </div>

            <div class="oz-quick-row">
                <button data-home-screen="coaches" class="oz-card p-3.5 text-left">
                    <div class="flex items-center justify-between"><span>🤖</span><span class="text-slate-400">↗</span></div>
                    <h4 class="oz-serif text-[18px] mt-2">Coaches</h4>
                    <p class="text-[11px] text-[#5d646d] mt-0.5">Spar from 400 to 2000+ Elo.</p>
                </button>
                <button data-home-screen="review" class="oz-card p-3.5 text-left">
                    <div class="flex items-center justify-between"><span>📊</span><span class="text-slate-400">↗</span></div>
                    <h4 class="oz-serif text-[18px] mt-2">Review</h4>
                    <p class="text-[11px] text-[#5d646d] mt-0.5">Blunder to brilliant.</p>
                </button>
                <button data-home-screen="openings" class="oz-card p-3.5 text-left">
                    <div class="flex items-center justify-between"><span>📖</span><span class="text-slate-400">↗</span></div>
                    <h4 class="oz-serif text-[18px] mt-2">Openings</h4>
                    <p class="text-[11px] text-[#5d646d] mt-0.5">Learn plans and ideas.</p>
                </button>
                <button data-home-screen="history" class="oz-card p-3.5 text-left">
                    <div class="flex items-center justify-between"><span>🗂️</span><span class="text-slate-400">↗</span></div>
                    <h4 class="oz-serif text-[18px] mt-2">Archive</h4>
                    <p class="text-[11px] text-[#5d646d] mt-0.5">Saved games & PGN.</p>
                </button>
            </div>

            <div class="oz-card p-3.5">
                <div class="flex items-center justify-between mb-2">
                    <h4 class="oz-serif text-[18px]">Cool studio tools</h4>
                    <button id="btn-home-open-archive" class="text-[11px] font-bold text-[#1d4d3a]">Open archive →</button>
                </div>
                <div class="grid grid-cols-1 gap-2">
                    <button data-home-action="leaderboard" class="oz-option-chip">
                        <span class="w-9 h-9 rounded-xl bg-[#e7f3ee] text-[#1d4d3a] flex items-center justify-center">🏆</span>
                        <span><span class="block text-[13px] font-extrabold">Puzzle Leaderboard</span><span class="block text-[11px] text-[#5d646d]">Climb Elo tiers 200 → 2000+</span></span>
                    </button>
                    <button data-home-action="daily" class="oz-option-chip">
                        <span class="w-9 h-9 rounded-xl bg-[#fff4df] text-[#c9972c] flex items-center justify-center">⚡</span>
                        <span><span class="block text-[13px] font-extrabold">Daily Survival</span><span class="block text-[11px] text-[#5d646d]">Timed mixed-theme puzzle run</span></span>
                    </button>
                    <button data-home-action="analysis-deep" class="oz-option-chip">
                        <span class="w-9 h-9 rounded-xl bg-[#e8eef8] text-[#4a5d75] flex items-center justify-center">🔬</span>
                        <span><span class="block text-[13px] font-extrabold">Deep Analysis Board</span><span class="block text-[11px] text-[#5d646d]">Multi-PV Stockfish candidates</span></span>
                    </button>
                    <button data-home-action="blindfold" class="oz-option-chip">
                        <span class="w-9 h-9 rounded-xl bg-[#f1e9ff] text-[#7c3aed] flex items-center justify-center">🕶️</span>
                        <span><span class="block text-[13px] font-extrabold">Blindfold Trainer</span><span class="block text-[11px] text-[#5d646d]">Practice without seeing pieces</span></span>
                    </button>
                    <button data-home-action="coach-mia" class="oz-option-chip">
                        <span class="w-9 h-9 rounded-xl bg-[#e7f3ee] text-[#1d4d3a] flex items-center justify-center">🌱</span>
                        <span><span class="block text-[13px] font-extrabold">Quick spar · Coach Mia</span><span class="block text-[11px] text-[#5d646d]">400 Elo with live tips</span></span>
                    </button>
                    <button data-home-action="import-review" class="oz-option-chip">
                        <span class="w-9 h-9 rounded-xl bg-[#ffe8e8] text-[#ef4444] flex items-center justify-center">♞</span>
                        <span><span class="block text-[13px] font-extrabold">Chess.com Game Review</span><span class="block text-[11px] text-[#5d646d]">Import username → rate every move</span></span>
                    </button>
                </div>
            </div>
        </section>

`;

text = text.slice(0, homeStart) + newHome + text.slice(homeEnd);

const reviewStart = text.indexOf('        <!-- FOUNDATION 4: GAME REVIEW (BLUNDER TO BRILLIANT + CHESS.COM IMPORT)   -->');
const reviewEnd = text.indexOf('        <!-- ===================================================================== -->\n        <!-- FOUNDATION 5: BOOK OPENINGS LESSONS');
if (reviewStart < 0 || reviewEnd < 0) throw new Error('review section markers missing');

const newReview = `        <!-- FOUNDATION 4: GAME REVIEW (BLUNDER TO BRILLIANT + CHESS.COM IMPORT)   -->
        <!-- ===================================================================== -->
        <section id="screen-review" class="app-screen oz-review-cc hidden flex-col">
            <div class="flex items-start justify-between gap-3">
                <div>
                    <h2 class="oz-serif text-[30px] leading-none">Game review</h2>
                    <p class="text-[12.5px] text-[#5d646d] mt-1">Blunder to brilliant · Chess.com style</p>
                </div>
            </div>

            <div class="oz-card p-3 space-y-2">
                <div class="flex items-center justify-between gap-2">
                    <span class="text-[11px] font-extrabold tracking-wide uppercase text-[#5d646d]">Import from Chess.com</span>
                    <button id="btn-review-current-session" class="text-[11px] font-bold text-[#1d4d3a]">Review engine session</button>
                </div>
                <div class="flex items-center gap-2">
                    <input id="chesscom-username-input" type="text" placeholder="Chess.com username (e.g. Hikaru)" class="flex-1 px-3 py-2.5 rounded-xl bg-[#faf8f4] border border-[#e5dfd3] text-xs font-semibold outline-none focus:border-[#1d4d3a]">
                    <button id="btn-fetch-chesscom" class="oz-btn-green px-3.5 py-2.5 text-xs shrink-0">Import games</button>
                </div>
                <div id="chesscom-games-browser" class="hidden max-h-[120px] overflow-y-auto custom-scroll space-y-1.5 pt-1 border-t border-[#e5dfd3]"></div>
            </div>

            <div id="review-report-card" class="oz-card p-3 hidden">
                <div class="flex items-center justify-between mb-2">
                    <h3 class="oz-serif text-[20px]">Game Report</h3>
                    <span id="review-result-pill" class="px-2.5 py-1 rounded-full bg-[#e7f3ee] text-[#1d4d3a] text-[10px] font-extrabold">ANALYZED</span>
                </div>
                <div class="review-report-grid">
                    <div class="oz-acc-card">
                        <div class="text-[10px] font-bold uppercase tracking-wide text-[#5d646d]">White accuracy</div>
                        <div id="review-white-acc" class="oz-acc-num text-[#1d4d3a]">--%</div>
                    </div>
                    <div class="oz-acc-card">
                        <div class="text-[10px] font-bold uppercase tracking-wide text-[#5d646d]">Black accuracy</div>
                        <div id="review-black-acc" class="oz-acc-num text-[#4a5d75]">--%</div>
                    </div>
                </div>
            </div>

            <div class="grid grid-cols-2 gap-2" id="review-accuracy-fallback">
                <div class="oz-acc-card">
                    <div class="text-[10px] font-bold uppercase tracking-wide text-[#5d646d]">White</div>
                    <div id="review-white-acc-fallback" class="oz-acc-num text-[#1d4d3a]">--%</div>
                    <div class="text-[10px] text-[#5d646d]">accuracy</div>
                </div>
                <div class="oz-acc-card">
                    <div class="text-[10px] font-bold uppercase tracking-wide text-[#5d646d]">Black</div>
                    <div id="review-black-acc-fallback" class="oz-acc-num text-[#4a5d75]">--%</div>
                    <div class="text-[10px] text-[#5d646d]">accuracy</div>
                </div>
            </div>

            <div id="review-summary-pills" class="oz-class-row">
                <span class="oz-class-pill cls-brilliant">!! Brilliant 0</span>
                <span class="oz-class-pill cls-great">! Great 0</span>
                <span class="oz-class-pill cls-best">★ Best 0</span>
                <span class="oz-class-pill cls-excellent">✦ Excellent 0</span>
                <span class="oz-class-pill cls-good">✓ Good 0</span>
                <span class="oz-class-pill cls-book">📖 Book 0</span>
                <span class="oz-class-pill cls-inaccuracy">?! Inaccuracy 0</span>
                <span class="oz-class-pill cls-mistake">? Mistake 0</span>
                <span class="oz-class-pill cls-blunder">?? Blunder 0</span>
                <span class="oz-class-pill cls-missed">✕ Missed 0</span>
            </div>

            <div class="flex items-stretch gap-2">
                <div class="oz-eval-bar-wrap" title="Eval bar">
                    <div id="review-eval-white" class="oz-eval-white" style="height:50%"></div>
                </div>
                <div class="flex-1 flex flex-col items-center gap-2 min-w-0">
                    <div class="w-full max-w-[320px] aspect-square rounded-[22px] overflow-hidden shadow-lg border border-[#d4cdbe] bg-[#4a5d75] relative">
                        <div id="review-board" class="w-full h-full grid grid-cols-8 grid-rows-8"></div>
                        <svg id="review-arrow-overlay" viewBox="0 0 800 800" class="absolute inset-0 w-full h-full pointer-events-none z-20"></svg>
                    </div>
                    <div class="flex items-center gap-2">
                        <button id="btn-rev-start" class="w-10 h-10 rounded-full bg-white border border-[#e5dfd3] text-xs font-extrabold">⏮</button>
                        <button id="btn-rev-prev" class="w-10 h-10 rounded-full bg-white border border-[#e5dfd3] text-xs font-extrabold">◀</button>
                        <button id="btn-rev-play" class="w-12 h-12 rounded-full bg-[#14171a] text-white text-sm font-extrabold">▶</button>
                        <button id="btn-rev-next" class="w-10 h-10 rounded-full bg-white border border-[#e5dfd3] text-xs font-extrabold">▶</button>
                        <button id="btn-rev-end" class="w-10 h-10 rounded-full bg-white border border-[#e5dfd3] text-xs font-extrabold">⏭</button>
                    </div>
                </div>
            </div>

            <div class="oz-card p-3 flex items-center justify-between gap-2">
                <div class="min-w-0">
                    <div class="flex items-center gap-2">
                        <span id="review-move-badge" class="review-glyph cls-best">★</span>
                        <span id="review-move-san" class="oz-serif text-[18px] truncate">Select or fetch a game</span>
                        <span id="review-eval-text" class="font-mono text-[11px] font-bold text-[#5d646d]">0.0</span>
                    </div>
                    <p id="review-move-comment" class="text-[12px] text-[#5d646d] mt-1 leading-snug">
                        Walk through every move — Book, Best, Brilliant, Blunder — just like Chess.com review.
                    </p>
                    <p id="review-best-line" class="text-[11px] font-mono text-[#1d4d3a] mt-1 hidden"></p>
                </div>
                <button id="btn-review-start-walk" class="oz-btn-green px-3 py-2.5 text-[11px] shrink-0">START</button>
            </div>

            <div class="oz-card p-2.5 flex flex-col gap-2 min-h-[110px]">
                <div class="flex items-center justify-between">
                    <span class="text-[10px] font-extrabold uppercase tracking-wider text-[#5d646d]">Move timeline</span>
                    <span id="review-loaded-count" class="text-[10px] font-mono text-[#5d646d]">0 moves loaded</span>
                </div>
                <div id="review-ply-list" class="flex-1 overflow-y-auto custom-scroll flex flex-wrap gap-1 content-start"></div>
            </div>
        </section>

`;

text = text.slice(0, reviewStart) + newReview + text.slice(reviewEnd);

// Upgrade classification + rendering JS
const oldReviewFnStart = text.indexOf('    let reviewState = { moves: [], positions: [new ChessGame().cloneState()], classifications: [], plyIndex: 0, whiteAcc: 100, blackAcc: 100 };');
const oldReviewFnEnd = text.indexOf('    async function fetchChessComGamesByUsername(rawUsername) {');
if (oldReviewFnStart < 0 || oldReviewFnEnd < 0) throw new Error('review JS markers missing');

const newReviewJs = `    let reviewState = {
        moves: [], positions: [new ChessGame().cloneState()], classifications: [], plyIndex: 0,
        whiteAcc: 100, blackAcc: 100, evalCp: 0, playing: false, playTimer: null
    };

    const BOOK_SANS = new Set([
        'e4','e5','d4','d5','Nf3','Nc6','Nc3','Nf6','c4','c5','c3','d3','d6','e6','g6','g3','Bg2','Bg7','Bb5','Bc4','Bc5','Be2','Be7','O-O','O-O-O','a6','a3','h6','h3','exd5','cxd4','cxd5','dxc4','dxe4','Nxe4','Nxd4','Bb4','Ba4','Bd3','Bd2','Qe2','Qd2','Qf3','f4','f5','b3','b6','Bb7'
    ]);

    function classifyChessComStyle({ cpLoss, isBest, captured, givingCheck, bookEligible, missedMateOrHuge }) {
        if (missedMateOrHuge) {
            return { code: '✕', label: 'Missed Win', badgeClass: 'cls-missed', comment: 'Missed a winning tactic or crushing continuation.', color: '#ec4899' };
        }
        if (bookEligible) {
            return { code: '📖', label: 'Book', badgeClass: 'cls-book', comment: 'Theory / book opening move.', color: '#a78bfa' };
        }
        if (cpLoss <= 12 && captured && !isBest) {
            return { code: '!!', label: 'Brilliant', badgeClass: 'cls-brilliant', comment: 'Brilliant — a striking tactical idea.', color: '#1f9aff' };
        }
        if (cpLoss <= 8 && isBest && (captured || givingCheck)) {
            return { code: '!', label: 'Great', badgeClass: 'cls-great', comment: 'Great move — strong and forcing.', color: '#23b05c' };
        }
        if (isBest || cpLoss <= 15) {
            return { code: '★', label: 'Best', badgeClass: 'cls-best', comment: 'Best — top engine choice.', color: '#16a34a' };
        }
        if (cpLoss <= 40) {
            return { code: '✦', label: 'Excellent', badgeClass: 'cls-excellent', comment: 'Excellent — nearly best.', color: '#3b82f6' };
        }
        if (cpLoss <= 80) {
            return { code: '✓', label: 'Good', badgeClass: 'cls-good', comment: 'Good — solid practical move.', color: '#64748b' };
        }
        if (cpLoss <= 150) {
            return { code: '?!', label: 'Inaccuracy', badgeClass: 'cls-inaccuracy', comment: 'Inaccuracy — a better move was available.', color: '#f59e0b' };
        }
        if (cpLoss <= 300) {
            return { code: '?', label: 'Mistake', badgeClass: 'cls-mistake', comment: 'Mistake — drops a significant advantage.', color: '#ea580c' };
        }
        return { code: '??', label: 'Blunder', badgeClass: 'cls-blunder', comment: 'Blunder — severe error.', color: '#ef4444' };
    }

    function initReviewFoundation() {
        loadGameIntoReview(game.history.map(h => h.move), false);
    }

    function setReviewAccuracyUI(w, b) {
        const wTxt = \`\${w}%\`;
        const bTxt = \`\${b}%\`;
        ['review-white-acc', 'review-white-acc-fallback'].forEach(id => {
            const el = document.getElementById(id); if (el) el.textContent = wTxt;
        });
        ['review-black-acc', 'review-black-acc-fallback'].forEach(id => {
            const el = document.getElementById(id); if (el) el.textContent = bTxt;
        });
        const report = document.getElementById('review-report-card');
        const fallback = document.getElementById('review-accuracy-fallback');
        if (report && fallback) {
            const hasMoves = reviewState.moves.length > 0;
            report.classList.toggle('hidden', !hasMoves);
            fallback.classList.toggle('hidden', hasMoves);
        }
        const countEl = document.getElementById('review-loaded-count');
        if (countEl) countEl.textContent = \`\${reviewState.moves.length} moves loaded\`;
    }

    function loadGameIntoReview(movesList, enforceQuota = true) {
        if (enforceQuota && !canStartReview()) return;
        if (enforceQuota) consumeReviewQuota();
        stopReviewPlayback();

        const temp = new ChessGame();
        const positions = [temp.cloneState()], classifications = [], validMoves = [];
        let wCpLossSum = 0, wCount = 0, bCpLossSum = 0, bCount = 0;

        for (let i = 0; i < movesList.length; i++) {
            const m = movesList[i];
            const moverColor = temp.turn;
            const legal = temp.getAllLegalMoves(moverColor);
            const san = temp.getSAN(m, legal);
            const beforeAnalysis = engine.analyzeAllMoves(temp, 2);
            const best = beforeAnalysis.bestMove;
            const bestScore = best ? best.score : 0;
            const bestKey = best ? \`\${best.fromR},\${best.fromC},\${best.toR},\${best.toC},\${best.promotion || ''}\` : '';
            const moveKey = \`\${m.fromR},\${m.fromC},\${m.toR},\${m.toC},\${m.promotion || ''}\`;
            const isBest = !!(best && bestKey === moveKey);

            temp.applyMoveRaw(m);
            const afterScore = engine.evaluateStaticWhite(temp);
            const givingCheck = temp.isInCheck(temp.turn);
            positions.push(temp.cloneState());
            validMoves.push({ ...m, san, bestSan: best ? best.san : null, bestScore, afterScore });

            const cpLoss = moverColor === 'w' ? Math.max(0, bestScore - afterScore) : Math.max(0, afterScore - bestScore);
            const bookEligible = i < 12 && BOOK_SANS.has(san.replace(/[+#!?]/g, '')) && cpLoss <= 90;
            const missedMateOrHuge = !isBest && best && best.score >= 900 && cpLoss >= 250;

            const cls = classifyChessComStyle({
                cpLoss, isBest, captured: !!m.captured, givingCheck, bookEligible, missedMateOrHuge
            });
            cls.cpLoss = cpLoss;
            cls.evalCp = afterScore;
            classifications.push(cls);

            if (moverColor === 'w') { wCpLossSum += Math.min(500, cpLoss); wCount++; }
            else { bCpLossSum += Math.min(500, cpLoss); bCount++; }
        }

        reviewState.moves = validMoves;
        reviewState.positions = positions;
        reviewState.classifications = classifications;
        reviewState.plyIndex = 0;
        reviewState.whiteAcc = wCount > 0 ? Math.max(20, Math.round(100 - (wCpLossSum / wCount) * 0.2)) : 100;
        reviewState.blackAcc = bCount > 0 ? Math.max(20, Math.round(100 - (bCpLossSum / bCount) * 0.2)) : 100;
        reviewState.evalCp = 0;

        setReviewAccuracyUI(reviewState.whiteAcc, reviewState.blackAcc);
        renderReviewSummaryPills();
        renderReviewPlyList();
        renderReviewBoard();
    }

    function renderReviewSummaryPills() {
        const order = [
            ['!!', 'Brilliant', 'cls-brilliant'],
            ['!', 'Great', 'cls-great'],
            ['★', 'Best', 'cls-best'],
            ['✦', 'Excellent', 'cls-excellent'],
            ['✓', 'Good', 'cls-good'],
            ['📖', 'Book', 'cls-book'],
            ['?!', 'Inaccuracy', 'cls-inaccuracy'],
            ['?', 'Mistake', 'cls-mistake'],
            ['??', 'Blunder', 'cls-blunder'],
            ['✕', 'Missed', 'cls-missed']
        ];
        const counts = Object.fromEntries(order.map(([c]) => [c, 0]));
        reviewState.classifications.forEach(c => { if (counts[c.code] !== undefined) counts[c.code]++; });
        document.getElementById('review-summary-pills').innerHTML = order.map(([code, label, cls]) =>
            \`<span class="oz-class-pill \${cls}">\${code} \${label} \${counts[code]}</span>\`
        ).join('');
    }

    function renderReviewPlyList() {
        const listEl = document.getElementById('review-ply-list');
        listEl.innerHTML = '';
        reviewState.moves.forEach((m, idx) => {
            const cls = reviewState.classifications[idx];
            const btn = document.createElement('button');
            const active = reviewState.plyIndex === idx + 1;
            const moveNo = Math.floor(idx / 2) + 1;
            const prefix = idx % 2 === 0 ? \`\${moveNo}.\` : \`\${moveNo}...\`;
            btn.className = \`px-2 py-1 rounded-lg font-mono text-[10px] font-bold flex items-center gap-1 border \${
                active ? 'bg-[#14171a] text-white border-[#14171a]' : 'bg-white border-[#e5dfd3]'
            }\`;
            btn.innerHTML = \`<span>\${prefix} \${m.san}</span><span class="review-glyph \${cls.badgeClass}">\${cls.code}</span>\`;
            btn.addEventListener('click', () => {
                reviewState.plyIndex = idx + 1;
                renderReviewBoard();
                renderReviewPlyList();
            });
            listEl.appendChild(btn);
        });
    }

    function updateReviewEvalBar(cp) {
        const clamped = Math.max(-800, Math.min(800, cp || 0));
        const pct = 50 + (clamped / 800) * 50;
        const el = document.getElementById('review-eval-white');
        if (el) el.style.height = \`\${pct}%\`;
        const txt = document.getElementById('review-eval-text');
        if (txt) {
            const pawns = (clamped / 100);
            txt.textContent = (pawns > 0 ? '+' : '') + pawns.toFixed(1);
        }
    }

    function renderReviewBoard() {
        const boardEl = document.getElementById('review-board');
        const svgEl = document.getElementById('review-arrow-overlay');
        boardEl.innerHTML = '';
        svgEl.innerHTML = '';

        const pos = reviewState.positions[reviewState.plyIndex] || reviewState.positions[0];
        const moveObj = reviewState.plyIndex > 0 ? reviewState.moves[reviewState.plyIndex - 1] : null;
        const clsObj = reviewState.plyIndex > 0 ? reviewState.classifications[reviewState.plyIndex - 1] : null;

        for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
                const isLight = (r + c) % 2 === 0, piece = pos.board[r][c];
                const sq = document.createElement('div');
                sq.className = \`square-cell relative flex items-center justify-center \${isLight ? 'sq-light' : 'sq-dark'}\`;
                if (moveObj && ((moveObj.fromR === r && moveObj.fromC === c) || (moveObj.toR === r && moveObj.toC === c))) sq.classList.add('sq-last-move');
                if (piece) {
                    const pWrap = document.createElement('div');
                    pWrap.className = 'w-full h-full flex items-center justify-center z-10';
                    pWrap.innerHTML = PIECE_SVGS[piece];
                    sq.appendChild(pWrap);
                }
                if (moveObj && clsObj && moveObj.toR === r && moveObj.toC === c) {
                    const badge = document.createElement('span');
                    badge.className = \`review-sq-badge absolute -top-1 -right-1 review-glyph \${clsObj.badgeClass}\`;
                    badge.textContent = clsObj.code;
                    sq.appendChild(badge);
                }
                boardEl.appendChild(sq);
            }
        }

        if (moveObj) {
            const x1 = moveObj.fromC * 100 + 50, y1 = moveObj.fromR * 100 + 50, x2 = moveObj.toC * 100 + 50, y2 = moveObj.toR * 100 + 50;
            svgEl.innerHTML = \`<defs><marker id="revArrow" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><polygon points="0 0, 7 3.5, 0 7" fill="\${clsObj ? clsObj.color : '#1d4d3a'}"/></marker></defs>
                <line x1="\${x1}" y1="\${y1}" x2="\${x2}" y2="\${y2}" stroke="\${clsObj ? clsObj.color : '#1d4d3a'}" stroke-width="12" stroke-linecap="round" opacity="0.85" marker-end="url(#revArrow)"/>\`;
        }

        const bestLine = document.getElementById('review-best-line');
        if (moveObj && clsObj) {
            document.getElementById('review-move-badge').className = \`review-glyph \${clsObj.badgeClass}\`;
            document.getElementById('review-move-badge').textContent = clsObj.code;
            document.getElementById('review-move-san').textContent = \`\${moveObj.san} · \${clsObj.label}\`;
            document.getElementById('review-move-comment').textContent = clsObj.comment;
            updateReviewEvalBar(moveObj.afterScore || 0);
            if (bestLine) {
                if (moveObj.bestSan && clsObj.label !== 'Best' && clsObj.label !== 'Book') {
                    bestLine.classList.remove('hidden');
                    bestLine.textContent = \`Best was \${moveObj.bestSan}\`;
                } else {
                    bestLine.classList.add('hidden');
                    bestLine.textContent = '';
                }
            }
        } else {
            document.getElementById('review-move-badge').className = 'review-glyph cls-best';
            document.getElementById('review-move-badge').textContent = '★';
            document.getElementById('review-move-san').textContent = reviewState.moves.length ? 'Starting position' : 'Select or fetch a game';
            document.getElementById('review-move-comment').textContent = 'Move through the game to rate each move — Book, Best, Brilliant, Blunder.';
            updateReviewEvalBar(0);
            if (bestLine) { bestLine.classList.add('hidden'); bestLine.textContent = ''; }
        }
    }

    function stopReviewPlayback() {
        reviewState.playing = false;
        if (reviewState.playTimer) { clearInterval(reviewState.playTimer); reviewState.playTimer = null; }
        const btn = document.getElementById('btn-rev-play');
        if (btn) btn.textContent = '▶';
    }

    function toggleReviewPlayback() {
        if (reviewState.playing) { stopReviewPlayback(); return; }
        if (!reviewState.moves.length) { showToast('Load a game first'); return; }
        reviewState.playing = true;
        const btn = document.getElementById('btn-rev-play');
        if (btn) btn.textContent = '❚❚';
        reviewState.playTimer = setInterval(() => {
            if (reviewState.plyIndex >= reviewState.moves.length) { stopReviewPlayback(); return; }
            reviewState.plyIndex++;
            renderReviewBoard();
            renderReviewPlyList();
        }, 900);
    }

`;

text = text.slice(0, oldReviewFnStart) + newReviewJs + text.slice(oldReviewFnEnd);

// Wire new home/review controls in bindEvents
text = replaceOnce(
  text,
  `        document.getElementById('btn-rev-prev').addEventListener('click', () => { if (reviewState.plyIndex > 0) { reviewState.plyIndex--; renderReviewBoard(); renderReviewPlyList(); } });
        document.getElementById('btn-rev-next').addEventListener('click', () => { if (reviewState.plyIndex < reviewState.moves.length) { reviewState.plyIndex++; renderReviewBoard(); renderReviewPlyList(); } });`,
  `        document.getElementById('btn-rev-prev').addEventListener('click', () => { stopReviewPlayback(); if (reviewState.plyIndex > 0) { reviewState.plyIndex--; renderReviewBoard(); renderReviewPlyList(); } });
        document.getElementById('btn-rev-next').addEventListener('click', () => { stopReviewPlayback(); if (reviewState.plyIndex < reviewState.moves.length) { reviewState.plyIndex++; renderReviewBoard(); renderReviewPlyList(); } });
        const revStart = document.getElementById('btn-rev-start');
        const revEnd = document.getElementById('btn-rev-end');
        const revPlay = document.getElementById('btn-rev-play');
        const revWalk = document.getElementById('btn-review-start-walk');
        if (revStart) revStart.addEventListener('click', () => { stopReviewPlayback(); reviewState.plyIndex = 0; renderReviewBoard(); renderReviewPlyList(); });
        if (revEnd) revEnd.addEventListener('click', () => { stopReviewPlayback(); reviewState.plyIndex = reviewState.moves.length; renderReviewBoard(); renderReviewPlyList(); });
        if (revPlay) revPlay.addEventListener('click', toggleReviewPlayback);
        if (revWalk) revWalk.addEventListener('click', () => { stopReviewPlayback(); reviewState.plyIndex = 0; renderReviewBoard(); renderReviewPlyList(); toggleReviewPlayback(); });

        document.querySelectorAll('[data-home-action]').forEach(btn => {
            btn.addEventListener('click', () => {
                const action = btn.getAttribute('data-home-action');
                if (action === 'leaderboard' || action === 'daily') switchScreen('puzzles');
                else if (action === 'analysis-deep' || action === 'blindfold') switchScreen('engine');
                else if (action === 'coach-mia') switchScreen('coaches');
                else if (action === 'import-review') switchScreen('review');
            });
        });
        const homeArchive = document.getElementById('btn-home-open-archive');
        if (homeArchive) homeArchive.addEventListener('click', () => switchScreen('history'));
        const homeTools = document.getElementById('btn-home-tools');
        if (homeTools) homeTools.addEventListener('click', openToolSearchModal);
        const homeTheme = document.getElementById('btn-home-theme');
        if (homeTheme) homeTheme.addEventListener('click', () => document.getElementById('btn-theme').click());
        const homeShield = document.getElementById('btn-home-shield');
        if (homeShield) homeShield.addEventListener('click', () => document.getElementById('privacy-policy-modal')?.classList.remove('hidden'));`,
  'review controls bind'
);

// Default light cream theme color on toggle
text = text.replace(
  `document.querySelector('meta[name="theme-color"]').setAttribute('content', isDark ? '#090d16' : '#f1f5f9');`,
  `document.querySelector('meta[name="theme-color"]').setAttribute('content', isDark ? '#0c1017' : '#f5f2e9');`
);

// Ensure app starts on home if switchScreen supports it — leave existing default

fs.writeFileSync(p, text);
console.log('Patched index.html successfully');
