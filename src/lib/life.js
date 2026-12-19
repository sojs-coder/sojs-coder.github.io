export function evolve(board, width) {
    const next = new Uint8Array(board.length);
    for (let i = width + 1; i < board.length - width - 1; i++) {
        if (i % width === 0 || i % width === width - 1) continue;
        const above = i - width, below = i + width;
        const count = board[above - 1] + board[above] + board[above + 1]
            + board[i - 1] + board[i + 1]
            + board[below - 1] + board[below] + board[below + 1];
        next[i] = count === 3 || (count === 2 && board[i]);
    }
    return next;
}

// Each byte is a column, with the top cell in the low bit.
const glyphs = {
    A:"7e0909097e", F:"7f09090901", K:"7f08142241", M:"7f020c027f", T:"01017f0101",
    a:"20545478", b:"7f444438", c:"384444", d:"3844447f", e:"38545418",
    f:"087e09", g:"18a4a47c", h:"7f040478", i:"7d", k:"7f102844",
    l:"3f40", m:"7c04780478", n:"7c040478", o:"38444438", p:"fc242418",
    r:"7c0804", s:"48545424", t:"043f44", u:"3c40407c", v:"1c2040201c",
    x:"4428102844", " ":"0000", ",":"8040", ":":"24", æ:"2054785418",
    ə:"304c4c38", ī:"057c01", ū:"3d41417d",
};

function columns(text) {
    return [...text].flatMap(char =>
        [...(glyphs[char] ?? glyphs[" "]).match(/../g).map(byte => parseInt(byte, 16)), 0]
    ).slice(0, -1);
}

export const SETTLED = 60;
export const STEPS = SETTLED + 16;

export function createLife(canvas, t) {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const portrait = w < h;
    const pitch = Math.min(w / (portrait ? 50 : 88), h / 48);
    const width = Math.ceil(w / pitch), height = Math.ceil(h / pitch);
    const area = width * height;
    const ctx = canvas.getContext("2d");
    const dpr = devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.scale(dpr, dpr);

    let seed = 791;
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const initial = Uint8Array.from({length: area}, () => random() < 0.24);
    const frames = [initial];
    const lock = Uint8Array.from(initial, (_, i) =>
        33 + 10 * (i % width) / width + 14 * random());

    // 0 is unconstrained, 1 is empty, 2 is live.
    const masks = [];
    function target(scene) {
        if (masks[scene]) return masks[scene];
        const grid = new Uint8Array(area);
        function line(text, y, scale, x = 0.5, fraction = 0.92) {
            const bits = columns(text);
            scale = Math.max(1, Math.min(scale, Math.floor(width * fraction / bits.length)));
            const left = Math.round(x * width - bits.length * scale / 2);
            const top = Math.round(y - scale * 3.5);
            for (let row = -4; row < 8 * scale + 4; row++) {
                if (top + row < 0 || top + row >= height) continue;
                for (let col = -4; col < bits.length * scale + 4; col++) {
                    if (left + col < 0 || left + col >= width) continue;
                    const i = (top + row) * width + left + col;
                    const on = row >= 0 && row < 8 * scale &&
                        bits[Math.floor(col / scale)] & (1 << Math.floor(row / scale));
                    grid[i] = on ? 2 : grid[i] || 1;
                }
            }
        }
        const mid = height / 2;
        if (scene === 0) {
            if (portrait) {
                line("Matthieu", mid - 8, 1);
                line("Fuller", mid + 2, 1);
            } else {
                line("Matthieu Fuller", mid - 2, 1);
            }
        } else if (scene === 1) {
            const lines = t.lead.split("<br />").flatMap(part => {
                if (columns(part).length < width - 4) return [part];
                const split = part.lastIndexOf(" ", Math.ceil(part.length / 2));
                return [part.slice(0, split), part.slice(split + 1)];
            });
            lines.forEach((part, k) => line(part, mid + (k - lines.length / 2) * 10 - 4, 1));
            line(t.sections[0].word, mid + lines.length * 5, 2);
        } else {
            line(t.sections[scene - 2].word, height * (portrait ? 0.17 : 0.5),
                2, portrait ? 0.5 : 0.28, portrait ? 0.88 : 0.46);
        }
        masks[scene] = grid;
        return grid;
    }

    let previous = -1;
    return (generation) => {
        if (previous === generation) return;
        previous = generation;
        while (frames.length <= generation) {
            const step = (frames.length - 1) % STEPS + 1;
            const scene = Math.floor((frames.length - 1) / STEPS);
            const next = evolve(frames.at(-1), width);
            // Lock cells progressively, then release the entire board on the next step.
            if (step >= 33) {
                const goal = target(scene);
                for (let i = 0; i < area; i++) {
                    if (goal[i] && step >= lock[i]) next[i] = goal[i] > 1;
                }
            } else if (scene && step <= 12) {
                const last = target(scene - 1);
                for (let i = 0; i < area; i++) {
                    if (last[i] && lock[i] > 33 + step * 2) next[i] = last[i] > 1;
                }
            }
            frames.push(next);
        }
        const scene = Math.ceil(generation / STEPS) - 1;
        const step = generation - scene * STEPS;
        const releasing = scene > 0 && step <= 12;
        const mask = releasing ? target(scene - 1) : step >= 33 && scene >= 0 ? target(scene) : null;
        const board = frames[generation];
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = "#111";
        const size = pitch - Math.min(1.5, pitch * 0.12);
        const fade = Math.max(0, Math.min(1, step / 16, (SETTLED - step) / 16));
        for (let i = 0; i < area; i++) {
            if (!board[i]) continue;
            const fixed = mask && mask[i] && (releasing ? lock[i] > 33 + step * 2 : step >= lock[i]);
            const x = i % width, y = Math.floor(i / width);
            ctx.globalAlpha = fixed ? 1 : 0.13 + 0.74 * fade;
            ctx.fillRect(x * pitch, y * pitch, size, size);
        }
    };
}
