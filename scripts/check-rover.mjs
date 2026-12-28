// Every ditch in Rover Rescue must have a way out. Drives the real rules: the
// early ditches must be winnable alone, and every ditch once the helper bots
// have come down to push.
import assert from 'node:assert/strict';
import { ditchFor, drive, newRover } from '../src/lib/rover-rescue/sim.js';

const alone = {
	boost: () => ({ x: 0, y: -1, boost: true }),
	runUp: (_s, t) => (t < 1.6 ? { x: 0, y: 1 } : { x: 0, y: -1, boost: true }),
	rock: (s) => ({ x: 0, y: s.vz > 0.05 ? 1 : -1, boost: s.vz < -1 && s.z < 2 }),
};
const helped = {
	push: () => ({ x: 0, y: -1, push: 2.2 }),
	pushAndBoost: () => ({ x: 0, y: -1, boost: true, push: 2.2 }),
};
const getsHome = (n, player) => {
	const ditch = ditchFor(n);
	const rover = newRover(ditch);
	for (let t = 0; t < 40; t += 1 / 60) {
		drive(ditch, rover, player(rover, t), 1 / 60);
		if (rover.home) return true;
	}
	return false;
};
const winners = (n, players) => Object.keys(players).filter((name) => getsHome(n, players[name]));

const LEVELS = 16;
const ALONE = 6; // the named ditches
for (let n = 0; n < LEVELS; n++) {
	if (process.env.VERBOSE) console.log(n + 1, winners(n, alone), winners(n, helped));
	if (n < ALONE) assert(winners(n, alone).length, `Ditch ${n + 1} can't be won alone`);
	assert(winners(n, helped).length, `Ditch ${n + 1} can't be won with the helper bots`);
}
// Out over a rim, then rolled back to the bottom: stuck again, so help returns.
const ditch = ditchFor(8);
const fallen = { ...newRover(ditch), out: true };
drive(ditch, fallen, { x: 0, y: 0 }, 1 / 60);
assert(!fallen.out, "A rover back in the ditch must count as stuck");
console.log(`Checked ${LEVELS} ditches: each has a way out.`);
