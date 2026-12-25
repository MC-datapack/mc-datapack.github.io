const fs = require("fs");
const path = require("path");

const sourceDirectory = path.join(__dirname, "..", "node_modules", "stockfish", "bin");
const targetDirectory = path.join(__dirname, "..", "dist", "stockfish");

fs.mkdirSync(targetDirectory, { recursive: true });

for (const fileName of [
    "stockfish-19-lite-single.js",
    "stockfish-19-lite-single.wasm"
]) {
    fs.copyFileSync(
        path.join(sourceDirectory, fileName),
        path.join(targetDirectory, fileName)
    );
}

fs.copyFileSync(
    path.join(__dirname, "..", "node_modules", "stockfish", "Copying.txt"),
    path.join(targetDirectory, "Copying.txt")
);
