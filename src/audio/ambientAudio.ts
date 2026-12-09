/**
 * Lightweight procedural Web Audio ambient rain & room hum synthesizer.
 * Zero external audio assets; starts/stops cleanly on user toggle.
 */
class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private sourceNode: AudioBufferSourceNode | null = null;
  private running = false;

  start(rainActive: boolean) {
    if (this.running || typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    try {
      this.ctx = new AudioCtx();
      const bufferSize = this.ctx.sampleRate * 2;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);

      // Pink-ish filtered noise for soft rain ambience
      let b0 = 0,
        b1 = 0,
        b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99765 * b0 + white * 0.099046;
        b1 = 0.963 * b1 + white * 0.2965164;
        b2 = 0.57 * b2 + white * 1.0526913;
        output[i] = (b0 + b1 + b2 + white * 0.1848) * 0.04;
      }

      const source = this.ctx.createBufferSource();
      source.buffer = noiseBuffer;
      source.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = rainActive ? 950 : 320;

      const gain = this.ctx.createGain();
      gain.gain.value = rainActive ? 0.22 : 0.08;

      source.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      source.start();

      this.sourceNode = source;
      this.masterGain = gain;
      this.running = true;
    } catch {
      this.stop();
    }
  }

  updateRain(rainActive: boolean) {
    if (!this.masterGain || !this.ctx) return;
    this.masterGain.gain.setTargetAtTime(rainActive ? 0.22 : 0.08, this.ctx.currentTime, 0.25);
  }

  stop() {
    this.running = false;
    try {
      this.sourceNode?.stop();
      this.sourceNode?.disconnect();
      this.masterGain?.disconnect();
      void this.ctx?.close();
    } catch {
      // Ignore cleanup errors
    }
    this.sourceNode = null;
    this.masterGain = null;
    this.ctx = null;
  }
}

export const ambientAudio = new AmbientAudioEngine();
