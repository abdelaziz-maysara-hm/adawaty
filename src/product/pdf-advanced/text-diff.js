// Word-level diff (Myers' O((N+M)·D) algorithm) used by the PDF comparison tool.

/**
 * @param {string[]} a old tokens
 * @param {string[]} b new tokens
 * @param {number} maxEdits stop and report the rest as one replacement beyond this many edits
 * @returns {Array<{type: 'equal'|'delete'|'insert', a: [number, number], b: [number, number]}>}
 *          half-open index ranges into a and b
 */
export function diffTokens(a, b, maxEdits = 4000) {
    let start = 0;
    while (start < a.length && start < b.length && a[start] === b[start]) start += 1;
    let endA = a.length;
    let endB = b.length;
    while (endA > start && endB > start && a[endA - 1] === b[endB - 1]) {
        endA -= 1;
        endB -= 1;
    }
    const ops = [];
    if (start > 0) ops.push({ type: 'equal', a: [0, start], b: [0, start] });
    ops.push(...middle(a, b, start, endA, start, endB, maxEdits));
    if (endA < a.length) ops.push({ type: 'equal', a: [endA, a.length], b: [endB, b.length] });
    return merge(ops);
}

function middle(a, b, a0, a1, b0, b1, maxEdits) {
    const n = a1 - a0;
    const m = b1 - b0;
    if (n === 0 && m === 0) return [];
    if (n === 0) return [{ type: 'insert', a: [a0, a0], b: [b0, b1] }];
    if (m === 0) return [{ type: 'delete', a: [a0, a1], b: [b0, b0] }];
    const max = n + m;
    const offset = max + 1;
    const v = new Int32Array(2 * max + 4);
    const trace = [];
    let found = false;
    for (let d = 0; d <= Math.min(max, maxEdits); d += 1) {
        trace.push(v.slice(offset - d - 1, offset + d + 2));
        for (let k = -d; k <= d; k += 2) {
            let x = (k === -d || (k !== d && v[offset + k - 1] < v[offset + k + 1])) ? v[offset + k + 1] : v[offset + k - 1] + 1;
            let y = x - k;
            while (x < n && y < m && a[a0 + x] === b[b0 + y]) {
                x += 1;
                y += 1;
            }
            v[offset + k] = x;
            if (x >= n && y >= m) {
                found = true;
                break;
            }
        }
        if (found) break;
    }
    if (!found) {
        return [{ type: 'delete', a: [a0, a1], b: [b0, b0] }, { type: 'insert', a: [a1, a1], b: [b0, b1] }];
    }
    // Walk the trace backwards to recover the edit path.
    const steps = [];
    let x = n;
    let y = m;
    for (let d = trace.length - 1; d >= 0; d -= 1) {
        const snapshot = trace[d];
        const at = (k) => snapshot[k + d + 1];
        const k = x - y;
        let prevK;
        if (d === 0) prevK = 0;
        else prevK = (k === -d || (k !== d && at(k - 1) < at(k + 1))) ? k + 1 : k - 1;
        const prevX = d === 0 ? 0 : at(prevK);
        const prevY = prevX - prevK;
        while (x > prevX && y > prevY) {
            steps.push({ type: 'equal', x: x - 1, y: y - 1 });
            x -= 1;
            y -= 1;
        }
        if (d > 0) {
            if (x === prevX) steps.push({ type: 'insert', x, y: y - 1 });
            else steps.push({ type: 'delete', x: x - 1, y });
        }
        x = prevX;
        y = prevY;
    }
    steps.reverse();
    const ops = [];
    for (const step of steps) {
        const last = ops[ops.length - 1];
        const ax = a0 + step.x;
        const by = b0 + step.y;
        if (step.type === 'equal') {
            if (last?.type === 'equal' && last.a[1] === ax && last.b[1] === by) { last.a[1] += 1; last.b[1] += 1; } else ops.push({ type: 'equal', a: [ax, ax + 1], b: [by, by + 1] });
        } else if (step.type === 'delete') {
            if (last?.type === 'delete' && last.a[1] === ax) last.a[1] += 1; else ops.push({ type: 'delete', a: [ax, ax + 1], b: [by, by] });
        } else if (last?.type === 'insert' && last.b[1] === by) last.b[1] += 1; else ops.push({ type: 'insert', a: [ax, ax], b: [by, by + 1] });
    }
    return ops;
}

function merge(ops) {
    const out = [];
    for (const op of ops) {
        const last = out[out.length - 1];
        if (last && last.type === op.type && last.a[1] === op.a[0] && last.b[1] === op.b[0]) {
            last.a[1] = op.a[1];
            last.b[1] = op.b[1];
        } else {
            out.push({ type: op.type, a: [...op.a], b: [...op.b] });
        }
    }
    return out;
}

/**
 * Groups a diff into changes: each change is a run of deletions and/or
 * insertions between two unchanged stretches.
 * @returns {Array<{removed: [number, number], added: [number, number]}>}
 */
export function groupChanges(ops) {
    const changes = [];
    let current = null;
    for (const op of ops) {
        if (op.type === 'equal') {
            if (current) changes.push(current);
            current = null;
            continue;
        }
        current ??= { removed: [op.a[0], op.a[0]], added: [op.b[0], op.b[0]] };
        if (op.type === 'delete') current.removed[1] = op.a[1];
        if (op.type === 'insert') current.added[1] = op.b[1];
        current.removed[1] = Math.max(current.removed[1], op.a[1]);
        current.added[1] = Math.max(current.added[1], op.b[1]);
    }
    if (current) changes.push(current);
    return changes;
}

// END OF FILE
