// Quantum One-Liner Sprint entry: a quantum computer talking about its own life.
// The turn: error correction compares qubits without ever learning their value,
// so the machine's self-check is a question it may never follow up.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "To keep one qubit sane, a thousand of me ask each other “still agree?” and never, ever “on what?”";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE);
