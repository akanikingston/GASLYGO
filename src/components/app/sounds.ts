'use client';

/**
 * Lightweight Web Audio sound engine for GASLY.
 * All tones are synthesised at runtime — no audio files to download.
 * Browsers require a user gesture before audio can play, so call
 * unlockAudio() from a click/tap handler (e.g. "Place Order", "Go online").
 */

let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

/** Resume/prime the audio context from within a user gesture. */
export function unlockAudio() {
  getCtx();
}

function noiseBuffer(c: AudioContext, seconds: number) {
  const buffer = c.createBuffer(1, Math.floor(c.sampleRate * seconds), c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

/**
 * Heavy truck key ignition: the key-turn click, a slow deep diesel
 * starter cranking ("rr-rr-rr"), then the engine catching into a
 * low rumbling diesel idle. Plays when a rider accepts the ride.
 */
export function playCarStart() {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime;

  // 1) key-turn click (short bright noise tick)
  const clickSrc = c.createBufferSource();
  clickSrc.buffer = noiseBuffer(c, 0.05);
  const clickHp = c.createBiquadFilter();
  clickHp.type = 'highpass';
  clickHp.frequency.value = 2400;
  const clickGain = c.createGain();
  clickGain.gain.setValueAtTime(0.14, now);
  clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
  clickSrc.connect(clickHp);
  clickHp.connect(clickGain);
  clickGain.connect(c.destination);
  clickSrc.start(now);
  clickSrc.stop(now + 0.05);

  // 2) heavy diesel starter cranks — slower, deeper "rr-rr-rr"
  const crankStart = now + 0.14;
  const chugs = 8;
  const chugGap = 0.19; // slower than a car → heavier truck starter
  for (let i = 0; i < chugs; i++) {
    const t = crankStart + i * chugGap;

    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.24, t + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, t + chugGap * 0.88);
    g.connect(c.destination);

    // deep growl of the truck starter (lower than a car)
    const osc = c.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(42, t);
    osc.frequency.linearRampToValueAtTime(78, t + 0.09);
    osc.frequency.linearRampToValueAtTime(50, t + chugGap * 0.88);
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 480;
    osc.connect(lp);
    lp.connect(g);
    osc.start(t);
    osc.stop(t + chugGap);

    // sub layer for extra weight
    const sub = c.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(30, t);
    sub.frequency.linearRampToValueAtTime(46, t + 0.09);
    const subg = c.createGain();
    subg.gain.setValueAtTime(0.16, t);
    subg.gain.exponentialRampToValueAtTime(0.0001, t + chugGap * 0.8);
    sub.connect(subg);
    subg.connect(c.destination);
    sub.start(t);
    sub.stop(t + chugGap);

    // gritty diesel clatter on each chug
    const n = c.createBufferSource();
    n.buffer = noiseBuffer(c, chugGap);
    const nbp = c.createBiquadFilter();
    nbp.type = 'bandpass';
    nbp.frequency.value = 1050;
    nbp.Q.value = 0.7;
    const ng = c.createGain();
    ng.gain.setValueAtTime(0.1, t);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + chugGap * 0.7);
    n.connect(nbp);
    nbp.connect(ng);
    ng.connect(c.destination);
    n.start(t);
    n.stop(t + chugGap);
  }

  // 3) engine catches → deep diesel rev → settle to low rumbling idle
  const catchAt = crankStart + chugs * chugGap;
  const master = c.createGain();
  master.gain.setValueAtTime(0.0001, catchAt);
  master.connect(c.destination);

  const eng = c.createOscillator();
  eng.type = 'sawtooth';
  eng.frequency.setValueAtTime(55, catchAt);
  eng.frequency.exponentialRampToValueAtTime(110, catchAt + 0.3); // catch/rev
  eng.frequency.exponentialRampToValueAtTime(52, catchAt + 1.2);  // low idle

  const englp = c.createBiquadFilter();
  englp.type = 'lowpass';
  englp.frequency.setValueAtTime(620, catchAt);
  englp.frequency.linearRampToValueAtTime(360, catchAt + 1.2);

  // slow diesel chug modulation on the idle
  const rumble = c.createOscillator();
  rumble.type = 'sine';
  rumble.frequency.value = 14;
  const rumbleGain = c.createGain();
  rumbleGain.gain.value = 16;
  rumble.connect(rumbleGain);
  rumbleGain.connect(eng.frequency);

  eng.connect(englp);
  englp.connect(master);

  master.gain.linearRampToValueAtTime(0.26, catchAt + 0.14);
  master.gain.linearRampToValueAtTime(0.18, catchAt + 0.9);
  master.gain.exponentialRampToValueAtTime(0.0001, catchAt + 1.5);

  rumble.start(catchAt);
  eng.start(catchAt);
  rumble.stop(catchAt + 1.55);
  eng.stop(catchAt + 1.55);
}

/** Hissing LPG whoosh. Plays when the cylinder is being refilled at the station. */
export function playGasRefill() {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime;

  const src = c.createBufferSource();
  src.buffer = noiseBuffer(c, 1.9);

  const bp = c.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(550, now);
  bp.frequency.linearRampToValueAtTime(1700, now + 0.9);
  bp.frequency.linearRampToValueAtTime(650, now + 1.7);
  bp.Q.value = 1.1;

  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, now);
  g.gain.linearRampToValueAtTime(0.19, now + 0.22);
  g.gain.linearRampToValueAtTime(0.17, now + 1.25);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 1.85);

  src.connect(bp);
  bp.connect(g);
  g.connect(c.destination);

  src.start(now);
  src.stop(now + 1.9);
}

/** Classic two-tone car horn. Plays when the rider arrives at the delivery address. */
export function playHorn() {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime;

  const beep = (start: number, dur: number) => {
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(0.16, start + 0.02);
    g.gain.setValueAtTime(0.16, start + dur - 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    g.connect(c.destination);
    [440, 554.37].forEach((f) => {
      const o = c.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = f;
      o.connect(g);
      o.start(start);
      o.stop(start + dur);
    });
  };

  beep(now, 0.26);
  beep(now + 0.34, 0.5);
}

/**
 * Urgent repeating alarm. Plays for the gas station when a new customer
 * order arrives in the queue — more insistent than the rider's soft bell.
 */
export function playOrderAlarm() {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime;

  // three rising warble bursts
  const burst = (start: number) => {
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(0.2, start + 0.02);
    g.gain.setValueAtTime(0.2, start + 0.16);
    g.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);
    g.connect(c.destination);

    const o = c.createOscillator();
    o.type = 'square';
    o.frequency.setValueAtTime(784, start);       // G5
    o.frequency.setValueAtTime(1047, start + 0.11); // C6
    o.connect(g);
    o.start(start);
    o.stop(start + 0.22);
  };

  burst(now);
  burst(now + 0.28);
  burst(now + 0.56);
}

/** Bright two-note chime. Plays for the rider on a new ride request. */
export function playBell() {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime;

  const ding = (start: number) => {
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(0.22, start + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, start + 0.6);
    g.connect(c.destination);
    [880, 1320].forEach((f, i) => {
      const o = c.createOscillator();
      o.type = 'sine';
      o.frequency.value = f;
      const og = c.createGain();
      og.gain.value = i === 0 ? 1 : 0.5;
      o.connect(og);
      og.connect(g);
      o.start(start);
      o.stop(start + 0.6);
    });
  };

  ding(now);
  ding(now + 0.27);
}
