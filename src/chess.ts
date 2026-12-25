import { Chess, Move, Piece, Square } from "chess.js";

const boardElement = document.getElementById("board") as HTMLDivElement;
const difficultyElement = document.getElementById("difficulty") as HTMLInputElement;
const difficultyLabel = document.getElementById("difficulty_label") as HTMLElement;
const statusElement = document.getElementById("status") as HTMLElement;
const newGameButton = document.getElementById("new_game") as HTMLButtonElement;
const undoButton = document.getElementById("undo") as HTMLButtonElement;
const advancedEnabledElement = document.getElementById("advanced_enabled") as HTMLInputElement;
const engineDepthElement = document.getElementById("engine_depth") as HTMLInputElement;
const probabilityElements = [
    document.getElementById("probability_1") as HTMLInputElement,
    document.getElementById("probability_2") as HTMLInputElement,
    document.getElementById("probability_3") as HTMLInputElement,
    document.getElementById("probability_4") as HTMLInputElement,
    document.getElementById("probability_5") as HTMLInputElement,
];
const resultOverlayElement = document.getElementById("result_overlay") as HTMLDivElement;
const resultIconElement = document.getElementById("result_icon") as HTMLDivElement;
const resultTitleElement = document.getElementById("result_title") as HTMLHeadingElement;
const resultDetailElement = document.getElementById("result_detail") as HTMLParagraphElement;
const resultNewGameButton = document.getElementById("result_new_game") as HTMLButtonElement;

const unicodePieces: Record<string, string> = {
    "w-k": "♔",
    "w-q": "♕",
    "w-r": "♖",
    "w-b": "♗",
    "w-n": "♘",
    "w-p": "♙",
    "b-k": "♚",
    "b-q": "♛",
    "b-r": "♜",
    "b-b": "♝",
    "b-n": "♞",
    "b-p": "♟",
};

let game = new Chess();
let selectedSquare: Square | null = null;
let legalMoves: Move[] = [];
let lastMove: Move | null = null;
let engine: Worker | null = null;
let engineReady = false;
let engineThinking = false;
let candidates = new Map<number, string>();
let pendingEngineMoveTimer: number | null = null;

const ENGINE_MIN_DELAY_MS = 500;
const ENGINE_MAX_DELAY_MS = 1500;
const DEFAULT_ENGINE_DEPTH = 12;
const CHESS_STORAGE_KEY = "chess_game";

interface SavedChessGame {
    fen: string;
    lastMove: Move | null;
    difficulty: number;
    advancedEnabled: boolean;
    engineDepth: number;
    probabilities: number[];
}

function saveGame() {
    const savedGame: SavedChessGame = {
        fen: game.fen(),
        lastMove,
        difficulty: Number(difficultyElement.value),
        advancedEnabled: advancedEnabledElement.checked,
        engineDepth: Number(engineDepthElement.value),
        probabilities: probabilityElements.map(element => Number(element.value)),
    };

    try {
        localStorage.setItem(CHESS_STORAGE_KEY, JSON.stringify(savedGame));
    } catch (error) {
        console.error("Failed to save chess game:", error);
    }
}

function restoreGame() {
    let savedGame: SavedChessGame | null = null;

    try {
        const rawSavedGame = localStorage.getItem(CHESS_STORAGE_KEY);
        if (rawSavedGame) {
            savedGame = JSON.parse(rawSavedGame) as SavedChessGame;
        }
    } catch (error) {
        console.error("Failed to load chess game:", error);
    }

    if (!savedGame) {
        return;
    }

    try {
        game.load(savedGame.fen);
    } catch (error) {
        console.error("Saved chess position is invalid:", error);
        localStorage.removeItem(CHESS_STORAGE_KEY);
        return;
    }

    lastMove = savedGame.lastMove;

    if (Number.isFinite(savedGame.difficulty)) {
        difficultyElement.value = String(Math.max(1, Math.min(100, Math.round(savedGame.difficulty))));
    }
    advancedEnabledElement.checked = Boolean(savedGame.advancedEnabled);
    if (Number.isFinite(savedGame.engineDepth)) {
        engineDepthElement.value = String(Math.max(1, Math.min(20, Math.round(savedGame.engineDepth))));
    }
    if (savedGame.probabilities) {
        savedGame.probabilities.forEach((probability, index) => {
            if (probabilityElements[index] && Number.isFinite(probability)) {
                probabilityElements[index].value = String(Math.max(0, Math.min(100, Math.round(probability))));
            }
        });
    }
}

function setStatus(value: string) {
    statusElement.textContent = value;
}

async function getGameStatus() {
    if (game.isCheckmate()) {
        return game.turn() === "w" ? await getTranslation("chess_black_wins") : await getTranslation("chess_white_wins");
    }
    if (game.isDraw() || game.isStalemate() || game.isThreefoldRepetition() || game.isInsufficientMaterial()) {
        return getTranslation("chess_draw");
    }
    if (game.inCheck()) {
        return getTranslation("chess_check");
    }
    return null;
}

async function showGameResult() {
    if (game.isCheckmate()) {
        const playerWon = game.turn() === "b";
        resultOverlayElement.dataset.result = playerWon ? "win" : "loss";
        resultIconElement.textContent = playerWon ? "♛" : "♚";
        resultTitleElement.textContent = await getTranslation(
            playerWon ? "chess_result_win" : "chess_result_loss"
        );
        resultDetailElement.textContent = await getTranslation("chess_result_checkmate");
        resultOverlayElement.hidden = false;
        return;
    }

    if (game.isDraw() || game.isStalemate() || game.isThreefoldRepetition() || game.isInsufficientMaterial()) {
        resultOverlayElement.dataset.result = "draw";
        resultIconElement.textContent = "½";
        resultTitleElement.textContent = await getTranslation("chess_result_draw");
        resultDetailElement.textContent = await getTranslation("chess_result_draw_detail");
        resultOverlayElement.hidden = false;
    }
}

function hideGameResult() {
    resultOverlayElement.hidden = true;
    delete resultOverlayElement.dataset.result;
}

async function renderBoard() {
    boardElement.innerHTML = "";
    const position = game.board();

    for (let rank = 0; rank < 8; rank++) {
        for (let file = 0; file < 8; file++) {
            const squareName = `${"abcdefgh"[file]}${8 - rank}` as Square;
            const piece: Piece | null = position[rank][file];
            const square = document.createElement("button");
            square.type = "button";
            square.className = `chess-square ${(rank + file) % 2 === 0 ? "light" : "dark"}`;
            square.dataset.square = squareName;
            square.setAttribute("aria-label", squareName);

            if (selectedSquare === squareName) {
                square.classList.add("selected");
            }
            if (legalMoves.some(move => move.to === squareName)) {
                square.classList.add("legal");
            }
            if (lastMove && (lastMove.from === squareName || lastMove.to === squareName)) {
                square.classList.add("last-move");
            }

            if (piece) {
                square.textContent = unicodePieces[`${piece.color}-${piece.type}`];
            }

            square.addEventListener("click", () => handleSquareClick(squareName));
            boardElement.appendChild(square);
        }
    }

    const status = await getGameStatus();
    if (status) {
        setStatus(status);
        if (game.isGameOver()) {
            await showGameResult();
        }
    } else if (game.turn() === "w") {
        setStatus(engineThinking ? await getTranslation("chess_thinking") : await getTranslation("chess_ready"));
    } else {
        setStatus(await getTranslation("chess_thinking"));
    }
}

function handleSquareClick(square: Square) {
    if (engineThinking || game.turn() !== "w" || game.isGameOver()) {
        return;
    }

    const piece = game.get(square);

    if (selectedSquare) {
        const moveOptions = legalMoves.filter(move => move.to === square);
        if (moveOptions.length > 0) {
            const promotion = moveOptions.some(move => move.promotion) ? "q" : undefined;
            const move = game.move({
                from: selectedSquare,
                to: square,
                promotion,
            });

            if (move) {
                lastMove = move;
                selectedSquare = null;
                legalMoves = [];
                saveGame();
                renderBoard();

                if (!game.isGameOver()) {
                    requestEngineMove();
                }
                return;
            }
        }
    }

    if (piece?.color === "w") {
        selectedSquare = square;
        legalMoves = game.moves({ square, verbose: true }) as Move[];
    } else {
        selectedSquare = null;
        legalMoves = [];
    }

    renderBoard();
}

function sendEngineCommand(command: string) {
    if (engine && engineReady) {
        engine.postMessage(command);
    }
}

async function initializeEngine() {
    setStatus(await getTranslation("chess_loading"));
    const workerUrl = new URL("../dist/stockfish/stockfish-19-lite-single.js", window.location.href);

    try {
        engine = new Worker(workerUrl.href);
    } catch (error) {
        console.error(error);
        setStatus("Stockfish could not be loaded.");
        return;
    }

    engine.onmessage = async event => {
        const line = String(event.data).trim();

        if (line === "uciok") {
            engineReady = true;
            engine?.postMessage("isready");
            return;
        }
        if (line === "readyok") {
            setStatus(await getTranslation("chess_ready"));
            if (game.turn() === "b" && !game.isGameOver()) {
                await requestEngineMove();
            }
            return;
        }

        const multipvMatch = line.match(/\bmultipv\s+(\d+)/);
        const pvMatch = line.match(/\bpv\s+(\S+)/);
        if (multipvMatch && pvMatch) {
            candidates.set(Number(multipvMatch[1]), pvMatch[1]);
        }

        if (line.startsWith("bestmove ")) {
            const fallbackMove = line.split(/\s+/)[1];
            scheduleEngineMove(fallbackMove);
        }
    };

    engine.postMessage("uci");
}

async function requestEngineMove() {
    if (!engineReady || !engine || game.isGameOver()) {
        return;
    }

    engineThinking = true;
    candidates.clear();
    setStatus(await getTranslation("chess_thinking"));

    const depth = advancedEnabledElement.checked
        ? getEngineDepth()
        : DEFAULT_ENGINE_DEPTH;

    engine.postMessage("ucinewgame");
    engine.postMessage("setoption name MultiPV value 5");
    engine.postMessage(`position fen ${game.fen()}`);
    engine.postMessage(`go depth ${depth}`);
}

function scheduleEngineMove(fallbackMove: string) {
    if (!engineThinking) {
        return;
    }

    if (pendingEngineMoveTimer !== null) {
        window.clearTimeout(pendingEngineMoveTimer);
    }

    const delay = ENGINE_MIN_DELAY_MS
        + Math.random() * (ENGINE_MAX_DELAY_MS - ENGINE_MIN_DELAY_MS);

    pendingEngineMoveTimer = window.setTimeout(() => {
        pendingEngineMoveTimer = null;
        engineThinking = false;
        playEngineMove(fallbackMove);
    }, delay);
}

function weightedMoveChoice() {
    if (advancedEnabledElement.checked) {
        return weightedAdvancedMoveChoice();
    }

    const strength = Number(difficultyElement.value);
    if (strength >= 100) {
        return candidates.get(1);
    }

    const entries = [...candidates.entries()].sort((a, b) => a[0] - b[0]);
    if (entries.length === 0) {
        return undefined;
    }

    const exponent = 0.15 + Math.pow(strength / 100, 2) * 3.85;
    const weights = entries.map((entry, index) => ({
        move: entry[1],
        weight: 1 / Math.pow(index + 1, exponent),
    }));
    const total = weights.reduce((sum, entry) => sum + entry.weight, 0);
    let random = Math.random() * total;

    for (const entry of weights) {
        random -= entry.weight;
        if (random <= 0) {
            return entry.move;
        }
    }

    return weights[0].move;
}

function getEngineDepth(): number {
    const depth = Number(engineDepthElement.value);
    if (!Number.isFinite(depth)) {
        return DEFAULT_ENGINE_DEPTH;
    }

    return Math.max(1, Math.min(20, Math.round(depth)));
}

function weightedAdvancedMoveChoice() {
    const entries = [...candidates.entries()].sort((a, b) => a[0] - b[0]);
    if (entries.length === 0) {
        return undefined;
    }

    const probabilities = probabilityElements.map(element => {
        const value = Number(element.value);
        return Number.isFinite(value) ? Math.max(0, Math.min(100, value)) : 0;
    });
    const total = probabilities.reduce((sum, probability) => sum + probability, 0);

    if (total <= 0) {
        return entries[0][1];
    }

    let random = Math.random() * total;
    for (const [index, entry] of entries.entries()) {
        random -= probabilities[index] ?? 0;
        if (random <= 0) {
            return entry[1];
        }
    }

    return entries[0][1];
}

function playEngineMove(fallbackMove: string) {
    if (game.isGameOver() || game.turn() !== "b") {
        renderBoard();
        return;
    }

    const chosenMove = weightedMoveChoice() ?? fallbackMove;
    if (!chosenMove || chosenMove === "(none)") {
        engineThinking = false;
        renderBoard();
        return;
    }

    const from = chosenMove.slice(0, 2) as Square;
    const to = chosenMove.slice(2, 4) as Square;
    const promotion = chosenMove.length > 4 ? chosenMove[4] : undefined;
    const move = game.move({ from, to, promotion });

    if (move) {
        lastMove = move;
    } else {
        console.error("Stockfish returned an invalid move:", chosenMove);
    }

    engineThinking = false;
    renderBoard();
    saveGame();
}

async function newGame() {
    if (engineThinking) {
        sendEngineCommand("stop");
    }
    if (pendingEngineMoveTimer !== null) {
        window.clearTimeout(pendingEngineMoveTimer);
        pendingEngineMoveTimer = null;
    }
    game = new Chess();
    selectedSquare = null;
    legalMoves = [];
    lastMove = null;
    candidates.clear();
    engineThinking = false;
    hideGameResult();
    saveGame();
    renderBoard();
    setStatus(engineReady ? await getTranslation("chess_ready") : await getTranslation("chess_loading"));
}

async function undoMove() {
    if (engineThinking) {
        sendEngineCommand("stop");
        engineThinking = false;
    }
    if (pendingEngineMoveTimer !== null) {
        window.clearTimeout(pendingEngineMoveTimer);
        pendingEngineMoveTimer = null;
    }

    const undoCount = game.turn() === "w" && game.history().length >= 2 ? 2 : 1;
    for (let index = 0; index < undoCount; index++) {
        game.undo();
    }

    selectedSquare = null;
    legalMoves = [];
    lastMove = null;
    candidates.clear();
    hideGameResult();
    saveGame();
    renderBoard();
    setStatus(await getTranslation("chess_ready"));
}

async function updateDifficultyLabel(populateProbabilities = false) {
    const strength = Number(difficultyElement.value);
    let label = `${strength}`;

    if (strength < 25) label += " — " + await getTranslation("chess_very_easy");
    else if (strength < 45) label += " — " + await getTranslation("chess_easy");
    else if (strength < 70) label += " — " + await getTranslation("chess_medium");
    else if (strength < 100) label += " — " + await getTranslation("chess_hard");
    else label += " — " + await getTranslation("chess_master");

    difficultyLabel.textContent = label;
    if (populateProbabilities) {
        populateProbabilityFields(getStrengthProbabilities(strength));
    }
}

function getStrengthProbabilities(strength: number): number[] {
    if (strength >= 100) {
        return [100, 0, 0, 0, 0];
    }

    const exponent = 0.15 + Math.pow(strength / 100, 2) * 3.85;
    const weights = [1, 2, 3, 4, 5].map(rank =>
        1 / Math.pow(rank, exponent)
    );
    const total = weights.reduce((sum, weight) => sum + weight, 0);
    const exact = weights.map(weight => weight / total * 100);
    const rounded = exact.map(Math.floor);
    let remaining = 100 - rounded.reduce((sum, value) => sum + value, 0);
    const fractionalRanks = exact
        .map((value, index) => ({ index, fraction: value - rounded[index] }))
        .sort((a, b) => b.fraction - a.fraction);

    for (let index = 0; index < remaining; index++) {
        rounded[fractionalRanks[index].index]++;
    }

    return rounded;
}

function populateProbabilityFields(probabilities: number[]) {
    probabilityElements.forEach((element, index) => {
        element.value = String(probabilities[index] ?? 0);
    });
}

function updateAdvancedState() {
    const advancedEnabled = advancedEnabledElement.checked;
    engineDepthElement.disabled = !advancedEnabled;
    probabilityElements.forEach(element => {
        element.disabled = !advancedEnabled;
    });
}

difficultyElement.addEventListener("input", () => updateDifficultyLabel(true));
difficultyElement.addEventListener("change", saveGame);
advancedEnabledElement.addEventListener("change", () => {
    updateAdvancedState();
    saveGame();
});
engineDepthElement.addEventListener("change", saveGame);
probabilityElements.forEach(element => element.addEventListener("change", saveGame));
newGameButton.addEventListener("click", newGame);
undoButton.addEventListener("click", undoMove);
resultNewGameButton.addEventListener("click", newGame);

restoreGame();
updateAdvancedState();
updateDifficultyLabel();
if (!advancedEnabledElement.checked) {
    populateProbabilityFields(
        getStrengthProbabilities(Number(difficultyElement.value))
    );
}
renderBoard();
initializeEngine();