/**
 * 水下環境音效合成模組（Web Audio API 程序化生成，無需外部音檔）
 * 提供：柔和過濾水流環境音、氣泡啵啵聲、投餵水聲、輕點玻璃漣漪音
 */
export class AquariumAudio {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.soundscape = "bubbles"; // bubbles | deep | zen
    this.ambientGain = null;
    this.ambientFilter = null;
    this.ambientSource = null;
    this.bubbleTimer = null;
  }

  /**
   * 切換水下環境音景模式（柔和氣泡水流 / 深海低頻共鳴 / 靜謐水滴禪音）
   */
  setSoundscape(mode) {
    this.soundscape = ["bubbles", "deep", "zen"].includes(mode) ? mode : "bubbles";
    if (this.ambientFilter && this.ctx) {
      const freq = this.soundscape === "deep" ? 180 : this.soundscape === "zen" ? 520 : 380;
      this.ambientFilter.frequency.setTargetAtTime(freq, this.ctx.currentTime, 0.3);
    }
    if (this.ambientGain && this.ctx && this.enabled) {
      const vol = this.soundscape === "zen" ? 0.025 : this.soundscape === "deep" ? 0.075 : 0.055;
      this.ambientGain.gain.setTargetAtTime(vol, this.ctx.currentTime, 0.3);
    }
  }

  /**
   * 切換音效開關（必須由使用者互動觸發以符合瀏覽器政策）
   */
  toggle() {
    if (this.enabled) {
      this.disable();
      return false;
    }
    this.enable();
    return true;
  }

  enable() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    this.enabled = true;
    this._startAmbientWater();
    this._scheduleRandomBubbles();
  }

  disable() {
    this.enabled = false;
    if (this.bubbleTimer) {
      clearTimeout(this.bubbleTimer);
      this.bubbleTimer = null;
    }
    if (this.ambientGain && this.ctx) {
      this.ambientGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.25);
    }
    setTimeout(() => {
      if (!this.enabled && this.ambientSource) {
        try {
          this.ambientSource.stop();
        } catch (_) {
          // 忽略已停止的音源錯誤
        }
        this.ambientSource = null;
      }
    }, 600);
  }

  /**
   * 生成低頻過濾的水下環境水流白噪音
   */
  _startAmbientWater() {
    if (!this.ctx) return;
    if (this.ambientSource) {
      this.ambientGain.gain.setTargetAtTime(0.055, this.ctx.currentTime, 0.4);
      return;
    }

    const bufferSize = this.ctx.sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      // 粉紅/布朗噪音平滑，模擬水下低沉水流
      data[i] = (lastOut + 0.03 * white) / 1.03;
      lastOut = data[i];
      data[i] *= 2.4;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = this.soundscape === "deep" ? 180 : this.soundscape === "zen" ? 520 : 380;
    filter.Q.value = 1.2;

    const gain = this.ctx.createGain();
    const targetVol = this.soundscape === "zen" ? 0.025 : this.soundscape === "deep" ? 0.075 : 0.055;
    gain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    gain.gain.setTargetAtTime(targetVol, this.ctx.currentTime, 0.5);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start();

    this.ambientSource = noise;
    this.ambientFilter = filter;
    this.ambientGain = gain;
  }

  _scheduleRandomBubbles() {
    if (!this.enabled) return;
    const delay = 900 + Math.random() * 2200;
    this.bubbleTimer = setTimeout(() => {
      if (!this.enabled) return;
      this.playBubble(0.03 + Math.random() * 0.03);
      this._scheduleRandomBubbles();
    }, delay);
  }

  /**
   * 單顆氣泡上升破裂的柔和「啵」聲
   */
  playBubble(volume = 0.05) {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    const baseFreq = 320 + Math.random() * 340;
    osc.type = "sine";
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.9, now + 0.09);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  }

  /**
   * 投餵飼料時的輕盈水滴聲
   */
  playFeedDrop() {
    if (!this.enabled || !this.ctx) return;
    for (let i = 0; i < 3; i++) {
      setTimeout(() => this.playBubble(0.045), i * 65);
    }
  }

  /**
   * 輕敲魚缸或點擊水面的柔和漣漪共鳴音
   */
  playTapRipple() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.18);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.24);
  }
}
