/**
 * 魚缸玻璃除藻互動清潔模組（Algae Layer + 磁力刷）
 * 在全螢幕玻璃邊緣自然生長細微綠藻，切換除藻模式後可用滑鼠/觸控來回擦拭恢復晶瑩剔透
 */
export class AlgaeCleaner {
  constructor(canvas, audio, onCleanChange, onSparkleClean) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.audio = audio;
    this.onCleanChange = onCleanChange || (() => {});
    this.onSparkleClean = onSparkleClean || (() => {});

    this.active = false;
    this.autoClean = false;
    this.isScrubbing = false;
    this.lastPos = null;
    this.cleanliness = 100;
    this.growthTimer = null;

    this._resize();
    window.addEventListener("resize", () => this._resize());
    this._bindEvents();

    // 緩慢自然生長微量邊緣水藻（若已升級自動清潔則永遠不長藻）
    this.growthTimer = setInterval(() => {
      if (!this.active && !this.autoClean && this.cleanliness > 45) {
        this.growAlgae(6);
      }
    }, 22000);
  }

  /**
   * 升級／切換自動清潔過濾系統（開啟後立即清光並永久維持 100% 潔淨、永不長藻）
   */
  setAutoClean(enabled) {
    this.autoClean = Boolean(enabled);
    if (this.autoClean) {
      this.setActive(false);
      this.clearAll();
    }
  }

  _resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    // 保存現有畫布內容避免縮放清空
    let backup = null;
    if (this.canvas.width > 0 && this.canvas.height > 0) {
      backup = document.createElement("canvas");
      backup.width = this.canvas.width;
      backup.height = this.canvas.height;
      backup.getContext("2d").drawImage(this.canvas, 0, 0);
    }
    this.canvas.width = w;
    this.canvas.height = h;
    if (backup) {
      this.ctx.drawImage(backup, 0, 0, w, h);
    }
  }

  /**
   * 切換磁力刷除藻模式（開啟時允許畫布接收擦拭事件）
   */
  setActive(active) {
    this.active = active;
    this.canvas.classList.toggle("scrub-active", active);
    if (active && this.cleanliness > 92) {
      // 若目前玻璃非常乾淨，主動在邊緣撒上一層明顯水藻讓使用者立刻體驗擦拭樂趣
      this.growAlgae(45);
    }
  }

  /**
   * 在玻璃四周邊緣自然生成柔和淡綠水藻斑點
   */
  growAlgae(spots = 32) {
    if (this.autoClean) return;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const ctx = this.ctx;
    ctx.save();
    ctx.globalCompositeOperation = "source-over";

    for (let i = 0; i < spots; i++) {
      // 偏好長在玻璃四周邊緣與角落
      let x, y;
      const edge = Math.floor(Math.random() * 4);
      const bandX = Math.min(w * 0.22, 220);
      const bandY = Math.min(h * 0.22, 180);
      if (edge === 0) {
        x = Math.random() * w;
        y = Math.random() * bandY;
      } else if (edge === 1) {
        x = Math.random() * w;
        y = h - Math.random() * bandY;
      } else if (edge === 2) {
        x = Math.random() * bandX;
        y = Math.random() * h;
      } else {
        x = w - Math.random() * bandX;
        y = Math.random() * h;
      }

      const r = 16 + Math.random() * 46;
      const grad = ctx.createRadialGradient(x, y, 2, x, y, r);
      grad.addColorStop(0, "rgba(101, 163, 13, 0.28)");
      grad.addColorStop(0.55, "rgba(77, 124, 15, 0.16)");
      grad.addColorStop(1, "rgba(77, 124, 15, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    this._recalcCleanliness();
  }

  clearAll() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.cleanliness = 100;
    this.onCleanChange(100);
  }

  _bindEvents() {
    this.canvas.addEventListener("pointerdown", (e) => {
      if (!this.active) return;
      this.isScrubbing = true;
      this.canvas.setPointerCapture(e.pointerId);
      this.lastPos = { x: e.clientX, y: e.clientY };
      this._eraseAt(e.clientX, e.clientY);
    });

    this.canvas.addEventListener("pointermove", (e) => {
      if (!this.active || !this.isScrubbing) return;
      this._eraseLine(this.lastPos, { x: e.clientX, y: e.clientY });
      this.lastPos = { x: e.clientX, y: e.clientY };
      if (Math.random() < 0.22) {
        this.audio.playBubble(0.025);
      }
    });

    const endScrub = (e) => {
      if (!this.isScrubbing) return;
      this.isScrubbing = false;
      this.lastPos = null;
      try {
        this.canvas.releasePointerCapture(e.pointerId);
      } catch (_) {
        // 忽略
      }
      this._recalcCleanliness(true);
    };

    this.canvas.addEventListener("pointerup", endScrub);
    this.canvas.addEventListener("pointercancel", endScrub);
  }

  _eraseAt(x, y) {
    const ctx = this.ctx;
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    const r = 56;
    const grad = ctx.createRadialGradient(x, y, r * 0.45, x, y, r);
    grad.addColorStop(0, "rgba(0,0,0,1)");
    grad.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  _eraseLine(p1, p2) {
    const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
    const steps = Math.max(1, Math.ceil(dist / 16));
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      this._eraseAt(p1.x + (p2.x - p1.x) * t, p1.y + (p2.y - p1.y) * t);
    }
  }

  /**
   * 抽樣計算目前玻璃潔淨度（0~100%）
   */
  _recalcCleanliness(checkComplete = false) {
    const w = this.canvas.width;
    const h = this.canvas.height;
    if (w === 0 || h === 0) return;

    const sample = document.createElement("canvas");
    sample.width = 64;
    sample.height = 36;
    const sCtx = sample.getContext("2d");
    sCtx.drawImage(this.canvas, 0, 0, 64, 36);
    const data = sCtx.getImageData(0, 0, 64, 36).data;

    let alphaSum = 0;
    const totalPixels = 64 * 36;
    for (let i = 3; i < data.length; i += 4) {
      alphaSum += data[i];
    }
    const avgAlpha = alphaSum / (totalPixels * 255);
    // 將平均不透明度映射為直覺的潔淨度百分比
    const clean = Math.max(0, Math.min(100, Math.round(100 - avgAlpha * 420)));
    this.cleanliness = clean;
    this.onCleanChange(clean);

    if (checkComplete && this.active && clean >= 96) {
      this.clearAll();
      this.onSparkleClean();
    }
  }
}
