/*
  Rover Rescue, the game itself: scene, sound and controls over the rules in
  sim.js. It is loaded only when someone presses Play, so the page stays light.
  `root` is the full-screen dialog in RoverGame.astro; nothing outside it is
  touched, and close() stops the drawing and the sound.
*/
import * as THREE from 'three';
import { clamp, ditchFor, drive, goalOf, height, newRover } from './sim.js';

const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };

/**
 * @param {HTMLDialogElement} root
 * @param {string[]} names the ditches' names, in order
 */
export function createGame(root, names) {
const $ = id => /** @type {HTMLElement} */ (root.querySelector(`[data-rover="${id}"]`)), stage = /** @type {HTMLCanvasElement} */ ($("stage"));
let talk; const say = (t, ms = 0) => { clearTimeout(talk); $("say").textContent = t || $("say").textContent; $("say").classList.toggle("off", !t); if (t && ms) talk = setTimeout(() => say(""), ms); };

// ---- scene
const renderer = new THREE.WebGLRenderer({ canvas: stage, antialias: true });
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(48, 1, 0.5, 260);
scene.background = new THREE.Color("#f0a98a"); scene.fog = new THREE.Fog("#f0a98a", 34, 120);
const sun = new THREE.DirectionalLight("#ffe2bd", 3.1), sky = new THREE.HemisphereLight("#cfd6ff", "#8a4055", 1.25);
sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.normalBias = 0.06; sun.shadow.bias = -0.0006;
Object.assign(sun.shadow.camera, { left: -19, right: 19, top: 19, bottom: -19, near: 1, far: 80 }); scene.add(sun, sun.target, sky);
const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.75, flatShading: true, ...o });
const glow = color => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 1.5 });
const mesh = (geo, m, x = 0, y = 0, z = 0, shadow = true) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = shadow; return o; };
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl = (a, b, h, n = 14) => new THREE.CylinderGeometry(a, b, h, n), ball = (r, a = 14, b = 10) => new THREE.SphereGeometry(r, a, b);
const WHITE = mat("#f4eee6"), DARK = mat("#2b2740"), GREY = mat("#8d86a0"), PANEL = mat("#31508f", { roughness: 0.25, metalness: 0.4 }), CYAN = glow("#8ff3ff"), GOLD = "#ffc648";

const N = 180, ground = new THREE.PlaneGeometry(1, 1, N, N); ground.setAttribute("color", new THREE.BufferAttribute(new Float32Array((N + 1) ** 2 * 3), 3));
scene.add(mesh(ground, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: true })));
const spread = u => 40 * u + 90 * u ** 3, sand = new THREE.Color("#d9775a"), pale = new THREE.Color("#efa27c"), pit = new THREE.Color("#7c2f4b"), tint = new THREE.Color();
function shapeGround(d) {
  const p = ground.attributes.position, c = ground.attributes.color;
  for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) {
    const k = i * (N + 1) + j, x = spread(j / N * 2 - 1), z = spread(i / N * 2 - 1), y = height(d, x, z);
    p.setXYZ(k, x, y, z);
    tint.copy(sand).lerp(pale, clamp(0.45 + y * 0.6 + Math.sin(x * 0.6 + Math.sin(z * 0.4) * 2) * 0.16)).lerp(pit, y < -0.25 ? 0.25 + 0.5 * clamp(-y / d.depth) + (Math.sin(y * 7 + x * 0.25) > 0.2 ? 0.2 : 0) : 0); c.setXYZ(k, tint.r, tint.g, tint.b);
  }
  p.needsUpdate = c.needsUpdate = true; ground.computeVertexNormals(); ground.computeBoundingSphere();
}

function makeRover() {
  const g = new THREE.Group(), body = new THREE.Group(), c = mat("#e8472b", { roughness: 0.5 }); g.add(body);
  body.add(mesh(box(2.3, 0.62, 1.35), c, 0, 0.92, 0), mesh(box(1.7, 0.2, 1.5), WHITE, -0.1, 1.28, 0), mesh(box(0.5, 0.34, 1.1), WHITE, 1.2, 0.85, 0));
  for (const s of [1, -1]) body.add(mesh(box(1.35, 0.07, 1), PANEL, -0.35, 1.42, s * 1.2));
  const head = new THREE.Group(); head.position.set(0.72, 2.2, 0); body.add(mesh(cyl(0.08, 0.1, 0.75, 8), GREY, 0.72, 1.7, 0), head);
  head.add(mesh(box(0.52, 0.48, 0.95), WHITE)); for (const z of [0.24, -0.24]) head.add(mesh(ball(0.155), CYAN, 0.28, 0, z, false));
  const wheels = []; for (const x of [-0.9, 0.05, 1]) for (const z of [0.86, -0.86]) { const w = mesh(cyl(0.42, 0.42, 0.36, 12), DARK, x, 0.42, z); w.rotation.x = Math.PI / 2; w.add(mesh(box(0.2, 0.42, 0.5), c)); g.add(w); wheels.push(w); }
  const flame = mesh(new THREE.ConeGeometry(0.34, 1.7, 8), new THREE.MeshBasicMaterial({ color: "#ffd873" }), -1.95, 0.95, 0, false); flame.rotation.z = Math.PI / 2; body.add(flame);
  return { g, body, head, wheels, flame, c };
}
function makeBot() {
  const g = new THREE.Group(); g.add(mesh(ball(0.42, 16, 12), WHITE, 0, 0.62, 0), mesh(box(0.2, 0.18, 0.5), DARK, 0.33, 0.68, 0), mesh(cyl(0.2, 0.34, 0.2, 10), GREY, 0, 0.18, 0), mesh(ball(0.1, 8, 6), CYAN, 0, 1.12, 0, false));
  for (const z of [0.11, -0.11]) g.add(mesh(ball(0.06, 8, 6), CYAN, 0.44, 0.7, z, false)); g.scale.setScalar(1.35); scene.add(g); return { g, x: 0, z: 0 };
}
const rover = makeRover(); scene.add(rover.g); const bots = [makeBot(), makeBot()];

const goal = new THREE.Group(), beam = (r, o) => { const b = mesh(new THREE.CylinderGeometry(r, r, 40, 20, 1, true), new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: o, side: THREE.DoubleSide, depthWrite: false, fog: false }), 0, 20, 0, false); return b; };
const ring = mesh(new THREE.TorusGeometry(2.6, 0.14, 8, 40), glow(GOLD), 0, 0.3, 0, false); ring.rotation.x = Math.PI / 2;
goal.add(mesh(cyl(2.5, 2.8, 0.3, 28), WHITE, 0, 0.05, 0), ring, beam(1.5, 0.22), beam(0.6, 0.4)); scene.add(goal);
const home = new THREE.Group(); home.add(mesh(new THREE.SphereGeometry(2.4, 14, 8, 0, 7, 0, Math.PI / 2), WHITE), mesh(box(1.1, 1.5, 0.6), PANEL, 0, 0.7, 2.2), mesh(cyl(0.06, 0.06, 2, 6), GREY, 0, 3.2, 0), mesh(ball(0.22), glow("#ff6a4d"), 0, 4.3, 0, false)); scene.add(home);
const rocks = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), mat("#8a4458"), 60); rocks.castShadow = rocks.receiveShadow = true; scene.add(rocks);

// Clods of dirt from the wheels, and confetti at the end.
const BITS = 220, bits = new THREE.InstancedMesh(new THREE.TetrahedronGeometry(0.16), new THREE.MeshStandardMaterial({ roughness: 0.9, flatShading: true }), BITS), bit = Array.from({ length: BITS }, () => ({ life: 0 })); let nextBit = 0;
bits.frustumCulled = false; scene.add(bits);
const dirt = new THREE.Color("#b9573f"), party = ["#ffc648", "#8ff3ff", "#e8472b", "#fff7ec", "#7a5cff", "#4fd08a"].map(c => new THREE.Color(c)), dummy = new THREE.Object3D();
for (let i = 0; i < BITS; i++) { bits.setColorAt(i, dirt); }
function toss(x, y, z, vx, vy, vz, color, life, size) { const i = nextBit = (nextBit + 1) % BITS; Object.assign(bit[i], { x, y, z, vx, vy, vz, life, size, r: Math.random() * 6 }); bits.setColorAt(i, color); bits.instanceColor.needsUpdate = true; }

// ---- sound, made on the spot
let ac, engine, gain, boostGain, muted = store.get("rover-mute") === "1";
function wake() {
  if (!ac) {
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A();
    engine = ac.createOscillator(); engine.type = "sawtooth"; const low = ac.createBiquadFilter(); low.frequency.value = 420; gain = ac.createGain(); gain.gain.value = 0; engine.connect(low).connect(gain).connect(ac.destination); engine.start();
    const buf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const hiss = ac.createBufferSource(), band = ac.createBiquadFilter(); hiss.buffer = buf; hiss.loop = true; band.type = "bandpass"; band.frequency.value = 700; boostGain = ac.createGain(); boostGain.gain.value = 0; hiss.connect(band).connect(boostGain).connect(ac.destination); hiss.start();
  }
  if (open && ac.state !== "running") ac.resume().catch(() => {});
}
function tune(notes) { if (!ac || muted) return; notes.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * 0.12; o.type = "triangle"; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.4); }); }
const showMute = () => { $("wave").style.display = muted ? "none" : ""; $("mute").setAttribute("aria-pressed", String(muted)); }; showMute();

// ---- playing
const COLORS = ["#e8472b", "#1fa08c", "#f0b01e", "#7a4fd0", "#2f7fe0", "#e0569b"];
let open = false, n = 0, paint = (parseInt(store.get("rover-paint")) || 0) % COLORS.length, d, s, stuck, clock = 0, won = false, slid = false, tried = false, helping = false, look = new THREE.Vector3();
const input = { x: 0, y: 0, boost: false, push: 0 }, keys = {};
const coat = () => { rover.c.color.set(COLORS[paint]); $("paint").firstElementChild.style.background = COLORS[paint]; }; coat();
function begin() {
  d = ditchFor(n); s = newRover(d); stuck = 0; won = slid = helping = false; input.push = 0; stage.focus({ preventScroll: true });
  shapeGround(d); const g = goalOf(d); goal.position.set(g.x, height(d, g.x, g.z), g.z); home.position.set(6.5, height(d, 6.5, g.z - 3) - 0.1, g.z - 3);
  bots.forEach((b, i) => { b.x = i ? 4 : -4; b.z = -(d.floor + d.wall + 1.6); });
  for (let i = 0; i < 60; i++) { const h = k => { const q = Math.sin((i + n * 60) * 12.9 + k * 78.2) * 43758.5; return q - Math.floor(q); }, a = h(1) * 6.283, r = 38 + h(2) * 50, k = 0.5 + h(3) ** 2 * 3; dummy.position.set(Math.cos(a) * r, height(d, Math.cos(a) * r, Math.sin(a) * r), Math.sin(a) * r); dummy.rotation.set(h(4) * 6, h(5) * 6, 0); dummy.scale.set(k, k * 0.75, k); dummy.updateMatrix(); rocks.setMatrixAt(i, dummy.matrix); }
  rocks.instanceMatrix.needsUpdate = true; rocks.computeBoundingSphere();
  $("level").textContent = "Ditch " + (n + 1); $("name").textContent = names[n] ?? "Deeper still"; $("win").hidden = true; root.classList.remove("won"); $("stick").classList.toggle("hint", !tried);
  say(tried ? "Get the rover out!" : "Drag up to climb out!", tried ? 2500 : 0); place(1); aim(1);
}
const X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3(), M = new THREE.Matrix4(), Q = new THREE.Quaternion();
function place(t) {
  const fx = Math.cos(s.a), fz = -Math.sin(s.a), at = (f, r) => height(d, s.x + fx * f - fz * r, s.z + fz * f + fx * r);
  if (s.air) { X.set(fx, clamp(s.vy * 0.06, -0.5, 0.5), fz).normalize(); Z.set(-fz, 0, fx); } else { X.set(fx * 2.4, at(1.2, 0) - at(-1.2, 0), fz * 2.4).normalize(); Z.set(-fz * 2, at(0, 1) - at(0, -1), fx * 2).normalize(); }
  Y.crossVectors(Z, X).normalize(); Z.crossVectors(X, Y); Q.setFromRotationMatrix(M.makeBasis(X, Y, Z));
  rover.g.quaternion.slerp(Q, t); rover.g.position.set(s.x, Math.max(s.y, (at(1.1, 0) + at(-1.1, 0)) / 2), s.z);
}
function aim(t) {
  const tall = innerHeight > innerWidth, far = tall ? 1.12 : 0.92, y = Math.max(s.y, -2.5);
  look.lerp(X.set(s.x, y + 1, s.z - (tall ? 3 : 4)), t);
  camera.position.set(look.x * 0.94, look.y + 7.6 * far, look.z + 13.5 * far); camera.lookAt(look);
  sun.target.position.set(s.x, 0, s.z - 4); sun.position.set(s.x - 20, 21, s.z + 3);
}
function win() {
  // Their place moves on only when they win the ditch they were up to, so a friend's challenge never skips any.
  if (n === (parseInt(store.get("rover-ditch") ?? "") || 0)) store.set("rover-ditch", n + 1);
  won = true; input.x = input.y = 0; input.boost = false; $("boost").classList.remove("on"); root.classList.add("won"); $("cheer").textContent = ["You did it!", "Rover rescued!", "Great driving!", "Super star!"][n % 4]; say(""); tune([523, 659, 784, 1047, 784, 1047]);
  for (let i = 0; i < 130; i++) toss(s.x, s.y + 2, s.z, (Math.random() - 0.5) * 12, 6 + Math.random() * 9, (Math.random() - 0.5) * 12, party[i % 6], 2 + Math.random() * 1.5, 1.7);
  setTimeout(() => { if (won && open) { $("win").hidden = false; $("next").focus({ preventScroll: true }); } }, 900);
}
function tick(dt) {
  clock += dt;
  if (held === null) { input.x = (keys.ArrowRight || keys.d ? 1 : 0) - (keys.ArrowLeft || keys.a ? 1 : 0); input.y = (keys.ArrowDown || keys.s ? 1 : 0) - (keys.ArrowUp || keys.w ? 1 : 0); }
  if (won) { input.x = input.y = 0; }
  if ((input.x || input.y || input.boost) && !tried) { tried = true; $("stick").classList.remove("hint"); say(""); }
  const before = s.out; drive(d, s, input, dt);
  if (won) { s.vx *= 0.9; s.vz *= 0.9; }
  if (s.out && !before) { say("You're out! Drive to the gold light!", 3500); tune([523, 659, 784]); helping = false; input.push = 0; }
  if (s.home && !won) win();
  if (!s.out && tried) {
    stuck += dt;
    if (!slid && stuck > 6) { slid = true; say("Roll back, then go up and hold BOOST!", 5000); }
    if (!helping && stuck > 24) { helping = true; say("Helper bots are coming to push!", 3500); tune([392, 523]); }
  }
  // helpers wait on the rim, run down to push, then hop when it works
  const fx = Math.cos(s.a), fz = -Math.sin(s.a), back = s.rev ? 1 : -1; let near = 0;
  bots.forEach((b, i) => {
    const side = i ? 0.7 : -0.7, w = helping ? { x: s.x + fx * back * 2.1 - fz * side, z: s.z + fz * back * 2.1 + fx * side } : won ? { x: s.x + (i ? 3.4 : -3.4), z: s.z + 1 } : b;
    const dx = w.x - b.x, dz = w.z - b.z, l = Math.hypot(dx, dz), go = Math.min(l, (helping ? 11 : 6) * dt); if (l > 0.01) { b.x += dx / l * go; b.z += dz / l * go; }
    if (helping && l < 1.2) near++;
    const hop = won ? Math.abs(Math.sin(clock * 7 + i)) * 1.1 : l > 0.3 ? Math.abs(Math.sin(clock * 14 + i)) * 0.25 : Math.max(0, Math.sin(clock * 2 + i * 2)) * 0.1;
    b.g.position.set(b.x, height(d, b.x, b.z) + hop, b.z); b.g.rotation.y = Math.atan2(-(s.z - b.z), s.x - b.x);
  });
  input.push = helping ? near * 1.1 : 0;

  place(1 - Math.exp(-14 * dt)); aim(1 - Math.exp(-5 * dt));
  const v = Math.hypot(s.vx, s.vz), work = Math.abs(s.gas);
  rover.wheels.forEach(w => { w.rotation.y = -s.spin; }); rover.body.position.y = work ? Math.sin(clock * 40) * 0.02 : 0;
  rover.head.rotation.y = Math.sin(clock * 0.9) * 0.35 * (1 - work); rover.flame.visible = s.boosting; rover.flame.scale.setScalar(0.8 + Math.random() * 0.5);
  if (work > 0.2 && !s.air && Math.random() < (s.boosting ? 0.95 : 0.45)) { const q = s.gas > 0 ? -1 : 1, r = Math.random() < 0.5 ? 0.86 : -0.86; toss(s.x + fx * q - fz * r, s.y + 0.25, s.z + fz * q + fx * r, fx * q * 4 + Math.random() - 0.5, 2 + Math.random() * 3, fz * q * 4 + Math.random() - 0.5, dirt, 0.8, 0.8); }
  if (s.landed && Math.abs(s.vy) > 1) for (let i = 0; i < 10; i++) toss(s.x, s.y + 0.2, s.z, (Math.random() - 0.5) * 7, 2 + Math.random() * 2, (Math.random() - 0.5) * 7, dirt, 0.7, 1);
  bit.forEach((b, i) => { if (b.life > 0) { b.life -= dt; b.vy -= 11 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; b.r += dt * 8; } dummy.position.set(b.x || 0, b.y || 0, b.z || 0); dummy.rotation.set(b.r || 0, b.r || 0, 0); dummy.scale.setScalar(b.life > 0 ? Math.min(1, b.life * 3) * b.size : 0); dummy.updateMatrix(); bits.setMatrixAt(i, dummy.matrix); }); bits.instanceMatrix.needsUpdate = true;
  ring.scale.setScalar(1 + Math.sin(clock * 3) * 0.05); $("boost").style.setProperty("--e", Math.round(s.energy * 100) + "%");
  if (ac) { const t = ac.currentTime; engine.frequency.setTargetAtTime(48 + work * 34 + v * 7 + (s.boosting ? 45 : 0), t, 0.06); gain.gain.setTargetAtTime(muted || won ? 0 : 0.025 + work * 0.05, t, 0.08); boostGain.gain.setTargetAtTime(s.boosting && !muted ? 0.13 : 0, t, 0.05); }
}

// ---- hands: drag anywhere to steer, hold the button to boost
let held = null, from = null;
const stick = $("stick"), knob = $("knob");
stage.addEventListener("pointerdown", e => {
  wake(); if (held !== null || won) return; e.preventDefault(); held = e.pointerId; try { stage.setPointerCapture(held); } catch {}
  const r = stick.getBoundingClientRect(), c = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  from = Math.hypot(e.clientX - c.x, e.clientY - c.y) < 85 ? c : { x: e.clientX, y: e.clientY }; steer(e);
});
function steer(e) { if (e.pointerId !== held) return; let x = (e.clientX - from.x) / 48, y = (e.clientY - from.y) / 48; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } input.x = x; input.y = y; knob.style.transform = `translate(${x * 40}px,${y * 40}px)`; }
const drop = e => { if (e.pointerId !== held) return; held = null; input.x = input.y = 0; knob.style.transform = ""; };
stage.addEventListener("pointermove", steer); for (const k of ["pointerup", "pointercancel", "lostpointercapture"]) stage.addEventListener(k, drop);
const boost = on => { input.boost = on && !won; $("boost").classList.toggle("on", input.boost); };
$("boost").addEventListener("pointerdown", e => { e.preventDefault(); wake(); try { e.target.setPointerCapture(e.pointerId); } catch {} boost(true); }); for (const k of ["pointerup", "pointercancel", "lostpointercapture"]) $("boost").addEventListener(k, () => boost(false));
root.addEventListener("pointerup", wake); root.addEventListener("touchend", wake); root.addEventListener("contextmenu", e => e.preventDefault());
// A held finger must never start iPhone text selection or the magnifier. Tap buttons keep their click.
root.addEventListener("touchstart", e => { const b = e.target.closest?.("button"); if (!b || b === $("boost")) e.preventDefault(); }, { passive: false });
root.addEventListener("selectstart", e => e.preventDefault());
root.addEventListener("touchmove", e => e.preventDefault(), { passive: false }); root.addEventListener("gesturestart", e => e.preventDefault());
const key = e => e.key.length === 1 ? e.key.toLowerCase() : e.key;
root.addEventListener("keydown", e => { const onButton = e.target.closest?.("button") && e.target !== $("boost"); keys[key(e)] = true; if (e.key.startsWith("Arrow") || (onButton && e.repeat)) e.preventDefault(); /* a boost key still held at the win must not press Next */ if (e.key === " " && !onButton) { e.preventDefault(); boost(true); } wake(); });
// On the page, not the dialog: a win hides the focused button, and a release in that gap still counts.
document.addEventListener("keyup", e => { keys[key(e)] = false; if (e.key === " ") boost(false); });
const calm = () => { for (const k in keys) keys[k] = false; boost(false); if (held !== null) drop({ pointerId: held }); }; addEventListener("blur", calm); document.addEventListener("visibilitychange", () => { if (document.hidden) { calm(); ac?.suspend(); } else if (open) ac?.resume().catch(() => {}); });
$("next").addEventListener("click", () => { n++; begin(); }); $("again").addEventListener("click", begin);
$("paint").addEventListener("click", () => { paint = (paint + 1) % COLORS.length; store.set("rover-paint", paint); coat(); tune([660]); stage.focus({ preventScroll: true }); });
$("mute").addEventListener("click", () => { muted = !muted; store.set("rover-mute", muted ? "1" : "0"); showMute(); stage.focus({ preventScroll: true }); });

function resize() { const w = innerWidth, h = innerHeight; if (!w || !h) return; renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
addEventListener("resize", resize);
let last = 0, owed = 0;
function frame(t) { if (!open) return; requestAnimationFrame(frame); owed = Math.min(owed + (t - last) / 1000, 0.1); last = t; while (owed >= 1 / 60) { tick(1 / 60); owed -= 1 / 60; } renderer.render(scene, camera); }

return {
	/** The ditch being played, counting from 1. */
	get ditch() { return n + 1; },
	/** @param {number} [ditch] which ditch to start in, counting from 1; otherwise the one they reached last */
	play(ditch) {
		n = Math.max(0, (ditch || parseInt(store.get("rover-ditch") ?? "") + 1 || 1) - 1);
		open = true; owed = 0; last = performance.now(); resize(); begin(); wake(); requestAnimationFrame(frame);
	},
	close() { open = false; calm(); ac?.suspend(); },
};
}
