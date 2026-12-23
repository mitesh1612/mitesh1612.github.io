/**
 * Small synthesized UI sounds (no audio files). Off by default; the
 * speaker toggle turns them on and the choice is remembered.
 */

import { readSetting, writeSetting } from "./storage";

const storageKey = "sound";
let soundOn: boolean | undefined;
let context: AudioContext | undefined;

export function isSoundOn(): boolean {
  soundOn ??= readSetting(storageKey) === "on";
  return soundOn;
}

export function setSoundOn(on: boolean): void {
  soundOn = on;
  writeSetting(storageKey, on ? "on" : "off");
}

export type Sound = "key" | "detent" | "switch";

const presets: Record<Sound, { frequency: number; duration: number; gain: number }> = {
  key: { frequency: 180, duration: 0.05, gain: 0.35 },
  detent: { frequency: 1400, duration: 0.012, gain: 0.12 },
  switch: { frequency: 520, duration: 0.025, gain: 0.2 },
};

/** Plays a click if sounds are on. Never throws: sound is optional. */
export function play(sound: Sound): void {
  if (!isSoundOn()) return;
  try {
    synthesize(sound);
  } catch {
    // Audio unavailable; the click is decoration only.
  }
}

/** A short filtered noise burst over a quick pitch drop, like a plastic click. */
function synthesize(sound: Sound): void {
  context ??= new AudioContext();
  const { frequency, duration, gain } = presets[sound];
  const now = context.currentTime;

  const envelope = context.createGain();
  envelope.gain.setValueAtTime(gain, now);
  envelope.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  envelope.connect(context.destination);

  const tone = context.createOscillator();
  tone.type = "triangle";
  tone.frequency.setValueAtTime(frequency, now);
  tone.frequency.exponentialRampToValueAtTime(frequency / 2, now + duration);
  tone.connect(envelope);

  const noise = context.createBufferSource();
  const samples = Math.ceil(context.sampleRate * duration);
  const buffer = context.createBuffer(1, samples, context.sampleRate);
  const channel = buffer.getChannelData(0);
  for (let i = 0; i < samples; i++) channel[i] = (Math.random() * 2 - 1) * (1 - i / samples);
  noise.buffer = buffer;

  const filter = context.createBiquadFilter();
  filter.type = "highpass";
  filter.frequency.value = 2000;
  noise.connect(filter).connect(envelope);

  tone.start(now);
  noise.start(now);
  tone.stop(now + duration);
}
