import assert from "node:assert/strict";
import { evolve } from "./life.js";

const horizontal = new Uint8Array(25);
horizontal.fill(1, 11, 14);
const vertical = new Uint8Array(25);
vertical[7] = vertical[12] = vertical[17] = 1;
assert.deepEqual(evolve(horizontal, 5), vertical);
assert.deepEqual(evolve(vertical, 5), horizontal);
