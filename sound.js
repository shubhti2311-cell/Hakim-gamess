// All audio is synthesised with Web Audio: nothing to download.
let ctx, master, timer, step = 0, nextAt = 0, muted = false;

export function unlock() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  if (!ctx) {
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 1;
    master.connect(ctx.destination);
  }
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
  if (!timer) { nextAt = ctx.currentTime; timer = setInterval(schedule, 80); }
}

export function setMuted(m) {
  muted = m;
  if (master) master.gain.value = m ? 0 : 1;
}

function tone(freq, at, dur, type = 'square', vol = 0.08, slideTo) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, at);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, at + dur);
  g.gain.setValueAtTime(vol, at);
  g.gain.exponentialRampToValueAtTime(0.001, at + dur);
  o.connect(g).connect(master);
  o.start(at);
  o.stop(at + dur + 0.02);
}

// Bouncy dhol-and-toy-synth loop.
const MELODY = [523, 0, 659, 784, 0, 659, 587, 0, 523, 587, 659, 0, 392, 0, 440, 494];
function schedule() {
  if (ctx.state !== 'running' || document.hidden) { nextAt = ctx.currentTime; return; }
  while (nextAt < ctx.currentTime + 0.2) {
    const i = step % 16;
    if (i % 4 === 0) tone(140, nextAt, 0.18, 'sine', 0.22, 45);
    if (i % 8 === 3 || i % 8 === 6) tone(300, nextAt, 0.07, 'triangle', 0.1, 180);
    if (i % 4 === 2) tone(i < 8 ? 131 : 98, nextAt, 0.16, 'triangle', 0.12);
    if (MELODY[i]) tone(MELODY[i], nextAt, 0.11, 'square', 0.025);
    nextAt += 0.15; step++;
  }
}

export function sfx(name) {
  if (!ctx) return;
  const t = ctx.currentTime;
  if (name === 'tap') tone(700, t, 0.07, 'sine', 0.15, 1100);
  if (name === 'angry') [0, 0.22, 0.44].forEach((d, i) => tone(330 - i * 60, t + d, i === 2 ? 0.6 : 0.2, 'sawtooth', 0.13, i === 2 ? 80 : undefined));
  if (name === 'drama') { tone(220, t, 0.25, 'sawtooth', 0.11); tone(311, t + 0.25, 0.5, 'sawtooth', 0.11, 290); }
  if (name === 'happy') [523, 659, 784, 1047].forEach((f, i) => tone(f, t + i * 0.08, 0.18, 'square', 0.09));
  if (name === 'win') [523, 523, 523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, t + i * 0.13, i === 7 ? 0.8 : 0.14, 'square', 0.12));
}
