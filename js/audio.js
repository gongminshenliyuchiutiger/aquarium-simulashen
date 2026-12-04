/**
 * 水下環境音效合成模組（Web Audio API 程序化生成，無需外部音檔）
 * 提供：三種水下環境音景（氣泡水流／深海共鳴／靜謐水滴）、氣泡啵啵聲、投餵水聲、輕點玻璃漣漪音、重設水花音
 */
export class AquariumAudio {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.soundscape = "bubbles"; // bubbles | deep | zen
    this.bubbleIntensity = 1.0; // 0.0 ~ 2.0，聯動氣泡打氣強度滑桿
    this.masterGain = null;
    this.ambientGain = null;
    this.ambientFilter = null;
    this.ambientSource = null;
    this.deepOsc = null;
    this.deepGain = null;
    this.deepLfo = null;
    this.deepLfoGain = null;
    this.bubbleTimer = null;
    this.stopTimer = null;
  }

  /**
   * 取得目前音景與氣泡強度對應的環境濾波頻率與目標音量
   */
  _getAmbientParams() {
    const flowScale = 0.55 + Math.min(2, Math.max(0, this.bubbleIntensity)) * 0.45;
    if (this.soundscape === "deep") {
      return { freq: 210, vol: 0.24 * flowScale, deepVol: 0.055 };
    }
    if (this.soundscape === "zen") {
      return { freq: 620, vol: 0.11 * flowScale, deepVol: 0.0001 };
    }
    // bubbles（預設：清澈柔和氣泡水流）
    return { freq: 440, vol: 0.19 * flowScale, deepVol: 0.0001 };
  }

  /**
   * 確保 AudioContext 處於 running 狀態（符合各瀏覽器自動播放政策）
   */
  _ensureRunning() {
    if (!this.ctx) return false;
    if (this.ctx.state === "suspended" || this.ctx.state === "interrupted") {
      this.ctx.resume().catch(() => {
        // 忽略瀏覽器尚未授權時的錯誤
      });
    }
    return true;
  }

  /**
   * 聯動「氣泡打氣強度」滑桿（0.0 ~ 2.0）
   */
  setBubbleIntensity(intensity) {
    const clamped = Number.isFinite(intensity) ? Math.min(2, Math.max(0, intensity)) : 1.0;
    this.bubbleIntensity = clamped;
    if (this.enabled && this.ctx && this.ambientGain) {
      const { vol } = this._getAmbientParams();
      this.ambientGain.gain.setTargetAtTime(vol, this.ctx.currentTime, 0.2);
    }
  }

  /**
   * 切換水下環境音景模式（柔和氣泡水流 / 深海低頻共鳴 / 靜謐水滴禪音）
   */
  setSoundscape(mode, playPreview = false) {
    this.soundscape = ["bubbles", "deep", "zen"].includes(mode) ? mode : "bubbles";
    if (this.ctx && this.enabled) {
      this._ensureRunning();
      const now = this.ctx.currentTime;
      const { freq, vol, deepVol } = this._getAmbientParams();
      if (this.ambientFilter) {
        this.ambientFilter.frequency.setTargetAtTime(freq, now, 0.25);
      }
      if (this.ambientGain) {
        this.ambientGain.gain.setTargetAtTime(vol, now, 0.25);
      }
      if (this.deepGain) {
        this.deepGain.gain.setTargetAtTime(deepVol, now, 0.35);
      }
      // 立即重新排程隨機音景音效並播放代表性提示音
      if (this.bubbleTimer) {
        clearTimeout(this.bubbleTimer);
        this.bubbleTimer = null;
      }
      this._scheduleRandomBubbles();
      if (playPreview) {
        this._playSoundscapeAccent(0.11);
      }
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
    if (this.stopTimer) {
      clearTimeout(this.stopTimer);
      this.stopTimer = null;
    }

    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();

      // 建立主輸出匯流排與柔和動態壓縮器，避免多音效重疊破音
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.knee.value = 18;
      compressor.ratio.value = 4;
      compressor.attack.value = 0.005;
      compressor.release.value = 0.15;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.9;
      this.masterGain.connect(compressor);
      compressor.connect(this.ctx.destination);
    }

    this._ensureRunning();
    this.enabled = true;
    this._startAmbientWater();
    if (this.bubbleTimer) {
      clearTimeout(this.bubbleTimer);
      this.bubbleTimer = null;
    }
    this._scheduleRandomBubbles();
    // 開啟瞬間給予清脆水泡聽覺回饋，確認聲音正常運作
    this._playSoundscapeAccent(0.11);
  }

  disable() {
    this.enabled = false;
    if (this.bubbleTimer) {
      clearTimeout(this.bubbleTimer);
      this.bubbleTimer = null;
    }
    if (this.stopTimer) {
      clearTimeout(this.stopTimer);
      this.stopTimer = null;
    }
    if (this.ctx) {
      const now = this.ctx.currentTime;
      if (this.ambientGain) {
        this.ambientGain.gain.setTargetAtTime(0.0001, now, 0.18);
      }
      if (this.deepGain) {
        this.deepGain.gain.setTargetAtTime(0.0001, now, 0.18);
      }
    }
    this.stopTimer = setTimeout(() => {
      this.stopTimer = null;
      if (!this.enabled) {
        this._cleanupAmbientNodes();
      }
    }, 520);
  }

  _cleanupAmbientNodes() {
    const safeStop = (node) => {
      if (!node) return;
      try {
        node.stop();
      } catch (_) {
        // 忽略已停止的節點
      }
      try {
        node.disconnect();
      } catch (_) {
        // 忽略已中斷連接的節點
      }
    };
    const safeDisconnect = (node) => {
      if (!node) return;
      try {
        node.disconnect();
      } catch (_) {
        // 忽略
      }
    };

    safeStop(this.ambientSource);
    safeDisconnect(this.ambientFilter);
    safeDisconnect(this.ambientGain);
    safeStop(this.deepOsc);
    safeStop(this.deepLfo);
    safeDisconnect(this.deepLfoGain);
    safeDisconnect(this.deepGain);

    this.ambientSource = null;
    this.ambientFilter = null;
    this.ambientGain = null;
    this.deepOsc = null;
    this.deepLfo = null;
    this.deepLfoGain = null;
    this.deepGain = null;
  }

  /**
   * 生成低頻過濾的水下環境水流噪音（含深海共鳴層）
   */
  _startAmbientWater() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const { freq, vol, deepVol } = this._getAmbientParams();

    if (this.ambientSource && this.ambientGain && this.ambientFilter) {
      this.ambientFilter.frequency.setTargetAtTime(freq, now, 0.25);
      this.ambientGain.gain.setTargetAtTime(vol, now, 0.3);
      if (this.deepGain) {
        this.deepGain.gain.setTargetAtTime(deepVol, now, 0.35);
      }
      return;
    }

    // 產生 4 秒平滑布朗水流噪音緩衝（振幅正規化以確保各裝置皆清晰可聞）
    const bufferSize = this.ctx.sampleRate * 4;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    let peak = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.035 * white) / 1.035;
      data[i] = lastOut;
      const abs = Math.abs(lastOut);
      if (abs > peak) peak = abs;
    }
    const norm = peak > 0.0001 ? 0.65 / peak : 1.0;
    for (let i = 0; i < bufferSize; i++) {
      data[i] *= norm;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = freq;
    filter.Q.value = 1.1;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.setTargetAtTime(vol, now, 0.35);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);

    // 深海共鳴低頻層（切換至 deep 音景時平滑浮現）
    const deepOsc = this.ctx.createOscillator();
    deepOsc.type = "sine";
    deepOsc.frequency.value = 72;

    const deepLfo = this.ctx.createOscillator();
    deepLfo.type = "sine";
    deepLfo.frequency.value = 0.16;
    const deepLfoGain = this.ctx.createGain();
    deepLfoGain.gain.value = 6;
    deepLfo.connect(deepLfoGain);
    deepLfoGain.connect(deepOsc.frequency);

    const deepGain = this.ctx.createGain();
    deepGain.gain.setValueAtTime(0.0001, now);
    deepGain.gain.setTargetAtTime(deepVol, now, 0.45);

    deepOsc.connect(deepGain);
    deepGain.connect(this.masterGain);
    deepOsc.start(now);
    deepLfo.start(now);

    this.ambientSource = noise;
    this.ambientFilter = filter;
    this.ambientGain = gain;
    this.deepOsc = deepOsc;
    this.deepLfo = deepLfo;
    this.deepLfoGain = deepLfoGain;
    this.deepGain = deepGain;
  }

  _scheduleRandomBubbles() {
    if (!this.enabled) return;
    // 依氣泡強度與音景動態調整觸發頻率
    const intensity = Math.max(0.25, this.bubbleIntensity);
    let baseDelay = 1200;
    let jitter = 1800;
    if (this.soundscape === "deep") {
      baseDelay = 1800;
      jitter = 2400;
    } else if (this.soundscape === "zen") {
      baseDelay = 1600;
      jitter = 2200;
    } else {
      baseDelay = 850 / intensity;
      jitter = 1500 / intensity;
    }

    const delay = Math.max(320, baseDelay + Math.random() * jitter);
    this.bubbleTimer = setTimeout(() => {
      if (!this.enabled) return;
      if (this.bubbleIntensity > 0 || this.soundscape !== "bubbles") {
        this._playSoundscapeAccent(0.065 + Math.random() * 0.045);
      }
      this._scheduleRandomBubbles();
    }, delay);
  }

  /**
   * 依目前音景播放代表性環境點綴音效
   */
  _playSoundscapeAccent(volume = 0.09) {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    if (this.soundscape === "zen") {
      this.playZenDrop(volume);
    } else if (this.soundscape === "deep") {
      this.playDeepBubble(volume);
    } else {
      this.playBubble(volume);
    }
  }

  /**
   * 單顆氣泡上升破裂的柔和「啵」聲
   */
  playBubble(volume = 0.09) {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    this._ensureRunning();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    // 將外部舊呼叫的微弱音量（如 0.03~0.06）平滑放大至清晰舒適範圍
    const targetVol = Math.min(0.22, Math.max(0.05, volume * 1.65));
    const baseFreq = 340 + Math.random() * 340;
    osc.type = "sine";
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.95, now + 0.095);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(targetVol, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.115);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.onended = () => {
      osc.disconnect();
      gain.disconnect();
    };
    osc.start(now);
    osc.stop(now + 0.125);
  }

  /**
   * 深海音景專用的低沉大氣泡聲
   */
  playDeepBubble(volume = 0.1) {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    this._ensureRunning();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    const baseFreq = 140 + Math.random() * 90;
    osc.type = "sine";
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.65, now + 0.18);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(Math.min(0.2, volume * 1.5), now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.onended = () => {
      osc.disconnect();
      gain.disconnect();
    };
    osc.start(now);
    osc.stop(now + 0.24);
  }

  /**
   * 靜謐禪音音景專用的清脆水滴聲
   */
  playZenDrop(volume = 0.09) {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    this._ensureRunning();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    const notes = [587.33, 659.25, 783.99, 880, 1046.5];
    const baseFreq = notes[Math.floor(Math.random() * notes.length)];
    osc.type = "sine";
    osc.frequency.setValueAtTime(baseFreq * 0.88, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.12, now + 0.06);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(Math.min(0.18, volume * 1.35), now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.onended = () => {
      osc.disconnect();
      gain.disconnect();
    };
    osc.start(now);
    osc.stop(now + 0.3);
  }

  /**
   * 投餵飼料時的輕盈水滴聲
   */
  playFeedDrop() {
    if (!this.enabled || !this.ctx) return;
    this._ensureRunning();
    for (let i = 0; i < 3; i++) {
      setTimeout(() => {
        if (this.enabled) this.playBubble(0.075);
      }, i * 65);
    }
  }

  /**
   * 輕敲魚缸或點擊水面的柔和漣漪共鳴音
   */
  playTapRipple() {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    this._ensureRunning();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(105, now + 0.19);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.15, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.onended = () => {
      osc.disconnect();
      gain.disconnect();
    };
    osc.start(now);
    osc.stop(now + 0.26);
  }

  /**
   * 一鍵重設魚缸時的清新流水回饋音
   */
  playResetSplash() {
    if (!this.enabled || !this.ctx) return;
    this._ensureRunning();
    [0, 70, 145, 230].forEach((delay, idx) => {
      setTimeout(() => {
        if (this.enabled) this.playBubble(0.065 + idx * 0.012);
      }, delay);
    });
  }
}
