/**
 * OZS Chess Core: SVG Artwork, Web Audio, Complete FIDE Rules,
 * Alpha-Beta Fallback Engine, and Stockfish 19 WASM Worker Wrapper.
 */

const PIECE_SVGS = {
    wK: `<svg viewBox="0 0 45 45" class="piece-svg"><g fill="none" fill-rule="evenodd" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5" stroke-linejoin="miter"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="#fff" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z" fill="#fff"/><path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0"/></g></svg>`,
    wQ: `<svg viewBox="0 0 45 45" class="piece-svg"><g fill="#fff" fill-rule="evenodd" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM24.5 7.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM41 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM16 8.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM33 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0z"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12z" stroke-linecap="butt"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z" stroke-linecap="butt"/><path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none"/></g></svg>`,
    wR: `<svg viewBox="0 0 45 45" class="piece-svg"><g fill="#fff" fill-rule="evenodd" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5" stroke-linecap="butt"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5H14V17" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/><path d="M11 14h23" fill="none" stroke-linejoin="miter"/></g></svg>`,
    wB: `<svg viewBox="0 0 45 45" class="piece-svg"><g fill="none" fill-rule="evenodd" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><g fill="#fff" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z"/></g><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" stroke-linejoin="miter"/></g></svg>`,
    wN: `<svg viewBox="0 0 45 45" class="piece-svg"><g fill="none" fill-rule="evenodd" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="#fff"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3" fill="#fff"/><path d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0z" fill="#0f172a"/><path d="M14.933 15.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5z" fill="#0f172a"/></g></svg>`,
    wP: `<svg viewBox="0 0 45 45" class="piece-svg"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#fff" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    bK: `<svg viewBox="0 0 45 45" class="piece-svg"><g fill="none" fill-rule="evenodd" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6" stroke-linejoin="miter"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="#1e293b" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z" fill="#1e293b"/><path d="M20 8h5" stroke-linejoin="miter"/><path d="M32 29.5s8.5-4 6.03-9.65C34.15 14 25 18 22.5 24.5l.01 2.1-.01-2.1C20 18 9.906 14 6.997 19.85c-2.497 5.65 4.853 9 4.853 9" stroke="#e2e8f0"/><path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0" stroke="#e2e8f0"/></g></svg>`,
    bQ: `<svg viewBox="0 0 45 45" class="piece-svg"><g fill="#1e293b" fill-rule="evenodd" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><g stroke="none"><circle cx="6" cy="12" r="2.75"/><circle cx="14" cy="9" r="2.75"/><circle cx="22.5" cy="8" r="2.75"/><circle cx="31" cy="9" r="2.75"/><circle cx="39" cy="12" r="2.75"/></g><path d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z" stroke-linecap="butt"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z" stroke-linecap="butt"/><path d="M11 38.5a35 35 1 0 0 23 0" fill="none" stroke-linecap="butt"/><path d="M11 29a35 35 1 0 1 23 0M12.5 31.5h20M11.5 34.5a35 35 1 0 0 22 0M10.5 37.5a35 35 1 0 0 24 0" fill="none" stroke="#e2e8f0"/></g></svg>`,
    bR: `<svg viewBox="0 0 45 45" class="piece-svg"><g fill="#1e293b" fill-rule="evenodd" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12.5 32l1.5-2.5h17l1.5 2.5h-20zM12 36v-4h21v4H12z" stroke-linecap="butt"/><path d="M14 29.5v-13h17v13H14z" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M14 16.5L11 14h23l-3 2.5H14zM11 14V9h4v2h5V9h5v2h5V9h4v5H11z" stroke-linecap="butt"/><path d="M12 35.5h21M13 31.5h19M14 29.5h17M14 16.5h17M11 14h23" fill="none" stroke="#e2e8f0" stroke-width="1" stroke-linejoin="miter"/></g></svg>`,
    bB: `<svg viewBox="0 0 45 45" class="piece-svg"><g fill="none" fill-rule="evenodd" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><g fill="#1e293b" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z"/></g><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" stroke="#e2e8f0" stroke-linejoin="miter"/></g></svg>`,
    bN: `<svg viewBox="0 0 45 45" class="piece-svg"><g fill="none" fill-rule="evenodd" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="#1e293b"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3" fill="#1e293b"/><path d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0z" fill="#e2e8f0" stroke="#e2e8f0"/><path d="M14.933 15.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5z" fill="#e2e8f0" stroke="#e2e8f0"/><path d="M24.55 10.4l-.45 1.45.5.15c3.15 1 5.65 2.49 7.9 6.75S35.75 29.06 35.25 39l-.05.5h2.25l.05-.5c.5-10.06-.88-16.85-3.25-21.34-2.37-4.49-5.79-6.64-9.19-7.16l-.51-.1z" fill="#e2e8f0" stroke="none"/></g></svg>`,
    bP: `<svg viewBox="0 0 45 45" class="piece-svg"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#1e293b" stroke="#0f172a" stroke-width="1.6" stroke-linecap="round"/></svg>`
};

let soundEnabled = true;
let audioCtx = null;
let glideDurationMs = 70;
let rippleEnabled = true;

function playSound(type) {
    if (!soundEnabled || typeof window === 'undefined') return;
    try {
        const AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtor) return;
        if (!audioCtx) audioCtx = new AudioCtor();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const filter = audioCtx.createBiquadFilter();
        const gain = audioCtx.createGain();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1400, now);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);
        if (type === 'move') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(240, now);
            osc.frequency.exponentialRampToValueAtTime(125, now + 0.1);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.linearRampToValueAtTime(0.11, now + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
            osc.start(now); osc.stop(now + 0.11);
        } else if (type === 'capture') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(190, now);
            osc.frequency.exponentialRampToValueAtTime(82, now + 0.14);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.linearRampToValueAtTime(0.13, now + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
            osc.start(now); osc.stop(now + 0.15);
        } else if (type === 'check') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(480, now);
            osc.frequency.exponentialRampToValueAtTime(620, now + 0.17);
            gain.gain.setValueAtTime(0.11, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
            osc.start(now); osc.stop(now + 0.22);
        } else if (type === 'success') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(440, now);
            osc.frequency.setValueAtTime(554.37, now + 0.09);
            osc.frequency.setValueAtTime(659.25, now + 0.18);
            gain.gain.setValueAtTime(0.12, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
            osc.start(now); osc.stop(now + 0.36);
        } else {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(165, now);
            osc.frequency.exponentialRampToValueAtTime(115, now + 0.17);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
            osc.start(now); osc.stop(now + 0.18);
        }
    } catch {}
}

function animatePieceGlide(boardEl, pieceCode, fromR, fromC, toR, toC, isFlipped = false) {
    if (!boardEl || glideDurationMs <= 0 || !PIECE_SVGS[pieceCode]) return;
    const rect = boardEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const vFromR = isFlipped ? 7 - fromR : fromR;
    const vFromC = isFlipped ? 7 - fromC : fromC;
    const vToR = isFlipped ? 7 - toR : toR;
    const vToC = isFlipped ? 7 - toC : toC;
    const cellW = rect.width / 8, cellH = rect.height / 8;
    const flyer = document.createElement('div');
    flyer.className = 'gliding-piece';
    flyer.style.width = `${cellW}px`;
    flyer.style.height = `${cellH}px`;
    flyer.style.left = `${rect.left + vFromC * cellW + cellW / 2}px`;
    flyer.style.top = `${rect.top + vFromR * cellH + cellH / 2}px`;
    flyer.style.transition = `left ${glideDurationMs}ms cubic-bezier(0.22, 1, 0.36, 1), top ${glideDurationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`;
    flyer.innerHTML = PIECE_SVGS[pieceCode];
    document.body.appendChild(flyer);
    requestAnimationFrame(() => {
        flyer.style.left = `${rect.left + vToC * cellW + cellW / 2}px`;
        flyer.style.top = `${rect.top + vToR * cellH + cellH / 2}px`;
    });
    setTimeout(() => flyer.remove(), glideDurationMs + 40);
}

function spawnMoveRipple(boardEl, toR, toC, isFlipped = false) {
    if (!rippleEnabled || !boardEl) return;
    const vR = isFlipped ? 7 - toR : toR;
    const vC = isFlipped ? 7 - toC : toC;
    const cell = boardEl.children[vR * 8 + vC];
    if (!cell) return;
    const ripple = document.createElement('div');
    ripple.className = 'move-ripple';
    cell.appendChild(ripple);
    setTimeout(() => ripple.remove(), 480);
}

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const PIECE_VALUES = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 20000 };

function sqToCoord(sq) {
    return { r: 8 - parseInt(sq[1], 10), c: FILES.indexOf(sq[0]) };
}
function coordToSq(r, c) {
    return `${FILES[c]}${8 - r}`;
}
function moveToUci(move) {
    return `${coordToSq(move.fromR, move.fromC)}${coordToSq(move.toR, move.toC)}${move.promotion ? move.promotion.toLowerCase() : ''}`;
}
function uciToMove(uci, legalMoves) {
    if (!uci || uci.length < 4) return null;
    const from = sqToCoord(uci.slice(0, 2)), to = sqToCoord(uci.slice(2, 4));
    const promotion = uci[4] ? uci[4].toUpperCase() : null;
    return legalMoves.find(m => m.fromR === from.r && m.fromC === from.c && m.toR === to.r && m.toC === to.c && (m.promotion || null) === promotion) || null;
}

class ChessGame {
    constructor(fen = null) {
        if (fen) this.loadFEN(fen);
        else this.reset();
    }

    reset() {
        this.board = [
            ['bR', 'bN', 'bB', 'bQ', 'bK', 'bB', 'bN', 'bR'],
            ['bP', 'bP', 'bP', 'bP', 'bP', 'bP', 'bP', 'bP'],
            [null, null, null, null, null, null, null, null],
            [null, null, null, null, null, null, null, null],
            [null, null, null, null, null, null, null, null],
            [null, null, null, null, null, null, null, null],
            ['wP', 'wP', 'wP', 'wP', 'wP', 'wP', 'wP', 'wP'],
            ['wR', 'wN', 'wB', 'wQ', 'wK', 'wB', 'wN', 'wR']
        ];
        this.turn = 'w';
        this.castling = { wK: true, wQ: true, bK: true, bQ: true };
        this.enPassant = null;
        this.halfMoveClock = 0;
        this.fullMoveNumber = 1;
        this.history = [];
        this.redoStack = [];
        this.positionCounts = {};
        this.recordPosition();
    }

    inBounds(r, c) { return r >= 0 && r < 8 && c >= 0 && c < 8; }

    cloneState() {
        return {
            board: this.board.map(row => [...row]),
            turn: this.turn,
            castling: { ...this.castling },
            enPassant: this.enPassant ? { ...this.enPassant } : null,
            halfMoveClock: this.halfMoveClock,
            fullMoveNumber: this.fullMoveNumber
        };
    }

    restoreState(st) {
        this.board = st.board.map(row => [...row]);
        this.turn = st.turn;
        this.castling = { ...st.castling };
        this.enPassant = st.enPassant ? { ...st.enPassant } : null;
        this.halfMoveClock = st.halfMoveClock;
        this.fullMoveNumber = st.fullMoveNumber;
    }

    getPositionKey() {
        const rows = this.board.map(r => r.map(p => p || '..').join('')).join('/');
        const c = `${this.castling.wK ? 'K' : ''}${this.castling.wQ ? 'Q' : ''}${this.castling.bK ? 'k' : ''}${this.castling.bQ ? 'q' : ''}`;
        const ep = this.enPassant ? `${this.enPassant.r},${this.enPassant.c}` : '-';
        return `${rows}|${this.turn}|${c}|${ep}`;
    }

    recordPosition() {
        const key = this.getPositionKey();
        this.positionCounts[key] = (this.positionCounts[key] || 0) + 1;
    }

    findKing(color) {
        const target = `${color}K`;
        for (let r = 0; r < 8; r++) {
            for (let c = 0; c < 8; c++) {
                if (this.board[r][c] === target) return { r, c };
            }
        }
        return null;
    }

    isSquareAttacked(r, c, attackerColor) {
        const pawnDir = attackerColor === 'w' ? 1 : -1;
        for (const dc of [-1, 1]) {
            const pr = r + pawnDir, pc = c + dc;
            if (this.inBounds(pr, pc) && this.board[pr][pc] === `${attackerColor}P`) return true;
        }
        const knightOffsets = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
        for (const [dr, dc] of knightOffsets) {
            const nr = r + dr, nc = c + dc;
            if (this.inBounds(nr, nc) && this.board[nr][nc] === `${attackerColor}N`) return true;
        }
        for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
                if (dr === 0 && dc === 0) continue;
                const kr = r + dr, kc = c + dc;
                if (this.inBounds(kr, kc) && this.board[kr][kc] === `${attackerColor}K`) return true;
            }
        }
        for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) {
            let cr = r + dr, cc = c + dc;
            while (this.inBounds(cr, cc)) {
                const p = this.board[cr][cc];
                if (p) { if (p[0] === attackerColor && (p[1] === 'R' || p[1] === 'Q')) return true; break; }
                cr += dr; cc += dc;
            }
        }
        for (const [dr, dc] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) {
            let cr = r + dr, cc = c + dc;
            while (this.inBounds(cr, cc)) {
                const p = this.board[cr][cc];
                if (p) { if (p[0] === attackerColor && (p[1] === 'B' || p[1] === 'Q')) return true; break; }
                cr += dr; cc += dc;
            }
        }
        return false;
    }

    isInCheck(color) {
        const kingPos = this.findKing(color);
        return kingPos ? this.isSquareAttacked(kingPos.r, kingPos.c, color === 'w' ? 'b' : 'w') : false;
    }

    getPseudoLegalMovesForSquare(r, c) {
        const piece = this.board[r][c];
        if (!piece) return [];
        const color = piece[0], type = piece[1], enemy = color === 'w' ? 'b' : 'w';
        const moves = [];
        if (type === 'P') {
            const dir = color === 'w' ? -1 : 1, startRow = color === 'w' ? 6 : 1, promoRow = color === 'w' ? 0 : 7, r1 = r + dir;
            if (this.inBounds(r1, c) && !this.board[r1][c]) {
                if (r1 === promoRow) {
                    for (const pType of ['Q', 'R', 'B', 'N']) moves.push({ fromR: r, fromC: c, toR: r1, toC: c, piece, promotion: pType });
                } else {
                    moves.push({ fromR: r, fromC: c, toR: r1, toC: c, piece });
                    const r2 = r + dir * 2;
                    if (r === startRow && !this.board[r2][c]) moves.push({ fromR: r, fromC: c, toR: r2, toC: c, piece, isDoublePawn: true });
                }
            }
            for (const dc of [-1, 1]) {
                const tc = c + dc;
                if (!this.inBounds(r1, tc)) continue;
                const target = this.board[r1][tc];
                if (target && target[0] === enemy) {
                    if (r1 === promoRow) {
                        for (const pType of ['Q', 'R', 'B', 'N']) moves.push({ fromR: r, fromC: c, toR: r1, toC: tc, piece, captured: target, promotion: pType });
                    } else moves.push({ fromR: r, fromC: c, toR: r1, toC: tc, piece, captured: target });
                } else if (this.enPassant && this.enPassant.r === r1 && this.enPassant.c === tc) {
                    moves.push({ fromR: r, fromC: c, toR: r1, toC: tc, piece, captured: `${enemy}P`, isEnPassant: true });
                }
            }
        } else if (type === 'N') {
            for (const [dr, dc] of [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]]) {
                const tr = r + dr, tc = c + dc;
                if (!this.inBounds(tr, tc)) continue;
                const target = this.board[tr][tc];
                if (!target || target[0] === enemy) moves.push({ fromR: r, fromC: c, toR: tr, toC: tc, piece, captured: target || null });
            }
        } else if (type === 'B' || type === 'R' || type === 'Q') {
            const dirs = [];
            if (type === 'B' || type === 'Q') dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
            if (type === 'R' || type === 'Q') dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]);
            for (const [dr, dc] of dirs) {
                let tr = r + dr, tc = c + dc;
                while (this.inBounds(tr, tc)) {
                    const target = this.board[tr][tc];
                    if (!target) moves.push({ fromR: r, fromC: c, toR: tr, toC: tc, piece });
                    else { if (target[0] === enemy) moves.push({ fromR: r, fromC: c, toR: tr, toC: tc, piece, captured: target }); break; }
                    tr += dr; tc += dc;
                }
            }
        } else if (type === 'K') {
            for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
                if (dr === 0 && dc === 0) continue;
                const tr = r + dr, tc = c + dc;
                if (!this.inBounds(tr, tc)) continue;
                const target = this.board[tr][tc];
                if (!target || target[0] === enemy) moves.push({ fromR: r, fromC: c, toR: tr, toC: tc, piece, captured: target || null });
            }
            const homeRow = color === 'w' ? 7 : 0;
            if (r === homeRow && c === 4 && !this.isInCheck(color)) {
                if (this.castling[`${color}K`] && !this.board[homeRow][5] && !this.board[homeRow][6] &&
                    this.board[homeRow][7] === `${color}R` && !this.isSquareAttacked(homeRow, 5, enemy) && !this.isSquareAttacked(homeRow, 6, enemy)) {
                    moves.push({ fromR: homeRow, fromC: 4, toR: homeRow, toC: 6, piece, isCastling: 'K' });
                }
                if (this.castling[`${color}Q`] && !this.board[homeRow][3] && !this.board[homeRow][2] && !this.board[homeRow][1] &&
                    this.board[homeRow][0] === `${color}R` && !this.isSquareAttacked(homeRow, 3, enemy) && !this.isSquareAttacked(homeRow, 2, enemy)) {
                    moves.push({ fromR: homeRow, fromC: 4, toR: homeRow, toC: 2, piece, isCastling: 'Q' });
                }
            }
        }
        return moves;
    }

    applyMoveRaw(move) {
        const { fromR, fromC, toR, toC, piece, promotion, isEnPassant, isCastling, isDoublePawn } = move;
        const color = piece[0];
        this.board[toR][toC] = promotion ? `${color}${promotion}` : piece;
        this.board[fromR][fromC] = null;
        if (isEnPassant) this.board[fromR][toC] = null;
        if (isCastling === 'K') { this.board[fromR][5] = `${color}R`; this.board[fromR][7] = null; }
        else if (isCastling === 'Q') { this.board[fromR][3] = `${color}R`; this.board[fromR][0] = null; }
        if (piece === 'wK') { this.castling.wK = false; this.castling.wQ = false; }
        if (piece === 'bK') { this.castling.bK = false; this.castling.bQ = false; }
        if ((fromR === 7 && fromC === 0) || (toR === 7 && toC === 0)) this.castling.wQ = false;
        if ((fromR === 7 && fromC === 7) || (toR === 7 && toC === 7)) this.castling.wK = false;
        if ((fromR === 0 && fromC === 0) || (toR === 0 && toC === 0)) this.castling.bQ = false;
        if ((fromR === 0 && fromC === 7) || (toR === 0 && toC === 7)) this.castling.bK = false;
        this.enPassant = isDoublePawn ? { r: (fromR + toR) / 2, c: fromC } : null;
        this.turn = color === 'w' ? 'b' : 'w';
    }

    getLegalMovesForSquare(r, c) {
        const piece = this.board[r][c];
        if (!piece || piece[0] !== this.turn) return [];
        const legal = [];
        for (const move of this.getPseudoLegalMovesForSquare(r, c)) {
            const snap = this.cloneState();
            this.applyMoveRaw(move);
            if (!this.isInCheck(piece[0])) legal.push(move);
            this.restoreState(snap);
        }
        return legal;
    }

    getAllLegalMoves(color = this.turn) {
        const all = [];
        for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
            if (this.board[r][c] && this.board[r][c][0] === color) {
                for (const move of this.getPseudoLegalMovesForSquare(r, c)) {
                    const snap = this.cloneState();
                    this.applyMoveRaw(move);
                    if (!this.isInCheck(color)) all.push(move);
                    this.restoreState(snap);
                }
            }
        }
        return all;
    }

    getSAN(move, allLegalMoves = this.getAllLegalMoves(this.turn)) {
        if (move.isCastling === 'K') return 'O-O';
        if (move.isCastling === 'Q') return 'O-O-O';
        const type = move.piece[1], dest = `${FILES[move.toC]}${8 - move.toR}`;
        let san = '';
        if (type === 'P') {
            if (move.captured) san += `${FILES[move.fromC]}x`;
            san += dest;
            if (move.promotion) san += `=${move.promotion}`;
        } else {
            san += type;
            const ambiguous = allLegalMoves.filter(m =>
                m.piece === move.piece && m.toR === move.toR && m.toC === move.toC &&
                (m.fromR !== move.fromR || m.fromC !== move.fromC)
            );
            if (ambiguous.length > 0) {
                if (!ambiguous.some(m => m.fromC === move.fromC)) san += FILES[move.fromC];
                else if (!ambiguous.some(m => m.fromR === move.fromR)) san += `${8 - move.fromR}`;
                else san += `${FILES[move.fromC]}${8 - move.fromR}`;
            }
            if (move.captured) san += 'x';
            san += dest;
        }
        const snap = this.cloneState();
        this.applyMoveRaw(move);
        const oppMoves = this.getAllLegalMoves(this.turn);
        if (this.isInCheck(this.turn)) san += oppMoves.length === 0 ? '#' : '+';
        this.restoreState(snap);
        return san;
    }

    makeMove(move, clearRedo = true) {
        const allLegal = this.getAllLegalMoves(this.turn);
        const san = this.getSAN(move, allLegal);
        const prevState = this.cloneState();
        this.applyMoveRaw(move);
        if (move.piece[1] === 'P' || move.captured) this.halfMoveClock = 0;
        else this.halfMoveClock++;
        if (move.piece[0] === 'b') this.fullMoveNumber++;
        this.history.push({ move, san, uci: moveToUci(move), prevState });
        if (clearRedo) this.redoStack = [];
        this.recordPosition();
        return san;
    }

    undoMove() {
        if (this.history.length === 0) return false;
        const key = this.getPositionKey();
        if (this.positionCounts[key]) this.positionCounts[key]--;
        const last = this.history.pop();
        this.redoStack.push(last);
        this.restoreState(last.prevState);
        return true;
    }

    redoMove() {
        if (this.redoStack.length === 0) return false;
        const next = this.redoStack.pop();
        this.makeMove(next.move, false);
        return true;
    }

    getGameStatus() {
        const legal = this.getAllLegalMoves(this.turn);
        const inCheck = this.isInCheck(this.turn);
        if (legal.length === 0) {
            return inCheck
                ? { over: true, reason: 'checkmate', winner: this.turn === 'w' ? 'Black' : 'White' }
                : { over: true, reason: 'stalemate', winner: null };
        }
        if (this.halfMoveClock >= 100) return { over: true, reason: '50-move rule', winner: null };
        if ((this.positionCounts[this.getPositionKey()] || 0) >= 3) return { over: true, reason: 'Threefold repetition', winner: null };
        if (this.isInsufficientMaterial()) return { over: true, reason: 'Insufficient material', winner: null };
        return { over: false, inCheck };
    }

    isInsufficientMaterial() {
        const pieces = [];
        for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
            const p = this.board[r][c];
            if (p && p[1] !== 'K') pieces.push(p);
        }
        if (pieces.length === 0) return true;
        if (pieces.length === 1 && (pieces[0][1] === 'B' || pieces[0][1] === 'N')) return true;
        return false;
    }

    getMaterialStats() {
        const capturedByWhite = [], capturedByBlack = [];
        let wMat = 0, bMat = 0;
        const startCounts = { P: 8, N: 2, B: 2, R: 2, Q: 1 };
        const curW = { P: 0, N: 0, B: 0, R: 0, Q: 0 }, curB = { P: 0, N: 0, B: 0, R: 0, Q: 0 };
        for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
            const p = this.board[r][c];
            if (!p || p[1] === 'K') continue;
            if (p[0] === 'w') { wMat += PIECE_VALUES[p[1]]; curW[p[1]]++; }
            else { bMat += PIECE_VALUES[p[1]]; curB[p[1]]++; }
        }
        for (const t of ['Q', 'R', 'B', 'N', 'P']) {
            for (let i = 0; i < Math.max(0, startCounts[t] - curB[t]); i++) capturedByWhite.push(`b${t}`);
            for (let i = 0; i < Math.max(0, startCounts[t] - curW[t]); i++) capturedByBlack.push(`w${t}`);
        }
        return { capturedByWhite, capturedByBlack, diff: Math.round((wMat - bMat) / 100) };
    }

    getFEN() {
        const rows = [];
        for (let r = 0; r < 8; r++) {
            let empty = 0, rowStr = '';
            for (let c = 0; c < 8; c++) {
                const p = this.board[r][c];
                if (!p) empty++;
                else { if (empty > 0) { rowStr += empty; empty = 0; } rowStr += p[0] === 'w' ? p[1] : p[1].toLowerCase(); }
            }
            if (empty > 0) rowStr += empty;
            rows.push(rowStr);
        }
        const cStr = `${this.castling.wK ? 'K' : ''}${this.castling.wQ ? 'Q' : ''}${this.castling.bK ? 'k' : ''}${this.castling.bQ ? 'q' : ''}` || '-';
        const epStr = this.enPassant ? `${FILES[this.enPassant.c]}${8 - this.enPassant.r}` : '-';
        return `${rows.join('/')} ${this.turn} ${cStr} ${epStr} ${this.halfMoveClock} ${this.fullMoveNumber}`;
    }

    loadFEN(fen) {
        try {
            const parts = fen.trim().split(/\s+/);
            const rows = parts[0].split('/');
            if (rows.length !== 8) return false;
            const newBoard = Array.from({ length: 8 }, () => Array(8).fill(null));
            for (let r = 0; r < 8; r++) {
                let c = 0;
                for (const ch of rows[r]) {
                    if (/\d/.test(ch)) c += parseInt(ch, 10);
                    else {
                        const color = ch === ch.toUpperCase() ? 'w' : 'b', type = ch.toUpperCase();
                        if (!'PNBRQK'.includes(type) || c > 7) return false;
                        newBoard[r][c++] = `${color}${type}`;
                    }
                }
                if (c !== 8) return false;
            }
            this.board = newBoard;
            this.turn = parts[1] === 'b' ? 'b' : 'w';
            const cPart = parts[2] || '-';
            this.castling = { wK: cPart.includes('K'), wQ: cPart.includes('Q'), bK: cPart.includes('k'), bQ: cPart.includes('q') };
            const epPart = parts[3] || '-';
            this.enPassant = (epPart !== '-' && epPart.length === 2) ? { r: 8 - parseInt(epPart[1], 10), c: FILES.indexOf(epPart[0]) } : null;
            this.halfMoveClock = parseInt(parts[4], 10) || 0;
            this.fullMoveNumber = parseInt(parts[5], 10) || 1;
            this.history = [];
            this.redoStack = [];
            this.positionCounts = {};
            this.recordPosition();
            return true;
        } catch { return false; }
    }

    getPGN(title = 'OZS Chess Game') {
        const lines = [`[Event "${title}"]`, `[Site "OZS Chess Studio"]`, `[Date "${new Date().toISOString().slice(0, 10).replace(/-/g, '.')}"]`, ''];
        let moveText = '';
        for (let i = 0; i < this.history.length; i += 2) {
            moveText += `${Math.floor(i / 2) + 1}. ${this.history[i].san}${this.history[i + 1] ? ` ${this.history[i + 1].san}` : ''} `;
        }
        lines.push(moveText.trim() || '*');
        return lines.join('\n');
    }
}

function parsePGNToMoves(pgnText) {
    const cleaned = String(pgnText || '')
        .replace(/\{[^}]*\}/g, ' ')
        .replace(/\[[^\]]*\]/g, ' ')
        .replace(/\d+\.(\.\.)?/g, ' ')
        .replace(/(1-0|0-1|1\/2-1\/2|\*)\s*$/, '')
        .trim();
    const tokens = cleaned.split(/\s+/).filter(Boolean);
    const sim = new ChessGame(), moves = [];
    for (const tok of tokens) {
        const legal = sim.getAllLegalMoves(sim.turn);
        const normTok = tok.replace(/[+#!?]/g, '');
        const matched = legal.find(m => sim.getSAN(m, legal).replace(/[+#]/g, '') === normTok);
        if (!matched) break;
        sim.makeMove(matched);
        moves.push(matched);
    }
    return moves;
}

const PST = {
    P: [[0,0,0,0,0,0,0,0],[50,50,50,50,50,50,50,50],[10,10,20,30,30,20,10,10],[5,5,10,27,27,10,5,5],[0,0,0,24,24,0,0,0],[5,-5,-10,0,0,-10,-5,5],[5,10,10,-22,-22,10,10,5],[0,0,0,0,0,0,0,0]],
    N: [[-50,-40,-30,-30,-30,-30,-40,-50],[-40,-20,0,0,0,0,-20,-40],[-30,0,12,16,16,12,0,-30],[-30,5,16,22,22,16,5,-30],[-30,0,16,22,22,16,0,-30],[-30,5,12,16,16,12,5,-30],[-40,-20,0,5,5,0,-20,-40],[-50,-40,-30,-30,-30,-30,-40,-50]],
    B: [[-20,-10,-10,-10,-10,-10,-10,-20],[-10,0,0,0,0,0,0,-10],[-10,0,8,12,12,8,0,-10],[-10,6,6,12,12,6,6,-10],[-10,0,12,12,12,12,0,-10],[-10,10,10,10,10,10,10,-10],[-10,6,0,0,0,0,6,-10],[-20,-10,-10,-10,-10,-10,-10,-20]],
    R: [[0,0,0,0,0,0,0,0],[6,12,12,12,12,12,12,6],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[-5,0,0,0,0,0,0,-5],[0,0,0,6,6,0,0,0]],
    Q: [[-20,-10,-10,-5,-5,-10,-10,-20],[-10,0,0,0,0,0,0,-10],[-10,0,6,6,6,6,0,-10],[-5,0,6,6,6,6,0,-5],[0,0,6,6,6,6,0,-5],[-10,6,6,6,6,6,0,-10],[-10,0,6,0,0,0,0,-10],[-20,-10,-10,-5,-5,-10,-10,-20]],
    K: [[-30,-40,-40,-50,-50,-40,-40,-30],[-30,-40,-40,-50,-50,-40,-40,-30],[-30,-40,-40,-50,-50,-40,-40,-30],[-30,-40,-40,-50,-50,-40,-40,-30],[-20,-30,-30,-40,-40,-30,-30,-20],[-10,-20,-20,-20,-20,-20,-20,-10],[20,20,0,0,0,0,20,20],[20,30,10,0,0,10,30,20]]
};

function classifyEngineMove(cpLoss, index) {
    if (index === 0 || cpLoss <= 15) return ['Best', 'tag-best', '#16a34a'];
    if (cpLoss <= 45) return ['Excellent', 'tag-excellent', '#0d9488'];
    if (cpLoss <= 95) return ['Good', 'tag-good', '#3b82f6'];
    if (cpLoss <= 185) return ['Inaccuracy', 'tag-inaccuracy', '#f59e0b'];
    if (cpLoss <= 340) return ['Mistake', 'tag-mistake', '#ea580c'];
    return ['Blunder', 'tag-blunder', '#dc2626'];
}

class AnalysisEngine {
    constructor() { this.nodes = 0; }

    evaluateStaticWhite(g) {
        let score = 0;
        for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
            const p = g.board[r][c];
            if (!p) continue;
            const color = p[0], type = p[1];
            const val = PIECE_VALUES[type] + (color === 'w' ? PST[type][r][c] : PST[type][7 - r][c]);
            score += color === 'w' ? val : -val;
        }
        return score;
    }

    orderMoves(moves) {
        return moves.sort((a, b) => {
            let sA = 0, sB = 0;
            if (a.captured) sA += 10 * PIECE_VALUES[a.captured[1]] - PIECE_VALUES[a.piece[1]];
            if (b.captured) sB += 10 * PIECE_VALUES[b.captured[1]] - PIECE_VALUES[b.piece[1]];
            if (a.promotion) sA += PIECE_VALUES[a.promotion];
            if (b.promotion) sB += PIECE_VALUES[b.promotion];
            return sB - sA;
        });
    }

    quiescence(g, alpha, beta, maximizing, qDepth = 0) {
        this.nodes++;
        const standPat = this.evaluateStaticWhite(g);
        if (qDepth >= 2) return standPat;
        if (maximizing) {
            if (standPat >= beta) return beta;
            if (standPat > alpha) alpha = standPat;
            for (const m of this.orderMoves(g.getAllLegalMoves('w').filter(m => m.captured || m.promotion))) {
                const snap = g.cloneState(); g.applyMoveRaw(m);
                const score = this.quiescence(g, alpha, beta, false, qDepth + 1);
                g.restoreState(snap);
                if (score >= beta) return beta;
                if (score > alpha) alpha = score;
            }
            return alpha;
        }
        if (standPat <= alpha) return alpha;
        if (standPat < beta) beta = standPat;
        for (const m of this.orderMoves(g.getAllLegalMoves('b').filter(m => m.captured || m.promotion))) {
            const snap = g.cloneState(); g.applyMoveRaw(m);
            const score = this.quiescence(g, alpha, beta, true, qDepth + 1);
            g.restoreState(snap);
            if (score <= alpha) return alpha;
            if (score < beta) beta = score;
        }
        return beta;
    }

    minimax(g, depth, alpha, beta, maximizing) {
        this.nodes++;
        const color = maximizing ? 'w' : 'b', legal = g.getAllLegalMoves(color);
        if (legal.length === 0) {
            if (g.isInCheck(color)) return maximizing ? (-99000 - depth * 100) : (99000 + depth * 100);
            return 0;
        }
        if (depth === 0) return this.quiescence(g, alpha, beta, maximizing, 0);
        if (maximizing) {
            let maxEval = -Infinity;
            for (const m of this.orderMoves(legal)) {
                const snap = g.cloneState(); g.applyMoveRaw(m);
                const ev = this.minimax(g, depth - 1, alpha, beta, false);
                g.restoreState(snap);
                if (ev > maxEval) maxEval = ev;
                if (ev > alpha) alpha = ev;
                if (beta <= alpha) break;
            }
            return maxEval;
        }
        let minEval = Infinity;
        for (const m of this.orderMoves(legal)) {
            const snap = g.cloneState(); g.applyMoveRaw(m);
            const ev = this.minimax(g, depth - 1, alpha, beta, true);
            g.restoreState(snap);
            if (ev < minEval) minEval = ev;
            if (ev < beta) beta = ev;
            if (beta <= alpha) break;
        }
        return minEval;
    }

    extractPV(g, firstMove, maxLen = 3) {
        const pv = [], snapRoot = g.cloneState();
        pv.push(g.getSAN(firstMove, g.getAllLegalMoves(g.turn)));
        g.applyMoveRaw(firstMove);
        for (let step = 1; step < maxLen; step++) {
            const legal = g.getAllLegalMoves(g.turn);
            if (!legal.length) break;
            const isWhite = g.turn === 'w';
            let bestM = legal[0], bestS = isWhite ? -Infinity : Infinity;
            for (const m of this.orderMoves(legal).slice(0, 8)) {
                const s = g.cloneState(); g.applyMoveRaw(m);
                const val = this.evaluateStaticWhite(g);
                g.restoreState(s);
                if ((isWhite && val > bestS) || (!isWhite && val < bestS)) { bestS = val; bestM = m; }
            }
            pv.push(g.getSAN(bestM, legal));
            g.applyMoveRaw(bestM);
        }
        g.restoreState(snapRoot);
        return pv;
    }

    analyzeAllMoves(g, depth = 2) {
        this.nodes = 0;
        const turn = g.turn, isWhite = turn === 'w', allLegal = g.getAllLegalMoves(turn);
        if (!allLegal.length) return { evaluatedMoves: [], bestMove: null, nodes: 0, source: 'Built-in Fallback' };
        const ordered = this.orderMoves([...allLegal]);
        const results = [];
        for (const move of ordered) {
            const san = g.getSAN(move, allLegal), snap = g.cloneState();
            g.applyMoveRaw(move);
            const score = this.minimax(g, Math.max(1, depth - 1), -Infinity, Infinity, !isWhite);
            g.restoreState(snap);
            results.push({ move, san, score, pv: [] });
        }
        results.sort((a, b) => isWhite ? (b.score - a.score) : (a.score - b.score));
        const bestScore = results[0].score;
        results.forEach((item, i) => {
            const cpLoss = isWhite ? (bestScore - item.score) : (item.score - bestScore);
            [item.tag, item.badgeClass, item.accentColor] = classifyEngineMove(Math.max(0, cpLoss), i);
            if (i < 5) item.pv = this.extractPV(g, item.move, 3);
        });
        return { evaluatedMoves: results, bestMove: results[0], nodes: this.nodes, source: 'Built-in Fallback' };
    }
}

const STOCKFISH_STRENGTHS = {
    200: { skill: 0, depth: 3 },
    400: { skill: 0, depth: 4 },
    800: { skill: 2, depth: 5 },
    1200: { skill: 5, depth: 6 },
    1600: { skill: 9, depth: 7 },
    2000: { skill: 14, depth: 8 },
    2400: { skill: 18, depth: 9 },
    2800: { skill: 20, depth: 10 }
};

class StockfishEngine {
    constructor(fallbackEngine) {
        this.fallback = fallbackEngine;
        this.worker = null;
        this.requestId = 0;
    }

    getWorkerUrl() {
        return new URL('engine-assets/stockfish-19-lite-single.js', document.baseURI).href;
    }

    abortCurrent() {
        this.requestId++;
        if (this.worker) {
            try { this.worker.terminate(); } catch {}
            this.worker = null;
        }
    }

    runSingleQuery(fen, state, { skill = 20, depth = 7, multipv = 1, timeoutMs = 4200, keepWorker = false } = {}) {
        return new Promise((resolve, reject) => {
            let worker;
            let settled = false;
            const gTemp = new ChessGame();
            gTemp.restoreState(state);
            const legalMoves = gTemp.getAllLegalMoves(gTemp.turn);
            if (!legalMoves.length) {
                resolve({ evaluatedMoves: [], bestMove: null, nodes: 0, source: 'Stockfish 19 WASM' });
                return;
            }
            const turn = gTemp.turn;
            const actualMultiPv = Math.max(1, Math.min(multipv, legalMoves.length));
            const lines = new Map();
            let deepest = 0;
            let initialized = false;

            const finish = (err, val) => {
                if (settled) return;
                settled = true;
                clearTimeout(timer);
                if (!keepWorker && worker) {
                    try { worker.terminate(); } catch {}
                }
                if (err) reject(err);
                else resolve(val);
            };

            const timer = setTimeout(() => finish(new Error('Stockfish timeout')), timeoutMs);

            try {
                worker = new Worker(this.getWorkerUrl());
                if (keepWorker) this.worker = worker;
            } catch (e) {
                finish(e);
                return;
            }

            worker.onerror = () => finish(new Error('Stockfish worker error'));
            worker.onmessage = ({ data }) => {
                const line = String(data);
                if (line === 'uciok') {
                    worker.postMessage(`setoption name Skill Level value ${skill}`);
                    worker.postMessage(`setoption name MultiPV value ${actualMultiPv}`);
                    worker.postMessage('isready');
                    return;
                }
                if (line === 'readyok' && !initialized) {
                    initialized = true;
                    worker.postMessage(`position fen ${fen}`);
                    worker.postMessage(`go depth ${depth}`);
                    return;
                }
                if (line.startsWith('info ')) {
                    const depthMatch = line.match(/\bdepth (\d+)/);
                    const multipvMatch = line.match(/\bmultipv (\d+)/);
                    const scoreMatch = line.match(/\bscore (cp|mate) (-?\d+)/);
                    const pvMatch = line.match(/\bpv (.+)$/);
                    if (!depthMatch || !scoreMatch || !pvMatch) return;
                    const d = Number(depthMatch[1]);
                    if (d > deepest) { deepest = d; lines.clear(); }
                    const rank = multipvMatch ? Number(multipvMatch[1]) : 1;
                    const pvMoves = pvMatch[1].trim().split(/\s+/);
                    const move = uciToMove(pvMoves[0], legalMoves);
                    if (!move) return;
                    const sanGame = new ChessGame();
                    sanGame.restoreState(state);
                    const san = sanGame.getSAN(move, legalMoves);
                    const rawScore = scoreMatch[1] === 'mate'
                        ? Math.sign(Number(scoreMatch[2]) || 1) * (100000 - d * 100)
                        : Number(scoreMatch[2]);
                    const score = turn === 'w' ? rawScore : -rawScore;
                    const pvSan = [], pvGame = new ChessGame();
                    pvGame.restoreState(state);
                    for (const uci of pvMoves.slice(0, 5)) {
                        const legal = pvGame.getAllLegalMoves(pvGame.turn);
                        const pm = uciToMove(uci, legal);
                        if (!pm) break;
                        pvSan.push(pvGame.getSAN(pm, legal));
                        pvGame.applyMoveRaw(pm);
                    }
                    const nodes = Number((line.match(/\bnodes (\d+)/) || [])[1] || 0);
                    lines.set(rank, { move, san, score, pv: pvSan, depth: d, nodes });
                    return;
                }
                if (line.startsWith('bestmove ')) {
                    const entries = [...lines.entries()].sort((a, b) => a[0] - b[0]).map(([, it]) => it);
                    const bestTok = line.split(/\s+/)[1];
                    if (!entries.length && bestTok && bestTok !== '(none)') {
                        const m = uciToMove(bestTok, legalMoves);
                        if (m) {
                            const g = new ChessGame(); g.restoreState(state);
                            entries.push({ move: m, san: g.getSAN(m, legalMoves), score: 0, pv: [g.getSAN(m, legalMoves)], depth, nodes: 0 });
                        }
                    }
                    const bestScore = entries[0]?.score || 0;
                    entries.forEach((item, index) => {
                        const loss = turn === 'w' ? bestScore - item.score : item.score - bestScore;
                        [item.tag, item.badgeClass, item.accentColor] = classifyEngineMove(Math.max(0, loss), index);
                    });
                    finish(null, {
                        evaluatedMoves: entries,
                        bestMove: entries[0] || null,
                        nodes: Math.max(0, ...entries.map(e => e.nodes || 0)),
                        source: 'Stockfish 19 WASM'
                    });
                }
            };
            worker.postMessage('uci');
        });
    }

    async analyzeAllMoves(game, elo = 1600, depthHint = 7) {
        this.abortCurrent();
        const myId = this.requestId;
        const strength = STOCKFISH_STRENGTHS[elo] || { skill: 20, depth: depthHint };
        const legalCount = game.getAllLegalMoves(game.turn).length;
        try {
            const res = await this.runSingleQuery(game.getFEN(), game.cloneState(), {
                skill: strength.skill,
                depth: Math.max(4, Math.min(10, depthHint || strength.depth)),
                multipv: Math.max(1, Math.min(legalCount, 36)),
                timeoutMs: 4800,
                keepWorker: true
            });
            if (myId !== this.requestId) return null;
            this.worker = null;
            return res;
        } catch {
            if (myId !== this.requestId) return null;
            return this.fallback.analyzeAllMoves(game, 2);
        }
    }

    async chooseCoachMove(game, targetElo) {
        const elo = Math.max(200, Math.min(2400, Number(targetElo) || 800));
        const skill = Math.round(((elo - 200) / 2200) * 20);
        const depth = elo < 500 ? 2 : elo < 1000 ? 4 : elo < 1500 ? 5 : elo < 2000 ? 7 : 8;
        const multipv = elo < 1200 ? 5 : 2;
        try {
            const res = await this.runSingleQuery(game.getFEN(), game.cloneState(), {
                skill,
                depth,
                multipv,
                timeoutMs: 3200,
                keepWorker: false
            });
            const entries = res.evaluatedMoves;
            if (!entries.length) return null;
            if (elo <= 300 && entries.length > 2 && Math.random() < 0.72) {
                return entries[Math.min(entries.length - 1, 1 + Math.floor(Math.random() * 3))];
            }
            if (elo <= 600 && entries.length > 1 && Math.random() < 0.5) {
                return entries[Math.min(entries.length - 1, 1 + Math.floor(Math.random() * 2))];
            }
            if (elo <= 1000 && entries.length > 1 && Math.random() < 0.28) {
                return entries[1];
            }
            return entries[0];
        } catch {
            const fb = this.fallback.analyzeAllMoves(game, elo >= 1600 ? 3 : elo >= 1000 ? 2 : 1);
            if (!fb.evaluatedMoves.length) return null;
            if (elo <= 450 && fb.evaluatedMoves.length > 2 && Math.random() < 0.55) {
                return fb.evaluatedMoves[1 + Math.floor(Math.random() * 2)];
            }
            return fb.bestMove;
        }
    }

    async evaluatePositionQuick(game, depth = 5) {
        try {
            const res = await this.runSingleQuery(game.getFEN(), game.cloneState(), {
                skill: 20,
                depth,
                multipv: 2,
                timeoutMs: 2200,
                keepWorker: false
            });
            return res;
        } catch {
            return this.fallback.analyzeAllMoves(game, 2);
        }
    }
}

function formatEvalScore(score) {
    if (Math.abs(score) >= 90000) {
        const plies = Math.max(1, Math.round((100000 - Math.abs(score)) / 100));
        return `${score > 0 ? '+' : '-'}M${Math.max(1, Math.ceil(plies / 2))}`;
    }
    const pawns = score / 100;
    return `${pawns >= 0 ? '+' : ''}${pawns.toFixed(1)}`;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ChessGame, AnalysisEngine, StockfishEngine, parsePGNToMoves, sqToCoord, coordToSq, moveToUci, uciToMove, formatEvalScore, PIECE_VALUES };
}
