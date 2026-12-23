# Procedural audio

Use this reference in phase 4. The aim is a sound world that belongs to the experience: continuous atmosphere, responsive events, and textures that make materials feel present. Web Audio is a first-class medium here, not a fallback.

## Design the sound map first

Write down the roles before writing audio code:

| Role | Examples | Behavior |
| --- | --- | --- |
| BGM | a composed theme, drone, or repeating musical cell | continuous, governed by a mute and volume control |
| Ambience | rain, room tone, wind, distant appliances | continuous, quieter than events, changes when the scene changes |
| Event / ASMR | drip, sizzle, bubble, bite, leaf lift, steam | triggered by a specific visible action |

Then map each visible event to its sound:

| Visible event | Sound material | Trigger |
| --- | --- | --- |
| oil bead falls | short drip with a small resonant tail | same scheduler/event as the visual drop |
| lid lifts; steam rises | filtered noise swell | steam start |
| food is bitten | short crisp transient, low thump, crumb tail | bite state begins |

If an event has no sound, that may be correct. The problem is claiming a pairing that does not exist. Do not use sound to hide a weak visual action.

## Architecture

Use one AudioContext for the experience.

```text
AudioContext
  ├─ master gain ── destination
  ├─ bgm gain ───── master
  ├─ ambience gain ─ master
  └─ event gain ──── master
```

Advantages:

- one persistent mute and volume surface;
- independent role levels;
- smooth role changes without restarting the whole graph;
- one lifecycle to suspend and dispose.

Start audio only in response to a user gesture. Create the context, then resume it in the same interaction:

```js
let audioContext = null;

async function unlockAudio() {
  audioContext ??= new AudioContext({ latencyHint: 'interactive' });
  if (audioContext.state === 'suspended') await audioContext.resume();
  return audioContext;
}
```

Do not construct an AudioContext at page load just to check for a gesture. Browsers may keep it suspended; more importantly, the experience should not pretend audio has started when the user has not agreed to it.

## Synthesizing material

Noise is the raw material for weather, steam, oil, and many food sounds. Shape it with filters and envelopes.

```js
export function createNoiseBuffer(ctx, seconds = 2, color = 'pink') {
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  let last = 0;

  for (let i = 0; i < length; i += 1) {
    const white = Math.random() * 2 - 1;

    if (color === 'pink') {
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.963 * b1 + white * 0.2965164;
      b2 = 0.57 * b2 + white * 1.0526913;
      data[i] = (b0 + b1 + b2 + white * 0.1848) * 0.11;
    } else if (color === 'brown') {
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    } else {
      data[i] = white * 0.25;
    }
  }

  return buffer;
}
```

A short event grain:

```js
export function scheduleGrain(ctx, destination, buffer, when, options = {}) {
  const {
    frequency = 1800,
    q = 1.2,
    gain = 0.15,
    decay = 0.09,
  } = options;

  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.playbackRate.value = 0.8 + Math.random() * 0.35;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = frequency;
  filter.Q.value = q;

  const amp = ctx.createGain();
  const t = Math.max(when, ctx.currentTime);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(Math.max(gain, 0.0002), t + 0.006);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + decay);

  source.connect(filter);
  filter.connect(amp);
  amp.connect(destination);
  source.start(t);
  source.stop(t + decay + 0.03);
}
```

A sustained bed:

```js
export function startAmbientNoise(ctx, destination, buffer, options = {}) {
  const { lowpass = 700, gain = 0.08 } = options;

  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = lowpass;

  const amp = ctx.createGain();
  amp.gain.value = gain;

  source.connect(filter);
  filter.connect(amp);
  amp.connect(destination);
  source.start();

  return () => {
    source.stop();
    source.disconnect();
    filter.disconnect();
    amp.disconnect();
  };
}
```

These are starting materials, not presets. Vary playback rate, filter center, Q, duration, and envelope to make a family of sounds. A small number of related grains usually feels more coherent than a large folder of unrelated samples.

## Recipes

- **Rain**: brown/pink noise through a lowpass or gentle bandpass, a slow gain LFO, and sparse short grains for drops. Keep the bed behind the foreground.
- **Wind**: band-limited noise with a slow LFO on filter frequency and gain. Use the interaction's energy as an input to filter or gain, not as a binary on/off.
- **Steam / breath**: high-passed noise with a slow swell and a short fade-out. Avoid a sharp attack unless the visual event is abrupt.
- **Oil sizzle**: band-passed noise around 2–6 kHz, with random micro-grains. Use a high-pass to remove unrelated rumble.
- **Bubble**: short sine/noise bursts with a pitch rise and fast decay; vary timing so it does not become a metronome.
- **Crisp bite**: a very short broadband transient plus a lower body thump and a decaying crumb tail. The transient carries the "snap"; the tail carries material.
- **Soft / sticky**: longer, lower, more filtered grains with little high-frequency energy. Avoid the same transient used for crisp textures.

The more a sound is supposed to feel like ASMR, the more the details matter: texture, timing, small variations, and restraint. Keep levels low enough that the experience does not become fatiguing.

## Lifecycle and safety

- Do not autoplay. Start after a clear user gesture and provide an immediate mute control.
- Save a user's mute/volume preference only if that memory is useful. Do not store unexpected data.
- Disconnect nodes and stop sources when scenes unmount. Long loops must not accumulate.
- Suspend the context when the tab is hidden and resume it only when appropriate.
- Use short gain ramps to avoid clicks. Do not schedule an abrupt `gain.value = 0` on a live source.
- Use recorded music only with a clear license. Original compositions and generated audio must be documented, and you must not sample a copyrighted track.
- If audio fails to start or is unsupported, the experience must remain understandable and usable.
- Check that your sound map matches your visual timing. Do not schedule sounds seconds ahead or behind due to mismatched clocks.

## Gate

- Audio begins only after a gesture, and mute/volume are reachable.
- Role buses and scene transitions do not leak or stack old sources.
- Visible actions and event sounds are triggered by the same state change.
- The experience remains legible when muted and when Web Audio is unavailable.
- Levels are checked for obvious clipping; high-volume surprises are removed.
- The sound map, controls, sources/licenses, and fallback behavior are recorded in `docs/experience-spec.md`.
