/*
  Rover Rescue: the driving rules, with no drawing in them, so
  scripts/check-rover.mjs can prove every ditch has a way out.
  Up the screen is -z.
*/
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const G = 14, POWER = 3.6, WORLD = 36;
export const ditchFor = n => ({ depth: Math.min(2.9 + 0.55 * n, 6.5), floor: 3 + Math.min(n * 0.25, 1.5), wall: 4.6 + 0.45 * Math.min(n, 7), long: 7 });
export const goalOf = d => ({ x: 0, z: -(d.floor + d.wall + 12) });
export function height(d, x, z) {
  const r = Math.hypot(Math.max(Math.abs(x) - d.long, 0), z) + Math.sin(x * 0.9 + Math.sign(z)) * 0.45 * smooth(1, 4, Math.abs(z)), out = smooth(d.floor + d.wall - 1, d.floor + d.wall + 4, r);
  const bumps = Math.sin(x * 0.5 + 1.3) * Math.cos(z * 0.43) * 0.22 + Math.sin(x * 0.23 - z * 0.31) * 0.2;
  const far = smooth(38, 95, Math.hypot(x, z)) * (5 + 4 * Math.sin(x * 0.07) + 4 * Math.cos(z * 0.06 + x * 0.03));
  return -d.depth * (1 - smooth(d.floor, d.floor + d.wall, r)) + bumps * out + far;
}
const slope = (d, x, z) => { const e = 0.15; return [(height(d, x + e, z) - height(d, x - e, z)) / (2 * e), (height(d, x, z + e) - height(d, x, z - e)) / (2 * e)]; };
export const newRover = d => ({ x: 0, z: 0, y: height(d, 0, 0), vx: 0, vz: 0, vy: 0, a: Math.PI / 2, rev: false, air: false, energy: 1, boosting: false, out: false, spin: 0 });
// input: { x, y } from the stick, y positive toward the player; boost held or not; push from helpers
export function drive(d, s, input, dt) {
  const m = Math.min(1, Math.hypot(input.x, input.y));
  s.boosting = input.boost && s.energy > 0 && !(s.tired && s.energy < 0.3);
  if (s.boosting) { s.energy = Math.max(0, s.energy - dt / 1.7); s.tired = s.energy === 0; }
  else { s.energy = Math.min(1, s.energy + dt / 2.6); if (s.energy > 0.3) s.tired = false; }
  let gas = 0;
  if (m > 0.12 || s.boosting) {
    let off = m > 0.12 ? wrap(Math.atan2(-input.y, input.x) - s.a) : s.rev ? Math.PI : 0;
    s.rev = Math.abs(off) > (s.rev ? 1.35 : 1.95);
    if (s.rev) off = wrap(off + Math.PI);
    s.a = wrap(s.a + clamp(off, -2.8 * dt, 2.8 * dt));
    gas = (s.rev ? -1 : 1) * Math.max(m, s.boosting ? 1 : 0) * Math.max(0.25, Math.cos(off));
  }
  const fx = Math.cos(s.a), fz = -Math.sin(s.a);
  if (!s.air) {
    const [gx, gz] = slope(d, s.x, s.z), k = 1 + gx * gx + gz * gz, along = gx * fx + gz * fz;
    const force = gas * POWER * (s.boosting ? 1.7 : 1) * (1 + (input.push || 0)) / Math.sqrt(1 + along * along);
    s.vx += (fx * force - G * gx / k) * dt; s.vz += (fz * force - G * gz / k) * dt;
    const f = s.vx * fx + s.vz * fz, side = Math.exp(-5 * dt), roll = Math.exp(-(gas ? 0.35 : 1.1) * dt);
    s.vx = (fx * f + (s.vx - fx * f) * side) * roll; s.vz = (fz * f + (s.vz - fz * f) * side) * roll;
  }
  const v = Math.hypot(s.vx, s.vz), top = 13; if (v > top) { s.vx *= top / v; s.vz *= top / v; }
  s.x += s.vx * dt; s.z += s.vz * dt;
  const r = Math.hypot(s.x, s.z); if (r > WORLD) { s.x *= WORLD / r; s.z *= WORLD / r; s.vx *= 0.8; s.vz *= 0.8; }
  const floor = height(d, s.x, s.z), was = s.air; s.vy -= G * dt; s.y += s.vy * dt;
  s.air = s.y > floor + 0.04; s.landed = was && !s.air;
  if (!s.air) { const [gx, gz] = slope(d, s.x, s.z); s.y = floor; s.vy = gx * s.vx + gz * s.vz; }
  s.gas = gas; s.spin += (gas * (s.boosting ? 16 : 9) * 0.45 + (s.vx * fx + s.vz * fz) * 1.3) * dt;
  if (!s.out && Math.hypot(Math.max(Math.abs(s.x) - d.long, 0), s.z) > d.floor + d.wall + 0.6) s.out = true;
  // Rolled back in: stuck again, so the helper bots come back too.
  else if (s.out && !s.air && s.y < -d.depth * 0.6) s.out = false;
  const g = goalOf(d); s.home = s.out && Math.hypot(s.x - g.x, s.z - g.z) < 2.8;
}
