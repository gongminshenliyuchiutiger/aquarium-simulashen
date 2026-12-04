import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { FISH_SPECIES, createFishMesh, createDecorMesh, createFoodMesh } from "./aquarium-models.js";

const STORAGE_PREFIX = "aquarium_simulashen_v4_slot_";
const ACTIVE_SLOT_KEY = "aquarium_simulashen_active_slot";

/**
 * 燈光與水體氛圍預設集（預設為 Behind Glass 風格的清透玻璃日光）
 */
const LIGHT_PRESETS = {
  crystal: {
    bgTop: "#8ce2ee",
    bgMid: "#3da9bf",
    bgBottom: "#17677e",
    fogColor: 0x3ba6bc,
    fogDensity: 0.013,
    ambientSky: 0xdff9ff,
    ambientGround: 0xc2b295,
    ambientIntensity: 1.25,
    sunColor: 0xfffdf5,
    sunIntensity: 2.65,
    rimColor: 0x7dd3fc,
    rimIntensity: 0.9,
    rayColor: 0xe6fbff,
    rayOpacity: 0.14,
    causticOpacity: 0.24,
  },
  emerald: {
    bgTop: "#67c7b5",
    bgMid: "#227a72",
    bgBottom: "#0e4342",
    fogColor: 0x20736b,
    fogDensity: 0.016,
    ambientSky: 0xcffae8,
    ambientGround: 0x8f856b,
    ambientIntensity: 1.15,
    sunColor: 0xf4fff8,
    sunIntensity: 2.35,
    rimColor: 0x5eead4,
    rimIntensity: 0.85,
    rayColor: 0xb7f7de,
    rayOpacity: 0.13,
    causticOpacity: 0.22,
  },
  sunset: {
    bgTop: "#f5b98e",
    bgMid: "#5b6d8a",
    bgBottom: "#1b334d",
    fogColor: 0x455873,
    fogDensity: 0.017,
    ambientSky: 0xffe4c4,
    ambientGround: 0x9c8265,
    ambientIntensity: 1.1,
    sunColor: 0xffe59e,
    sunIntensity: 2.55,
    rimColor: 0xfb923c,
    rimIntensity: 0.95,
    rayColor: 0xfde68a,
    rayOpacity: 0.16,
    causticOpacity: 0.25,
  },
  ocean: {
    bgTop: "#0e3b70",
    bgMid: "#062147",
    bgBottom: "#020c1d",
    fogColor: 0x061d40,
    fogDensity: 0.026,
    ambientSky: 0x60a5fa,
    ambientGround: 0x1e3a5f,
    ambientIntensity: 0.85,
    sunColor: 0x93c5fd,
    sunIntensity: 1.85,
    rimColor: 0x818cf8,
    rimIntensity: 1.1,
    rayColor: 0x60a5fa,
    rayOpacity: 0.12,
    causticOpacity: 0.22,
  },
  sakura: {
    bgTop: "#f9a8d4",
    bgMid: "#9d4edd",
    bgBottom: "#3c1642",
    fogColor: 0x7b3b8c,
    fogDensity: 0.017,
    ambientSky: 0xfce7f3,
    ambientGround: 0xa78bfa,
    ambientIntensity: 1.12,
    sunColor: 0xfff1f2,
    sunIntensity: 2.35,
    rimColor: 0xf472b6,
    rimIntensity: 1.05,
    rayColor: 0xfbcfe8,
    rayOpacity: 0.16,
    causticOpacity: 0.24,
  },
  aurora: {
    bgTop: "#2dd4bf",
    bgMid: "#4338ca",
    bgBottom: "#0f172a",
    fogColor: 0x2a3180,
    fogDensity: 0.02,
    ambientSky: 0x5eead4,
    ambientGround: 0x6366f1,
    ambientIntensity: 1.05,
    sunColor: 0x99f6e4,
    sunIntensity: 2.1,
    rimColor: 0xc084fc,
    rimIntensity: 1.25,
    rayColor: 0x5eead4,
    rayOpacity: 0.16,
    causticOpacity: 0.26,
  },
  tropical: {
    bgTop: "#67e8f9",
    bgMid: "#06b6d4",
    bgBottom: "#0e7490",
    fogColor: 0x0891b2,
    fogDensity: 0.012,
    ambientSky: 0xecfeff,
    ambientGround: 0xd6c7a9,
    ambientIntensity: 1.32,
    sunColor: 0xffffff,
    sunIntensity: 2.75,
    rimColor: 0x22d3ee,
    rimIntensity: 0.95,
    rayColor: 0xcffafe,
    rayOpacity: 0.16,
    causticOpacity: 0.28,
  },
  amber: {
    bgTop: "#b45309",
    bgMid: "#5c2d0c",
    bgBottom: "#1f1207",
    fogColor: 0x4a250a,
    fogDensity: 0.022,
    ambientSky: 0xfcd34d,
    ambientGround: 0x78350f,
    ambientIntensity: 0.95,
    sunColor: 0xfde68a,
    sunIntensity: 2.15,
    rimColor: 0xf59e0b,
    rimIntensity: 0.9,
    rayColor: 0xfcd34d,
    rayOpacity: 0.14,
    causticOpacity: 0.2,
  },
};

/**
 * Aquarium Simulashen 3D 擬真水族箱核心引擎
 */
export class AquariumEngine {
  constructor(container, audio, onStatsUpdate) {
    this.container = container;
    this.audio = audio;
    this.onStatsUpdate = onStatsUpdate || (() => {});
    this.onCreatureRemoved = null;
    this.onCreatureSelected = null;
    this.onDecorSelected = null;
    this.onFrameUpdate = null;

    // 多組魚缸存檔槽狀態（1~6 號獨立主題缸）
    const savedSlot = parseInt(localStorage.getItem(ACTIVE_SLOT_KEY) || "1", 10);
    this.activeSlot = [1, 2, 3, 4, 5, 6].includes(savedSlot) ? savedSlot : 1;

    // 錄影狀態
    this.mediaRecorder = null;
    this.recordChunks = [];
    this.recordCanvas = null;
    this.recordCtx = null;
    this.recordWatermarkOpts = { showCopyright: true, showFacebook: true };
    this.nextFishId = 1;

    // 單隻生物檢視與跟隨／第一人稱視角狀態
    this.selectedFish = null;
    this.followingFish = null;
    this.followMode = "none"; // "none" | "third" | "fpv"

    // 造景進階編輯（選取、拖曳移動、旋轉、縮放）
    this.selectedDecor = null;
    this.isDraggingDecor = false;
    this.decorSelectionRing = null;

    // 魚缸內部三維尺寸
    this.tank = {
      width: 24,
      height: 12.2,
      depth: 13.5,
      sandY: -5.2,
      surfaceY: 5.6,
    };

    // 互動與系統狀態
    this.mode = "interact"; // interact | feed | decorate | remove
    this.selectedDecorType = "driftwood";
    this.selectedDecorScale = 1.0;
    this.selectedFeedType = "pellet";
    this.lightPreset = "crystal";
    this.bubbleIntensity = 1.0;
    this.swimSpeedScale = 1.0;
    this.totalFedCount = 0;

    // 場景實體清單
    this.fishes = [];
    this.decors = [];
    this.foods = [];
    this.bubbles = [];
    this.ripples = [];
    this.godRays = [];
    this.attractPoint = null;
    this.attractTimer = 0;

    // 指標偵測
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.pointerDownPos = { x: 0, y: 0 };
    this.ghostMesh = null;

    this.clock = new THREE.Clock();
    this.elapsed = 0;
    this.statsTimer = 0;

    this._initScene();
    this._initLighting();
    this._initEnvironment();
    this._initParticles();
    this._initControls();
    this._bindEvents();

    if (!this.loadFromStorage(this.activeSlot)) {
      this.setupSlotPreset(this.activeSlot);
    }

    this._initSelectionRing();
    this._animate();
  }

  _initSelectionRing() {
    const ringGeo = new THREE.RingGeometry(0.9, 1.15, 36);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.decorSelectionRing = new THREE.Mesh(ringGeo, ringMat);
    this.decorSelectionRing.visible = false;
    this.scene.add(this.decorSelectionRing);
  }

  _initScene() {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x3ba6bc, 0.013);

    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;

    this.camera = new THREE.PerspectiveCamera(44, w / h, 0.1, 140);
    this.camera.position.set(0, 0.3, 15.6);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: "high-performance",
    });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    this.container.appendChild(this.renderer.domElement);
  }

  _initLighting() {
    // 模擬上方亮白 LED 水族燈＋底部米白細砂自然漫反射
    this.ambientLight = new THREE.HemisphereLight(0xdff9ff, 0xc2b295, 1.25);
    this.scene.add(this.ambientLight);

    // 頂部主水源高顯色 LED 燈（高解析柔邊陰影）
    this.sunLight = new THREE.DirectionalLight(0xfffdf5, 2.65);
    this.sunLight.position.set(3.5, 19, 7);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.width = 2048;
    this.sunLight.shadow.mapSize.height = 2048;
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 38;
    const d = 15;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    this.scene.add(this.sunLight);

    // 前側柔和補光，突顯魚體鮮豔色澤與沉木紋理
    this.rimLight = new THREE.PointLight(0x7dd3fc, 0.9, 40);
    this.rimLight.position.set(-7, 2, 12);
    this.scene.add(this.rimLight);
  }

  _initEnvironment() {
    // 1. 清透水色漸層背景
    this.bgCanvas = document.createElement("canvas");
    this.bgCanvas.width = 32;
    this.bgCanvas.height = 256;
    this.bgTexture = new THREE.CanvasTexture(this.bgCanvas);
    this.bgTexture.colorSpace = THREE.SRGBColorSpace;
    this.scene.background = this.bgTexture;

    // 2. 起伏柔和的明亮米白細砂底床
    const sandGeo = new THREE.PlaneGeometry(this.tank.width + 6, this.tank.depth + 6, 56, 36);
    sandGeo.rotateX(-Math.PI / 2);
    const sp = sandGeo.attributes.position;
    for (let i = 0; i < sp.count; i++) {
      const x = sp.getX(i);
      const z = sp.getZ(i);
      const h = this.getSandHeightAt(x, z) - this.tank.sandY;
      sp.setY(i, h);
    }
    sandGeo.computeVertexNormals();

    const sandTexture = this._createSandTexture();
    const sandMat = new THREE.MeshStandardMaterial({
      map: sandTexture,
      roughness: 0.94,
      metalness: 0.02,
    });
    this.sandMesh = new THREE.Mesh(sandGeo, sandMat);
    this.sandMesh.position.y = this.tank.sandY;
    this.sandMesh.receiveShadow = true;
    this.scene.add(this.sandMesh);

    // 3. 柔和自然的水波焦散（Caustics）光影層
    this.causticsTexture = this._createCausticsTexture();
    this.causticsTexture.wrapS = THREE.RepeatWrapping;
    this.causticsTexture.wrapT = THREE.RepeatWrapping;
    this.causticsTexture.repeat.set(3.5, 2.2);

    const causticGeo = sandGeo.clone();
    this.causticMat = new THREE.MeshBasicMaterial({
      map: this.causticsTexture,
      color: 0xe6fbff,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.causticMesh = new THREE.Mesh(causticGeo, this.causticMat);
    this.causticMesh.position.y = this.tank.sandY + 0.035;
    this.scene.add(this.causticMesh);

    // 4. 頂部晶瑩波動水面
    const surfaceGeo = new THREE.PlaneGeometry(this.tank.width + 6, this.tank.depth + 6, 40, 26);
    surfaceGeo.rotateX(Math.PI / 2);
    this.surfaceBasePos = surfaceGeo.attributes.position.array.slice();
    this.surfaceMat = new THREE.MeshPhysicalMaterial({
      color: 0xbff4ff,
      emissive: 0x38a3b8,
      emissiveIntensity: 0.25,
      roughness: 0.08,
      metalness: 0.1,
      transparent: true,
      opacity: 0.48,
      side: THREE.DoubleSide,
    });
    this.surfaceMesh = new THREE.Mesh(surfaceGeo, this.surfaceMat);
    this.surfaceMesh.position.y = this.tank.surfaceY;
    this.scene.add(this.surfaceMesh);

    // 5. 水下柔和體積光束
    const rayTexture = this._createGodRayTexture();
    for (let i = 0; i < 6; i++) {
      const rayGeo = new THREE.PlaneGeometry(3.8 + Math.random() * 2.2, 13);
      const rayMat = new THREE.MeshBasicMaterial({
        map: rayTexture,
        color: 0xe6fbff,
        transparent: true,
        opacity: 0.14,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const ray = new THREE.Mesh(rayGeo, rayMat);
      ray.position.set(
        -9 + i * 3.6 + (Math.random() - 0.5) * 1.2,
        1.0,
        -2.6 + (Math.random() - 0.5) * 4.0
      );
      ray.rotation.z = -0.18 + (Math.random() - 0.5) * 0.06;
      ray.rotation.y = (Math.random() - 0.5) * 0.4;
      ray.userData.baseX = ray.position.x;
      ray.userData.phase = Math.random() * Math.PI * 2;
      this.scene.add(ray);
      this.godRays.push(ray);
    }

    // 6. 超白玻璃魚缸細緻邊緣線框
    const glassBoxGeo = new THREE.BoxGeometry(
      this.tank.width + 0.5,
      this.tank.height + 0.5,
      this.tank.depth + 0.5
    );
    const edges = new THREE.EdgesGeometry(glassBoxGeo);
    const lineMat = new THREE.LineBasicMaterial({
      color: 0xd8f8ff,
      transparent: true,
      opacity: 0.24,
    });
    const tankFrame = new THREE.LineSegments(edges, lineMat);
    tankFrame.position.y = 0.2;
    this.scene.add(tankFrame);

    this.setLightPreset(this.lightPreset);
  }

  getSandHeightAt(x, z) {
    const wave1 = Math.sin(x * 0.26) * Math.cos(z * 0.3) * 0.36;
    const wave2 = Math.sin(x * 0.6 + z * 0.45) * 0.14;
    const backSlope = -z * 0.085; // 造景前低後高，增強立體景深
    return this.tank.sandY + wave1 + wave2 + backSlope;
  }

  _createSandTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    // 明亮溫潤米白自然河沙底色（對齊 Behind Glass 質感）
    ctx.fillStyle = "#dfd2b9";
    ctx.fillRect(0, 0, 512, 512);

    const colors = ["#ede3cf", "#cbb99a", "#f5eee0", "#b8a382", "#d8c9ad", "#8c7d68"];
    for (let i = 0; i < 24000; i++) {
      ctx.fillStyle = colors[i % colors.length];
      const sz = i % 15 === 0 ? 3 : 2;
      ctx.fillRect(Math.random() * 512, Math.random() * 512, sz, sz);
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(5, 3);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  _createCausticsTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, 256, 256);

    ctx.save();
    ctx.filter = "blur(6px)";
    for (let i = 0; i < 24; i++) {
      const cx = Math.random() * 256;
      const cy = Math.random() * 256;
      const rx = 26 + Math.random() * 44;
      const ry = 20 + Math.random() * 34;
      ctx.strokeStyle = `rgba(210, 250, 255, ${0.14 + Math.random() * 0.2})`;
      ctx.lineWidth = 4 + Math.random() * 4;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, Math.random() * Math.PI, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    return new THREE.CanvasTexture(canvas);
  }

  _createGodRayTexture() {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, "rgba(255,255,255,0.7)");
    grad.addColorStop(0.55, "rgba(210,248,255,0.2)");
    grad.addColorStop(1, "rgba(210,248,255,0)");
    ctx.fillStyle = grad;

    const hGrad = ctx.createLinearGradient(0, 0, 128, 0);
    hGrad.addColorStop(0, "rgba(0,0,0,0)");
    hGrad.addColorStop(0.5, "rgba(255,255,255,1)");
    hGrad.addColorStop(1, "rgba(0,0,0,0)");

    ctx.fillRect(0, 0, 128, 256);
    ctx.globalCompositeOperation = "destination-in";
    ctx.fillStyle = hGrad;
    ctx.fillRect(0, 0, 128, 256);

    return new THREE.CanvasTexture(canvas);
  }

  _initParticles() {
    // 極細微水中浮游微粒（讓水體清澈乾淨又保有空間深度）
    const count = 180;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * this.tank.width;
      positions[i * 3 + 1] = this.tank.sandY + 0.5 + Math.random() * (this.tank.height - 1);
      positions[i * 3 + 2] = (Math.random() - 0.5) * this.tank.depth;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xe6fbff,
      size: 0.048,
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.dustPoints = new THREE.Points(dustGeo, dustMat);
    this.scene.add(this.dustPoints);

    this.bubbleGeo = new THREE.SphereGeometry(1, 10, 10);
    this.bubbleMat = new THREE.MeshPhysicalMaterial({
      color: 0xf0fbff,
      roughness: 0.04,
      metalness: 0.06,
      transmission: 0.78,
      transparent: true,
      opacity: 0.48,
    });
  }

  _initControls() {
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.enablePan = true;
    this.controls.screenSpacePanning = true;
    this.controls.panSpeed = 0.85;
    this.controls.minDistance = 7.5;
    this.controls.maxDistance = 24;
    this.controls.minPolarAngle = Math.PI * 0.25;
    this.controls.maxPolarAngle = Math.PI * 0.68;
    this.controls.minAzimuthAngle = -Math.PI * 0.4;
    this.controls.maxAzimuthAngle = Math.PI * 0.4;
    this.controls.target.set(0, -0.45, 0);
  }

  _bindEvents() {
    window.addEventListener("resize", () => this.onResize());

    const dom = this.renderer.domElement;
    // 禁止畫布上彈出預設右鍵選單，讓右鍵拖曳平移順暢無干擾
    dom.addEventListener("contextmenu", (e) => e.preventDefault());

    dom.addEventListener("pointerdown", (e) => {
      this.pointerDownPos = { x: e.clientX, y: e.clientY };

      // 造景編輯模式：僅左鍵按住目前選取的造景時進入沙床拖曳微調
      if (e.button === 0 && this.mode === "editDecor" && this.selectedDecor) {
        this._updatePointerNDC(e);
        this.raycaster.setFromCamera(this.pointer, this.camera);
        const hits = this.raycaster.intersectObject(this.selectedDecor.group, true);
        if (hits.length > 0) {
          this.isDraggingDecor = true;
          this.controls.enabled = false;
        }
      }
    });

    dom.addEventListener("pointermove", (e) => this._onPointerMove(e));

    dom.addEventListener("pointerup", (e) => {
      if (this.isDraggingDecor) {
        this.isDraggingDecor = false;
        this.controls.enabled = true;
        this.saveToStorage();
        return;
      }
      // 僅左鍵點擊觸發互動／餵食／擺放，避免右鍵平移誤觸
      if (e.button !== 0) return;
      const dx = e.clientX - this.pointerDownPos.x;
      const dy = e.clientY - this.pointerDownPos.y;
      if (Math.hypot(dx, dy) < 7) {
        this._onCanvasClick(e);
      }
    });
  }

  onResize() {
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  _updatePointerNDC(e) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  _onPointerMove(e) {
    if (this.mode === "editDecor" && this.isDraggingDecor && this.selectedDecor) {
      this._updatePointerNDC(e);
      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObject(this.sandMesh);
      if (hits.length > 0) {
        const pt = hits[0].point;
        const x = THREE.MathUtils.clamp(pt.x, -this.tank.width * 0.45, this.tank.width * 0.45);
        const z = THREE.MathUtils.clamp(pt.z, -this.tank.depth * 0.43, this.tank.depth * 0.43);
        const y = this.getSandHeightAt(x, z) - 0.1;
        this.selectedDecor.x = x;
        this.selectedDecor.z = z;
        this.selectedDecor.group.position.set(x, y, z);
        this._syncSelectionRing();
      }
      return;
    }

    if (this.mode !== "decorate") return;
    this._updatePointerNDC(e);
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObject(this.sandMesh);
    if (hits.length > 0 && this.ghostMesh) {
      const pt = hits[0].point;
      const clampedX = THREE.MathUtils.clamp(pt.x, -this.tank.width * 0.45, this.tank.width * 0.45);
      const clampedZ = THREE.MathUtils.clamp(pt.z, -this.tank.depth * 0.43, this.tank.depth * 0.43);
      this.ghostMesh.visible = true;
      this.ghostMesh.position.set(clampedX, this.getSandHeightAt(clampedX, clampedZ) - 0.05, clampedZ);
    } else if (this.ghostMesh) {
      this.ghostMesh.visible = false;
    }
  }

  _onCanvasClick(e) {
    this._updatePointerNDC(e);
    this.raycaster.setFromCamera(this.pointer, this.camera);

    if (this.mode === "interact") {
      // 先偵測是否點擊到特定某一隻生物（開啟命名、成長資訊與跟隨視角）
      const fishMeshes = this.fishes.map((f) => f.mesh);
      const fishHits = this.raycaster.intersectObjects(fishMeshes, true);
      if (fishHits.length > 0) {
        let obj = fishHits[0].object;
        while (obj.parent && !fishMeshes.includes(obj)) {
          obj = obj.parent;
        }
        const hitFish = this.fishes.find((f) => f.mesh === obj);
        if (hitFish) {
          this.selectFish(hitFish);
          this.audio.playBubble(0.04);
          return;
        }
      }

      // 若點到空白水域，取消生物選取並激起水波逗魚
      if (this.selectedFish && !this.followingFish) {
        this.selectFish(null);
      }

      const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
      const targetPt = new THREE.Vector3();
      this.raycaster.ray.intersectPlane(plane, targetPt);
      if (targetPt) {
        targetPt.x = THREE.MathUtils.clamp(targetPt.x, -this.tank.width * 0.44, this.tank.width * 0.44);
        targetPt.y = THREE.MathUtils.clamp(targetPt.y, this.tank.sandY + 1.2, this.tank.surfaceY - 0.8);
        targetPt.z = THREE.MathUtils.clamp(targetPt.z, -this.tank.depth * 0.3, this.tank.depth * 0.35);

        this._spawnRipple(targetPt);
        for (let i = 0; i < 6; i++) {
          this.spawnBubble(
            targetPt.x + (Math.random() - 0.5) * 0.5,
            targetPt.y + (Math.random() - 0.5) * 0.4,
            targetPt.z + (Math.random() - 0.5) * 0.4
          );
        }
        this.attractPoint = targetPt.clone();
        this.attractTimer = 4.2;
        this.audio.playTapRipple();
      }
    } else if (this.mode === "editDecor") {
      const decorGroups = this.decors.map((d) => d.group);
      const hits = this.raycaster.intersectObjects(decorGroups, true);
      if (hits.length > 0) {
        let obj = hits[0].object;
        while (obj.parent && !obj.userData.decorType) {
          obj = obj.parent;
        }
        const found = this.decors.find((d) => d.group === obj);
        this.selectDecor(found || null);
        this.audio.playBubble(0.04);
      } else {
        this.selectDecor(null);
      }
    } else if (this.mode === "feed") {
      const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
      const targetPt = new THREE.Vector3();
      this.raycaster.ray.intersectPlane(plane, targetPt);
      if (targetPt) {
        const x = THREE.MathUtils.clamp(targetPt.x, -this.tank.width * 0.42, this.tank.width * 0.42);
        const y = THREE.MathUtils.clamp(targetPt.y + 0.8, 0.5, this.tank.surfaceY - 0.3);
        const z = THREE.MathUtils.clamp(targetPt.z, -this.tank.depth * 0.32, this.tank.depth * 0.32);
        this.dropFoodAt(x, y, z, 5);
      }
    } else if (this.mode === "decorate") {
      const hits = this.raycaster.intersectObject(this.sandMesh);
      if (hits.length > 0) {
        const pt = hits[0].point;
        const x = THREE.MathUtils.clamp(pt.x, -this.tank.width * 0.45, this.tank.width * 0.45);
        const z = THREE.MathUtils.clamp(pt.z, -this.tank.depth * 0.43, this.tank.depth * 0.43);
        this.addDecor(this.selectedDecorType, x, z, this.selectedDecorScale, Math.random() * Math.PI * 2);
        for (let i = 0; i < 8; i++) {
          this.spawnBubble(x + (Math.random() - 0.5) * 0.8, this.getSandHeightAt(x, z) + 0.4, z + (Math.random() - 0.5) * 0.8);
        }
        this.audio.playBubble(0.06);
        this.saveToStorage();
      }
    } else if (this.mode === "remove") {
      const decorGroups = this.decors.map((d) => d.group);
      const hits = this.raycaster.intersectObjects(decorGroups, true);
      if (hits.length > 0) {
        let obj = hits[0].object;
        while (obj.parent && !obj.userData.decorType) {
          obj = obj.parent;
        }
        const idx = this.decors.findIndex((d) => d.group === obj);
        if (idx !== -1) {
          this.scene.remove(this.decors[idx].group);
          this.decors.splice(idx, 1);
          this.audio.playBubble(0.05);
          this._emitStats();
          this.saveToStorage();
        }
      }
    } else if (this.mode === "removeFish") {
      // 精準點擊魚缸內特定某一隻生物進行移出
      const fishMeshes = this.fishes.map((f) => f.mesh);
      const hits = this.raycaster.intersectObjects(fishMeshes, true);
      if (hits.length > 0) {
        let obj = hits[0].object;
        while (obj.parent && !fishMeshes.includes(obj)) {
          obj = obj.parent;
        }
        const idx = this.fishes.findIndex((f) => f.mesh === obj);
        if (idx !== -1) {
          const removed = this.fishes[idx];
          this.scene.remove(removed.mesh);
          this.fishes.splice(idx, 1);
          for (let i = 0; i < 6; i++) {
            this.spawnBubble(
              removed.mesh.position.x + (Math.random() - 0.5) * 0.4,
              removed.mesh.position.y + (Math.random() - 0.5) * 0.4,
              removed.mesh.position.z + (Math.random() - 0.5) * 0.4
            );
          }
          this.audio.playBubble(0.06);
          this._emitStats();
          this.saveToStorage();
          if (this.onCreatureRemoved) {
            this.onCreatureRemoved(removed.species);
          }
        }
      }
    }
  }

  _spawnRipple(pos) {
    const geo = new THREE.RingGeometry(0.12, 0.2, 28);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xe0f7ff,
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(pos);
    mesh.lookAt(this.camera.position);
    this.scene.add(mesh);
    this.ripples.push({ mesh, age: 0, maxAge: 1.1 });
  }

  setMode(mode) {
    this.mode = mode;
    this.container.classList.remove("mode-interact", "mode-feed", "mode-decorate", "mode-editDecor", "mode-remove", "mode-removeFish");
    this.container.classList.add(`mode-${mode}`);

    if (mode !== "editDecor") {
      this.selectDecor(null);
    }

    if (mode === "decorate") {
      this._rebuildGhost();
    } else if (this.ghostMesh) {
      this.scene.remove(this.ghostMesh);
      this.ghostMesh = null;
    }
  }

  // =========================================================================
  // 單隻生物選取、命名、跟隨鏡頭與專屬餵食
  // =========================================================================
  selectFish(fishObj) {
    if (!fishObj && this.followingFish) {
      this.followingFish.mesh.visible = true;
      this.followingFish = null;
      this.followMode = "none";
      this.controls.enabled = true;
    }
    this.selectedFish = fishObj || null;
    if (this.onCreatureSelected) {
      this.onCreatureSelected(this._serializeFishInfo(this.selectedFish));
    }
  }

  _serializeFishInfo(fish) {
    if (!fish) return null;
    return {
      id: fish.id,
      species: fish.species,
      customName: fish.customName || "",
      showLabel: Boolean(fish.showLabel),
      growth: fish.growth,
      hunger: Math.round(fish.hunger),
      energy: Math.round(fish.energy),
      isFollowing: this.followingFish === fish && this.followMode === "third",
      isFPV: this.followingFish === fish && this.followMode === "fpv",
    };
  }

  renameFish(fishId, newName) {
    const fish = this.fishes.find((f) => f.id === fishId);
    if (!fish) return false;
    fish.customName = newName.trim().slice(0, 24);
    this.saveToStorage();
    if (this.selectedFish === fish && this.onCreatureSelected) {
      this.onCreatureSelected(this._serializeFishInfo(fish));
    }
    return true;
  }

  /**
   * 切換單一特定生物的名字標示顯示狀態
   */
  toggleFishLabel(fishId) {
    const fish = this.fishes.find((f) => f.id === fishId);
    if (!fish) return false;
    fish.showLabel = !fish.showLabel;
    this.saveToStorage();
    if (this.selectedFish === fish && this.onCreatureSelected) {
      this.onCreatureSelected(this._serializeFishInfo(fish));
    }
    return fish.showLabel;
  }

  toggleFollowFish(fishId, mode = "third") {
    const fish = this.fishes.find((f) => f.id === fishId);
    if (!fish) {
      this.stopFollow();
      return "none";
    }
    // 恢復前一個 FPV 隱藏的魚體
    if (this.followingFish) {
      this.followingFish.mesh.visible = true;
    }
    if (this.followingFish === fish && this.followMode === mode) {
      this.followingFish = null;
      this.followMode = "none";
      this.controls.enabled = true;
    } else {
      this.selectedFish = fish;
      this.followingFish = fish;
      this.followMode = mode;
      // 第一人稱視角時隱藏該隻魚本體、鎖定 OrbitControls 以避免衝突
      fish.mesh.visible = mode !== "fpv";
      this.controls.enabled = mode !== "fpv";
    }
    if (this.onCreatureSelected) {
      this.onCreatureSelected(this._serializeFishInfo(this.selectedFish));
    }
    return this.followMode;
  }

  /**
   * 隨機挑選一隻游泳中的魚立刻進入第一人稱魚視角（FPV）
   */
  toggleRandomFPV() {
    if (this.followMode === "fpv") {
      this.stopFollow();
      this.resetCamera();
      return null;
    }
    const swimmers = this.fishes.filter((f) => (f.spec.behavior || "swim") === "swim" || f.spec.behavior === "turtle");
    const target = swimmers.length > 0 ? swimmers[Math.floor(Math.random() * swimmers.length)] : this.fishes[0];
    if (!target) return null;
    this.toggleFollowFish(target.id, "fpv");
    return this._serializeFishInfo(target);
  }

  stopFollow() {
    if (!this.followingFish) return false;
    this.followingFish.mesh.visible = true;
    this.followingFish = null;
    this.followMode = "none";
    this.controls.enabled = true;
    if (this.selectedFish && this.onCreatureSelected) {
      this.onCreatureSelected(this._serializeFishInfo(this.selectedFish));
    }
    return true;
  }

  feedSpecificFish(fishId) {
    const fish = this.fishes.find((f) => f.id === fishId);
    if (!fish) return false;
    const p = fish.mesh.position;
    this.dropFoodAt(p.x, Math.min(this.tank.surfaceY - 0.3, p.y + 1.6), p.z, 4);
    return true;
  }

  removeFishById(fishId) {
    const idx = this.fishes.findIndex((f) => f.id === fishId);
    if (idx === -1) return null;
    const removed = this.fishes[idx];
    if (this.selectedFish === removed) this.selectFish(null);
    if (this.followingFish === removed) this.followingFish = null;
    this.scene.remove(removed.mesh);
    this.fishes.splice(idx, 1);
    this._emitStats();
    this.saveToStorage();
    return removed.species;
  }

  // =========================================================================
  // 進階造景編輯（選取、底環標記、旋轉、縮放、刪除）
  // =========================================================================
  selectDecor(decorObj) {
    this.selectedDecor = decorObj || null;
    this._syncSelectionRing();
    if (this.onDecorSelected) {
      this.onDecorSelected(
        this.selectedDecor
          ? { type: this.selectedDecor.type, scale: this.selectedDecor.scale }
          : null
      );
    }
  }

  _syncSelectionRing() {
    if (!this.decorSelectionRing) return;
    if (!this.selectedDecor) {
      this.decorSelectionRing.visible = false;
      return;
    }
    const pos = this.selectedDecor.group.position;
    this.decorSelectionRing.visible = true;
    this.decorSelectionRing.position.set(pos.x, this.getSandHeightAt(pos.x, pos.z) + 0.06, pos.z);
    this.decorSelectionRing.scale.setScalar(Math.max(0.85, this.selectedDecor.scale));
  }

  rotateSelectedDecor(deltaRad) {
    if (!this.selectedDecor) return false;
    this.selectedDecor.rotationY += deltaRad;
    this.selectedDecor.group.rotation.y = this.selectedDecor.rotationY;
    this.saveToStorage();
    return true;
  }

  scaleSelectedDecor(newScale) {
    if (!this.selectedDecor) return false;
    this.selectedDecor.scale = newScale;
    this.selectedDecor.group.scale.setScalar(newScale);
    this._syncSelectionRing();
    this.saveToStorage();
    return true;
  }

  deleteSelectedDecor() {
    if (!this.selectedDecor) return false;
    const idx = this.decors.indexOf(this.selectedDecor);
    if (idx !== -1) {
      this.scene.remove(this.selectedDecor.group);
      this.decors.splice(idx, 1);
      this.selectDecor(null);
      this.audio.playBubble(0.05);
      this._emitStats();
      this.saveToStorage();
      return true;
    }
    return false;
  }

  /**
   * 依當地真實時間計算建議的日夜燈光主題
   */
  getLightPresetForCurrentHour() {
    const h = new Date().getHours();
    if (h >= 6 && h < 10) return "emerald";
    if (h >= 10 && h < 17) return "crystal";
    if (h >= 17 && h < 20) return "sunset";
    return "ocean";
  }

  setSelectedDecor(type, scale = this.selectedDecorScale) {
    this.selectedDecorType = type;
    this.selectedDecorScale = scale;
    if (this.mode === "decorate") {
      this._rebuildGhost();
    }
  }

  _rebuildGhost() {
    if (this.ghostMesh) {
      this.scene.remove(this.ghostMesh);
    }
    const { group } = createDecorMesh(this.selectedDecorType, this.selectedDecorScale);
    group.traverse((child) => {
      if (child.isMesh) {
        child.material = new THREE.MeshBasicMaterial({
          color: 0x22d3ee,
          transparent: true,
          opacity: 0.45,
        });
      }
    });
    group.visible = false;
    this.ghostMesh = group;
    this.scene.add(this.ghostMesh);
  }

  setLightPreset(presetKey) {
    const preset = LIGHT_PRESETS[presetKey] || LIGHT_PRESETS.crystal;
    this.lightPreset = presetKey;

    const ctx = this.bgCanvas.getContext("2d");
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, preset.bgTop);
    grad.addColorStop(0.55, preset.bgMid);
    grad.addColorStop(1, preset.bgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 32, 256);
    this.bgTexture.needsUpdate = true;

    this.scene.fog.color.setHex(preset.fogColor);
    this.scene.fog.density = preset.fogDensity;

    this.ambientLight.color.setHex(preset.ambientSky);
    this.ambientLight.groundColor.setHex(preset.ambientGround);
    this.ambientLight.intensity = preset.ambientIntensity;
    this.sunLight.color.setHex(preset.sunColor);
    this.sunLight.intensity = preset.sunIntensity;
    this.rimLight.color.setHex(preset.rimColor);
    this.rimLight.intensity = preset.rimIntensity;
    this.causticMat.opacity = preset.causticOpacity;

    this.godRays.forEach((ray) => {
      ray.material.color.setHex(preset.rayColor);
      ray.material.opacity = preset.rayOpacity;
    });
  }

  addFish(speciesKey = "cichlidBlue", customPos = null, savedMeta = null) {
    if (this.fishes.length >= 60) return false;
    const spec = FISH_SPECIES[speciesKey] || FISH_SPECIES.cichlidBlue;

    // 單一物種上限檢查（例如吉祥物美人魚每個魚缸限定只能 1 隻）
    if (spec.maxCount) {
      const existingCount = this.fishes.filter((f) => f.species === speciesKey).length;
      if (existingCount >= spec.maxCount) return "species_limit";
    }

    const mesh = createFishMesh(speciesKey);

    const growth = savedMeta?.growth ? THREE.MathUtils.clamp(savedMeta.growth, 0.9, 1.35) : 0.94 + Math.random() * 0.1;
    mesh.scale.setScalar(growth);

    let pos;
    if (customPos) {
      pos = customPos.clone();
    } else {
      const rx = (Math.random() - 0.5) * this.tank.width * 0.72;
      const rz = (Math.random() - 0.5) * this.tank.depth * 0.62;
      let ry = -1.2 + Math.random() * 5.0;
      if (spec.behavior === "crab" || spec.behavior === "starfish") {
        ry = this.getSandHeightAt(rx, rz) + 0.08;
      } else if (spec.behavior === "bottom") {
        ry = this.getSandHeightAt(rx, rz) + 0.45 + Math.random() * 0.8;
      }
      pos = new THREE.Vector3(rx, ry, rz);
    }
    mesh.position.copy(pos);

    const velocity = new THREE.Vector3(
      (Math.random() - 0.5) * 2,
      spec.behavior === "crab" || spec.behavior === "starfish" ? 0 : (Math.random() - 0.5) * 0.4,
      (Math.random() - 0.5) * 2
    )
      .normalize()
      .multiplyScalar(spec.speed);

    this.scene.add(mesh);
    this.fishes.push({
      id: this.nextFishId++,
      species: speciesKey,
      customName: savedMeta?.customName || "",
      showLabel: Boolean(savedMeta?.showLabel),
      growth,
      spec,
      mesh,
      velocity,
      hunger: 78 + Math.random() * 18,
      energy: 86 + Math.random() * 14,
      swimPhase: Math.random() * Math.PI * 2,
      wanderAngle: Math.random() * Math.PI * 2,
    });

    this._emitStats();
    return true;
  }

  /**
   * 精準移出指定物種的 1 隻生物
   */
  removeFishBySpecies(speciesKey) {
    for (let i = this.fishes.length - 1; i >= 0; i--) {
      if (this.fishes[i].species === speciesKey) {
        const removed = this.fishes[i];
        this.scene.remove(removed.mesh);
        this.fishes.splice(i, 1);
        this._emitStats();
        return true;
      }
    }
    return false;
  }

  addDecor(type, x, z, scale = 1.0, rotationY = 0) {
    const y = this.getSandHeightAt(x, z) - 0.1;
    const decorObj = createDecorMesh(type, scale);
    decorObj.group.position.set(x, y, z);
    decorObj.group.rotation.y = rotationY;
    this.scene.add(decorObj.group);

    this.decors.push({
      type,
      x,
      z,
      scale,
      rotationY,
      ...decorObj,
    });

    this._emitStats();
    return decorObj;
  }

  clearAllDecors() {
    this.decors.forEach((d) => this.scene.remove(d.group));
    this.decors = [];
    this._emitStats();
  }

  /**
   * 經典 Behind Glass 風格自然沉木巨石水草造景預設配置
   */
  resetDefaultDecors() {
    this.clearAllDecors();
    const defaults = [
      // 左側與中左側堆疊青苔巨石群
      { type: "rock", x: -7.8, z: -2.2, scale: 1.55, rot: 0.4 },
      { type: "rock", x: -5.2, z: -0.6, scale: 1.25, rot: 1.8 },
      { type: "rock", x: -2.0, z: 0.8, scale: 1.1, rot: 2.6 },
      // 中央主視覺：交錯伸展的天然沉木枝幹＋附生莫絲
      { type: "driftwood", x: -0.8, z: -1.4, scale: 1.42, rot: 0.18 },
      { type: "driftwood", x: 2.2, z: -2.2, scale: 1.25, rot: -2.5 },
      // 右側高聳青苔岩群
      { type: "rock", x: 5.6, z: -1.8, scale: 1.48, rot: -0.8 },
      { type: "rock", x: 8.2, z: -2.6, scale: 1.35, rot: 0.9 },
      // 石縫與前景茂密翠綠莫絲水草叢
      { type: "bush", x: -6.4, z: 1.4, scale: 1.35, rot: 0.5 },
      { type: "bush", x: -0.6, z: 1.5, scale: 1.45, rot: 1.2 },
      { type: "bush", x: 3.4, z: 0.8, scale: 1.35, rot: 2.1 },
      { type: "bush", x: 6.8, z: 0.4, scale: 1.25, rot: 0.3 },
      // 背景高挺搖曳水草與細沙卵石點綴
      { type: "kelp", x: -9.2, z: -3.6, scale: 1.3, rot: 0.2 },
      { type: "kelp", x: 8.8, z: -3.4, scale: 1.25, rot: 1.5 },
      { type: "pebbles", x: -3.6, z: 2.1, scale: 1.2, rot: 0.6 },
      { type: "pebbles", x: 1.6, z: 2.3, scale: 1.15, rot: 1.9 },
      { type: "bubbler", x: 7.4, z: -3.6, scale: 1.0, rot: 0 },
    ];
    defaults.forEach((d) => this.addDecor(d.type, d.x, d.z, d.scale, d.rot));
  }

  clearAllFishes() {
    this.selectFish(null);
    this.fishes.forEach((f) => this.scene.remove(f.mesh));
    this.fishes = [];
  }

  /**
   * 切換多組魚缸存檔槽（1: 淡水沉木草缸 | 2: 海洋珊瑚礁缸 | 3: 夜間星光水母缸）
   */
  switchSlot(slotId) {
    if (![1, 2, 3, 4, 5, 6].includes(slotId)) return false;
    this.saveToStorage(this.activeSlot);
    this.activeSlot = slotId;
    localStorage.setItem(ACTIVE_SLOT_KEY, String(slotId));

    this.clearAllFishes();
    this.clearAllDecors();
    this.foods.forEach((f) => this.scene.remove(f.mesh));
    this.foods = [];

    if (!this.loadFromStorage(slotId)) {
      this.setupSlotPreset(slotId);
    }
    this.resetCamera();
    this._emitStats();
    return true;
  }

  setupSlotPreset(slotId = 1) {
    if (slotId === 2) {
      // 2 號缸：海洋珊瑚礁缸
      this.setLightPreset("crystal");
      const reefDecors = [
        { type: "arch", x: 0.2, z: -1.8, scale: 1.45, rot: 0.1 },
        { type: "coral", x: -6.5, z: -2.0, scale: 1.4, rot: 0.5 },
        { type: "coral", x: -3.8, z: 0.8, scale: 1.15, rot: 1.8 },
        { type: "coral", x: 5.2, z: -1.6, scale: 1.45, rot: -0.7 },
        { type: "coral", x: 7.4, z: 0.4, scale: 1.2, rot: 2.2 },
        { type: "rock", x: -7.5, z: -2.6, scale: 1.35, rot: 0.9 },
        { type: "rock", x: 6.4, z: -2.5, scale: 1.3, rot: -0.4 },
        { type: "pebbles", x: -1.5, z: 1.9, scale: 1.3, rot: 0.3 },
        { type: "pebbles", x: 2.8, z: 2.0, scale: 1.2, rot: 1.4 },
        { type: "bubbler", x: -8.2, z: -3.2, scale: 1.1, rot: 0 },
      ];
      reefDecors.forEach((d) => this.addDecor(d.type, d.x, d.z, d.scale, d.rot));
      [
        "clownfish", "clownfish", "clownfish", "clownfish",
        "bluetang", "bluetang", "bluetang",
        "angelfish", "puffer", "seahorse", "seahorse",
        "stingray", "starfish", "starfish", "jellyfish", "turtle",
      ].forEach((sp) => this.addFish(sp));
      return;
    }

    if (slotId === 3) {
      // 3 號缸：夜間星光水母缸
      this.setLightPreset("ocean");
      const nightDecors = [
        { type: "kelp", x: -8.0, z: -2.8, scale: 1.45, rot: 0.2 },
        { type: "kelp", x: -5.4, z: -3.4, scale: 1.3, rot: 1.2 },
        { type: "kelp", x: 6.2, z: -3.0, scale: 1.4, rot: 2.4 },
        { type: "kelp", x: 8.5, z: -2.4, scale: 1.35, rot: 0.8 },
        { type: "rock", x: -6.4, z: -1.6, scale: 1.3, rot: 0.5 },
        { type: "rock", x: 6.8, z: -1.8, scale: 1.35, rot: 1.9 },
        { type: "bubbler", x: -2.6, z: -2.8, scale: 1.2, rot: 0 },
        { type: "bubbler", x: 2.8, z: -2.8, scale: 1.2, rot: 0 },
        { type: "pebbles", x: 0, z: 1.4, scale: 1.3, rot: 0.4 },
      ];
      nightDecors.forEach((d) => this.addDecor(d.type, d.x, d.z, d.scale, d.rot));
      [
        "jellyfish", "jellyfish", "jellyfish", "jellyfish", "jellyfish",
        "betta", "betta", "discus",
        "neon", "neon", "neon", "neon", "neon", "neon", "neon", "neon",
        "shrimp", "shrimp",
      ].forEach((sp) => this.addFish(sp));
      return;
    }

    if (slotId === 4) {
      // 4 號缸：沉船尋寶缸
      this.setLightPreset("tropical");
      const treasureDecors = [
        { type: "chest", x: -2.4, z: 1.1, scale: 1.25, rot: 0.35 },
        { type: "amphora", x: 3.4, z: 0.8, scale: 1.2, rot: -0.6 },
        { type: "arch", x: 0.4, z: -2.2, scale: 1.45, rot: 0.12 },
        { type: "rock", x: -7.2, z: -2.0, scale: 1.45, rot: 0.5 },
        { type: "rock", x: 7.0, z: -2.2, scale: 1.4, rot: 1.7 },
        { type: "kelp", x: -8.2, z: -3.2, scale: 1.35, rot: 0.4 },
        { type: "coral", x: 5.2, z: -1.4, scale: 1.25, rot: 0.9 },
        { type: "pebbles", x: -0.2, z: 2.0, scale: 1.3, rot: 0.2 },
      ];
      treasureDecors.forEach((d) => this.addDecor(d.type, d.x, d.z, d.scale, d.rot));
      [
        "koi", "koi", "angelfish", "angelfish",
        "cichlidBlue", "cichlidBlue", "cichlidYellow", "cichlidYellow",
        "stingray", "octopus", "puffer", "seahorse", "starfish", "crab",
      ].forEach((sp) => this.addFish(sp));
      return;
    }

    if (slotId === 5) {
      // 5 號缸：極光秘境缸
      this.setLightPreset("aurora");
      const auroraDecors = [
        { type: "crystal", x: -4.8, z: -1.8, scale: 1.35, rot: 0.4 },
        { type: "crystal", x: 4.5, z: -2.0, scale: 1.4, rot: 1.6 },
        { type: "anemone", x: -2.2, z: 1.2, scale: 1.25, rot: 0 },
        { type: "anemone", x: 2.8, z: 1.4, scale: 1.2, rot: 0.8 },
        { type: "driftwood", x: 0, z: -1.8, scale: 1.3, rot: 0.2 },
        { type: "bush", x: -6.8, z: 0.6, scale: 1.35, rot: 0.5 },
        { type: "bush", x: 6.8, z: 0.2, scale: 1.35, rot: 1.4 },
        { type: "bubbler", x: 0, z: -3.4, scale: 1.15, rot: 0 },
      ];
      auroraDecors.forEach((d) => this.addDecor(d.type, d.x, d.z, d.scale, d.rot));
      [
        "discus", "discus", "betta", "betta",
        "jellyfish", "jellyfish", "jellyfish",
        "axolotl", "axolotl", "octopus",
        "neon", "neon", "neon", "neon", "neon", "shrimp", "shrimp",
      ].forEach((sp) => this.addFish(sp));
      return;
    }

    if (slotId === 6) {
      // 6 號缸：櫻花秘境缸（浪漫粉霞晨光＋錦鯉、鬥魚、六角恐龍、海馬）
      this.setLightPreset("sakura");
      const sakuraDecors = [
        { type: "driftwood", x: -1.2, z: -1.6, scale: 1.38, rot: 0.22 },
        { type: "amphora", x: 4.2, z: 0.6, scale: 1.18, rot: -0.45 },
        { type: "coral", x: -5.8, z: -1.8, scale: 1.3, rot: 0.6 },
        { type: "coral", x: 6.2, z: -2.0, scale: 1.28, rot: 1.8 },
        { type: "bush", x: -4.2, z: 1.2, scale: 1.35, rot: 0.4 },
        { type: "bush", x: 1.8, z: 1.4, scale: 1.3, rot: 1.5 },
        { type: "pebbles", x: -1.0, z: 2.0, scale: 1.25, rot: 0.3 },
        { type: "bubbler", x: -7.4, z: -3.0, scale: 1.1, rot: 0 },
      ];
      sakuraDecors.forEach((d) => this.addDecor(d.type, d.x, d.z, d.scale, d.rot));
      [
        "koi", "koi", "betta", "betta", "betta",
        "angelfish", "angelfish", "axolotl", "axolotl",
        "seahorse", "seahorse", "starfish", "starfish",
        "shrimp", "shrimp", "shrimp",
      ].forEach((sp) => this.addFish(sp));
      return;
    }

    // 1 號缸（預設）：Behind Glass 淡水沉木草缸
    this.setLightPreset("crystal");
    this.setupDefaultEcosystem();
  }

  setupDefaultEcosystem() {
    this.resetDefaultDecors();
    const starterFish = [
      "cichlidBlue",
      "cichlidBlue",
      "cichlidBlue",
      "cichlidYellow",
      "cichlidYellow",
      "cichlidYellow",
      "cichlidRed",
      "cichlidRed",
      "angelfish",
      "discus",
      "clownfish",
      "bluetang",
      "neon",
      "neon",
      "neon",
      "neon",
      "turtle",
      "jellyfish",
      "shrimp",
      "shrimp",
      "crab",
    ];
    starterFish.forEach((sp) => this.addFish(sp));
  }

  dropFoodRandom(count = 10) {
    const cx = (Math.random() - 0.5) * this.tank.width * 0.48;
    const cz = (Math.random() - 0.5) * this.tank.depth * 0.35;
    this.dropFoodAt(cx, this.tank.surfaceY - 0.25, cz, count);
  }

  dropFoodAt(x, y, z, count = 6) {
    const type = this.selectedFeedType;
    const nutritionMap = {
      pellet: 20,
      shrimp: 32,
      glow: 24,
      flake: 18,
      bloodworm: 36,
      wafer: 30,
    };
    const sinkMap = {
      pellet: 0.42,
      shrimp: 0.48,
      glow: 0.34,
      flake: 0.22,
      bloodworm: 0.56,
      wafer: 1.05,
    };

    for (let i = 0; i < count; i++) {
      if (this.foods.length > 65) break;
      // 直接使用與 3D 示意圖完全一致的 createFoodMesh
      const mesh = createFoodMesh(type, i);
      mesh.position.set(
        x + (Math.random() - 0.5) * 1.6,
        y + (Math.random() - 0.5) * 0.35,
        z + (Math.random() - 0.5) * 1.4
      );
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      this.scene.add(mesh);
      this.foods.push({
        mesh,
        type,
        nutrition: nutritionMap[type] || 20,
        sinkSpeed: (sinkMap[type] || 0.42) + Math.random() * 0.2,
        driftPhase: Math.random() * Math.PI * 2,
        age: 0,
      });
    }

    this.audio.playFeedDrop();
    this._emitStats();
  }

  spawnBubble(x, y, z) {
    if (this.bubbles.length > 130) return;
    const mesh = new THREE.Mesh(this.bubbleGeo, this.bubbleMat);
    const radius = 0.038 + Math.random() * 0.075;
    mesh.scale.setScalar(radius);
    mesh.position.set(x, y, z);
    this.scene.add(mesh);
    this.bubbles.push({
      mesh,
      speed: 1.2 + Math.random() * 1.1,
      wobblePhase: Math.random() * Math.PI * 2,
      wobbleAmp: 0.008 + Math.random() * 0.012,
    });
  }

  resetCamera() {
    this.camera.position.set(0, 0.3, 15.6);
    this.controls.target.set(0, -0.45, 0);
    this.controls.update();
  }

  /**
   * 內部共用：在指定 2D Canvas 底部繪製客製浮水印（供拍照與錄影共用）
   */
  _drawWatermark(ctx, width, height, { showCopyright = true, showFacebook = true } = {}) {
    if (!showCopyright && !showFacebook) return;
    const dpr = Math.max(1, width / Math.max(1, this.container.clientWidth || window.innerWidth));
    const centerX = width / 2;
    const padBottom = Math.round(18 * dpr);

    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(0, 12, 24, 0.82)";
    ctx.shadowBlur = Math.round(6 * dpr);
    ctx.shadowOffsetY = Math.round(1.5 * dpr);

    let cursorY = height - padBottom;

    if (showCopyright) {
      const copyFontSize = Math.round(13 * dpr);
      ctx.font = `500 ${copyFontSize}px "Noto Sans TC", "Segoe UI", sans-serif`;
      ctx.fillStyle = "rgba(235, 247, 255, 0.88)";
      ctx.fillText("Copyright © Liyuchiutiger Gongminshen", centerX, cursorY);
      cursorY -= Math.round(22 * dpr);
    }

    if (showFacebook) {
      const fbFontSize = Math.round(15 * dpr);
      const label = "快樂鯉魚秋老虎";
      ctx.font = `600 ${fbFontSize}px "Noto Sans TC", "Segoe UI", sans-serif`;
      const textWidth = ctx.measureText(label).width;
      const iconR = Math.round(9 * dpr);
      const gap = Math.round(7 * dpr);
      const totalW = iconR * 2 + gap + textWidth;
      const startX = centerX - totalW / 2;

      const iconCx = startX + iconR;
      ctx.fillStyle = "#1877f2";
      ctx.beginPath();
      ctx.arc(iconCx, cursorY, iconR, 0, Math.PI * 2);
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.fillStyle = "#ffffff";
      ctx.font = `700 ${Math.round(14 * dpr)}px Arial, sans-serif`;
      ctx.fillText("f", iconCx, cursorY + Math.round(1 * dpr));

      ctx.shadowBlur = Math.round(6 * dpr);
      ctx.font = `600 ${fbFontSize}px "Noto Sans TC", "Segoe UI", sans-serif`;
      ctx.fillStyle = "rgba(240, 250, 255, 0.96)";
      ctx.textAlign = "left";
      ctx.fillText(label, startX + iconR * 2 + gap, cursorY);
    }
    ctx.restore();
  }

  /**
   * 立即渲染一幀並依使用者獨立勾選的浮水印選項合成高畫質 PNG 照片
   */
  captureSnapshot(opts = { showCopyright: true, showFacebook: true }) {
    this.renderer.render(this.scene, this.camera);
    const srcCanvas = this.renderer.domElement;

    if (!opts.showCopyright && !opts.showFacebook) {
      return srcCanvas.toDataURL("image/png");
    }

    const out = document.createElement("canvas");
    out.width = srcCanvas.width;
    out.height = srcCanvas.height;
    const ctx = out.getContext("2d");
    ctx.drawImage(srcCanvas, 0, 0);
    this._drawWatermark(ctx, out.width, out.height, opts);
    return out.toDataURL("image/png");
  }

  /**
   * 開始高畫質 30fps 魚缸錄影（同步套用使用者勾選的浮水印，停止後回傳影片 Blob）
   */
  startRecording(opts = { showCopyright: true, showFacebook: true }, onStopped = () => {}) {
    if (this.mediaRecorder && this.mediaRecorder.state === "recording") return false;
    if (typeof MediaRecorder === "undefined") return false;

    const srcCanvas = this.renderer.domElement;
    this.recordCanvas = document.createElement("canvas");
    this.recordCanvas.width = srcCanvas.width;
    this.recordCanvas.height = srcCanvas.height;
    this.recordCtx = this.recordCanvas.getContext("2d");
    this.recordWatermarkOpts = { ...opts };
    this.recordChunks = [];

    // 先繪製第一幀避免空畫面
    this.renderer.render(this.scene, this.camera);
    this.recordCtx.drawImage(srcCanvas, 0, 0);
    this._drawWatermark(this.recordCtx, this.recordCanvas.width, this.recordCanvas.height, this.recordWatermarkOpts);

    const stream = this.recordCanvas.captureStream(30);
    const mimeCandidates = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"];
    const mimeType = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) || "";

    try {
      this.mediaRecorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
    } catch (_) {
      return false;
    }

    this.mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) this.recordChunks.push(e.data);
    };

    this.mediaRecorder.onstop = () => {
      const blob = new Blob(this.recordChunks, { type: mimeType || "video/webm" });
      this.recordChunks = [];
      this.recordCanvas = null;
      this.recordCtx = null;
      onStopped(blob);
    };

    this.mediaRecorder.start(250);
    return true;
  }

  stopRecording() {
    if (this.mediaRecorder && this.mediaRecorder.state === "recording") {
      this.mediaRecorder.stop();
      return true;
    }
    return false;
  }

  isRecording() {
    return Boolean(this.mediaRecorder && this.mediaRecorder.state === "recording");
  }

  saveToStorage(slotId = this.activeSlot) {
    try {
      const payload = {
        lightPreset: this.lightPreset,
        bubbleIntensity: this.bubbleIntensity,
        swimSpeedScale: this.swimSpeedScale,
        fishes: this.fishes.map((f) => ({
          species: f.species,
          customName: f.customName || "",
          showLabel: Boolean(f.showLabel),
          growth: Number(f.growth.toFixed(3)),
        })),
        decors: this.decors.map((d) => ({
          type: d.type,
          x: Number(d.x.toFixed(2)),
          z: Number(d.z.toFixed(2)),
          scale: d.scale,
          rotationY: Number(d.rotationY.toFixed(2)),
        })),
      };
      localStorage.setItem(`${STORAGE_PREFIX}${slotId}`, JSON.stringify(payload));
      return true;
    } catch (_) {
      return false;
    }
  }

  loadFromStorage(slotId = this.activeSlot) {
    try {
      const raw = localStorage.getItem(`${STORAGE_PREFIX}${slotId}`);
      if (!raw) return false;
      const data = JSON.parse(raw);
      if (!Array.isArray(data.fishes) || data.fishes.length === 0) return false;

      if (data.lightPreset && LIGHT_PRESETS[data.lightPreset]) {
        this.setLightPreset(data.lightPreset);
      }
      if (typeof data.bubbleIntensity === "number") this.bubbleIntensity = data.bubbleIntensity;
      if (typeof data.swimSpeedScale === "number") this.swimSpeedScale = data.swimSpeedScale;

      data.fishes.forEach((item) => {
        if (typeof item === "string") {
          this.addFish(item);
        } else if (item && item.species) {
          this.addFish(item.species, null, item);
        }
      });
      if (Array.isArray(data.decors)) {
        data.decors.forEach((d) => this.addDecor(d.type, d.x, d.z, d.scale || 1.0, d.rotationY || 0));
      }
      return true;
    } catch (_) {
      return false;
    }
  }

  /**
   * 匯出完整魚缸備份資料（包含全部 5 組存檔槽、每隻魚的名字與成長度、造景與設定）
   */
  exportAllData(extraPrefs = {}) {
    this.saveToStorage(this.activeSlot);
    const slots = {};
    for (let s = 1; s <= 6; s++) {
      const raw = localStorage.getItem(`${STORAGE_PREFIX}${s}`);
      if (raw) {
        try {
          slots[s] = JSON.parse(raw);
        } catch (_) {
          // 忽略損毀槽位
        }
      }
    }
    return {
      app: "Aquarium Simulashen",
      version: 4,
      exportedAt: new Date().toISOString(),
      activeSlot: this.activeSlot,
      prefs: extraPrefs,
      slots,
    };
  }

  /**
   * 匯入 JSON 備份資料並立即套用至目前魚缸（支援跨電腦無縫接續）
   */
  importAllData(data) {
    if (!data || typeof data !== "object") return { ok: false };

    let importedSlots = 0;
    if (data.slots && typeof data.slots === "object") {
      for (let s = 1; s <= 6; s++) {
        const slotData = data.slots[s] || data.slots[String(s)];
        if (slotData && Array.isArray(slotData.fishes)) {
          localStorage.setItem(`${STORAGE_PREFIX}${s}`, JSON.stringify(slotData));
          importedSlots++;
        }
      }
    } else if (Array.isArray(data.fishes)) {
      localStorage.setItem(`${STORAGE_PREFIX}${this.activeSlot}`, JSON.stringify(data));
      importedSlots = 1;
    }

    if (importedSlots === 0) return { ok: false };

    const targetSlot = [1, 2, 3, 4, 5, 6].includes(Number(data.activeSlot))
      ? Number(data.activeSlot)
      : this.activeSlot;

    this.activeSlot = targetSlot;
    localStorage.setItem(ACTIVE_SLOT_KEY, String(targetSlot));

    this.clearAllFishes();
    this.clearAllDecors();
    this.foods.forEach((f) => this.scene.remove(f.mesh));
    this.foods = [];

    if (!this.loadFromStorage(targetSlot)) {
      this.setupSlotPreset(targetSlot);
    }
    this.resetCamera();
    this._emitStats();

    return { ok: true, importedSlots, prefs: data.prefs || {} };
  }

  /**
   * 一鍵清除全部 6 組存檔槽與引擎狀態，並還原為初始預設 1 號缸
   */
  resetAllData() {
    if (this.isRecording()) {
      this.stopRecording();
    }

    this.stopFollow();
    this.selectFish(null);
    this.selectDecor(null);

    // 清除全部 6 組魚缸存檔與作用中槽位紀錄
    for (let s = 1; s <= 6; s++) {
      try {
        localStorage.removeItem(`${STORAGE_PREFIX}${s}`);
      } catch (_) {
        // 忽略瀏覽器儲存限制
      }
    }
    try {
      localStorage.removeItem(ACTIVE_SLOT_KEY);
    } catch (_) {
      // 忽略
    }

    // 清空場景現有實體
    this.clearAllFishes();
    this.clearAllDecors();
    this.foods.forEach((f) => this.scene.remove(f.mesh));
    this.foods = [];
    this.bubbles.forEach((b) => this.scene.remove(b.mesh));
    this.bubbles = [];
    this.ripples.forEach((r) => {
      this.scene.remove(r.mesh);
      r.mesh.geometry.dispose();
      r.mesh.material.dispose();
    });
    this.ripples = [];

    // 重設引擎核心狀態為出廠預設值
    this.activeSlot = 1;
    this.nextFishId = 1;
    this.mode = "interact";
    this.selectedDecorType = "driftwood";
    this.selectedDecorScale = 1.0;
    this.selectedFeedType = "pellet";
    this.bubbleIntensity = 1.0;
    this.swimSpeedScale = 1.0;
    this.totalFedCount = 0;
    this.attractPoint = null;
    this.attractTimer = 0;

    // 還原 1 號預設沉木草缸與正面視角
    this.setupSlotPreset(1);
    this.resetCamera();
    this.audio.playResetSplash();
    this._emitStats();
  }

  _emitStats() {
    const avgHunger =
      this.fishes.length > 0
        ? Math.round(this.fishes.reduce((acc, f) => acc + f.hunger, 0) / this.fishes.length)
        : 0;
    const avgEnergy =
      this.fishes.length > 0
        ? Math.round(this.fishes.reduce((acc, f) => acc + f.energy, 0) / this.fishes.length)
        : 0;

    const speciesCounts = {};
    this.fishes.forEach((f) => {
      speciesCounts[f.species] = (speciesCounts[f.species] || 0) + 1;
    });

    this.onStatsUpdate({
      fishCount: this.fishes.length,
      decorCount: this.decors.length,
      foodCount: this.foods.length,
      fedTotal: this.totalFedCount,
      avgHunger,
      avgEnergy,
      speciesCounts,
      lightPreset: this.lightPreset,
      bubbleIntensity: this.bubbleIntensity,
      swimSpeedScale: this.swimSpeedScale,
    });
  }

  /**
   * 取得目前所有可見生物的螢幕 2D 投影座標（供懸浮名字標籤層每幀平滑渲染）
   */
  getProjectedCreatureLabels() {
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    const v = new THREE.Vector3();
    const list = [];

    for (let i = 0; i < this.fishes.length; i++) {
      const fish = this.fishes[i];
      if (!fish.mesh.visible) continue;
      v.copy(fish.mesh.position);
      const yOffset = ((fish.spec.height || 0.6) * 0.65 + 0.22) * (fish.growth || 1);
      v.y += yOffset;
      v.project(this.camera);

      // 過濾在相機後方的物件
      if (v.z > 1) continue;
      const sx = (v.x * 0.5 + 0.5) * w;
      const sy = (-v.y * 0.5 + 0.5) * h;
      if (sx < -80 || sx > w + 80 || sy < -40 || sy > h + 40) continue;

      list.push({
        id: fish.id,
        species: fish.species,
        customName: fish.customName || "",
        showLabel: Boolean(fish.showLabel),
        x: sx,
        y: sy,
      });
    }
    return list;
  }

  _animate() {
    requestAnimationFrame(() => this._animate());

    const dt = Math.min(this.clock.getDelta(), 0.05);
    this.elapsed += dt;

    // 1. 動態柔化焦散流動
    this.causticsTexture.offset.x = (this.elapsed * 0.04) % 1;
    this.causticsTexture.offset.y = Math.sin(this.elapsed * 0.35) * 0.1;

    // 2. 頂部水面波紋
    const sPos = this.surfaceMesh.geometry.attributes.position;
    for (let i = 0; i < sPos.count; i++) {
      const bx = this.surfaceBasePos[i * 3];
      const bz = this.surfaceBasePos[i * 3 + 2];
      const wave =
        Math.sin(bx * 0.45 + this.elapsed * 1.9) * 0.09 +
        Math.cos(bz * 0.55 + this.elapsed * 1.4) * 0.07;
      sPos.setY(i, wave);
    }
    sPos.needsUpdate = true;

    // 3. 體積光束微擺
    this.godRays.forEach((ray) => {
      ray.position.x = ray.userData.baseX + Math.sin(this.elapsed * 0.45 + ray.userData.phase) * 0.5;
    });

    // 4. 水中微粒緩慢漂流
    const dPos = this.dustPoints.geometry.attributes.position;
    for (let i = 0; i < dPos.count; i++) {
      let y = dPos.getY(i) + dt * 0.07;
      let x = dPos.getX(i) + Math.sin(this.elapsed * 0.6 + i) * dt * 0.04;
      if (y > this.tank.surfaceY - 0.3) y = this.tank.sandY + 0.4;
      dPos.setXY(i, x, y);
    }
    dPos.needsUpdate = true;

    // 5. 造景搖曳與打氣冒泡
    this.decors.forEach((decor) => {
      decor.animatedParts.forEach((part) => {
        if (part.kind === "sway") {
          part.mesh.rotation.z +=
            (Math.sin(this.elapsed * 1.5 + part.phase) * part.amp - part.mesh.rotation.z) * dt * 2.5;
        } else if (part.kind === "chestLid") {
          part.mesh.rotation.x = -0.52 + Math.sin(this.elapsed * 0.9 + part.phase) * 0.18;
        }
      });

      if (decor.bubbleOrigins.length > 0 && this.bubbleIntensity > 0) {
        if (Math.random() < dt * 4.2 * this.bubbleIntensity) {
          const origin = decor.bubbleOrigins[Math.floor(Math.random() * decor.bubbleOrigins.length)];
          const worldOrigin = origin.clone().multiplyScalar(decor.scale).applyAxisAngle(
            new THREE.Vector3(0, 1, 0),
            decor.rotationY
          );
          this.spawnBubble(
            decor.group.position.x + worldOrigin.x + (Math.random() - 0.5) * 0.14,
            decor.group.position.y + worldOrigin.y,
            decor.group.position.z + worldOrigin.z + (Math.random() - 0.5) * 0.14
          );
        }
      }
    });

    if (this.bubbleIntensity > 0 && Math.random() < dt * 1.6 * this.bubbleIntensity) {
      this.spawnBubble(
        (Math.random() - 0.5) * this.tank.width * 0.85,
        this.tank.sandY + 0.2,
        (Math.random() - 0.5) * this.tank.depth * 0.75
      );
    }

    // 6. 上升氣泡更新
    for (let i = this.bubbles.length - 1; i >= 0; i--) {
      const b = this.bubbles[i];
      b.mesh.position.y += b.speed * dt;
      b.mesh.position.x += Math.sin(this.elapsed * 4 + b.wobblePhase) * b.wobbleAmp;
      if (b.mesh.position.y >= this.tank.surfaceY - 0.1) {
        this.scene.remove(b.mesh);
        this.bubbles.splice(i, 1);
      }
    }

    // 7. 互動水波環更新
    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const r = this.ripples[i];
      r.age += dt;
      const progress = r.age / r.maxAge;
      const scale = 1 + progress * 9.5;
      r.mesh.scale.setScalar(scale);
      r.mesh.material.opacity = (1 - progress) * 0.75;
      r.mesh.lookAt(this.camera.position);
      if (progress >= 1) {
        this.scene.remove(r.mesh);
        r.mesh.geometry.dispose();
        r.mesh.material.dispose();
        this.ripples.splice(i, 1);
      }
    }

    // 8. 飼料下沉更新
    for (let i = this.foods.length - 1; i >= 0; i--) {
      const f = this.foods[i];
      f.age += dt;
      const groundY = this.getSandHeightAt(f.mesh.position.x, f.mesh.position.z) + 0.12;
      if (f.mesh.position.y > groundY) {
        f.mesh.position.y -= f.sinkSpeed * dt;
        f.mesh.position.x += Math.sin(this.elapsed * 2 + f.driftPhase) * dt * 0.15;
      }
      if (f.age > 28) {
        this.scene.remove(f.mesh);
        this.foods.splice(i, 1);
      }
    }

    if (this.attractTimer > 0) {
      this.attractTimer -= dt;
      if (this.attractTimer <= 0) this.attractPoint = null;
    }

    this._updateFishes(dt);

    // 單隻生物第三人稱跟隨 或 第一人稱魚眼視角（FPV）
    if (this.followingFish) {
      const fPos = this.followingFish.mesh.position;
      if (this.followMode === "fpv") {
        // 第一人稱視角：化身這條魚，從魚眼位置朝前進方向平滑看出去！
        const forward = this.followingFish.velocity.clone();
        if (forward.lengthSq() < 0.001) {
          forward.set(0, 0, 1).applyQuaternion(this.followingFish.mesh.quaternion);
        } else {
          forward.normalize();
        }
        const eyePos = fPos.clone().addScaledVector(forward, 0.28);
        eyePos.y += 0.1;
        const lookAhead = fPos.clone().addScaledVector(forward, 6.0);
        this.camera.position.lerp(eyePos, Math.min(1, dt * 7.5));
        this.controls.target.lerp(lookAhead, Math.min(1, dt * 6.0));
        this.camera.lookAt(this.controls.target);
      } else {
        this.controls.target.lerp(fPos, Math.min(1, dt * 4.5));
        const desiredCam = fPos.clone().add(new THREE.Vector3(0, 0.7, 5.4));
        desiredCam.x = THREE.MathUtils.clamp(desiredCam.x, -this.tank.width * 0.45, this.tank.width * 0.45);
        desiredCam.y = THREE.MathUtils.clamp(desiredCam.y, this.tank.sandY + 1.8, this.tank.surfaceY - 0.6);
        desiredCam.z = THREE.MathUtils.clamp(desiredCam.z, 2.5, 16.5);
        this.camera.position.lerp(desiredCam, Math.min(1, dt * 2.8));
      }
    }

    // 選取中造景的發光底環呼吸效果
    if (this.decorSelectionRing && this.decorSelectionRing.visible) {
      this.decorSelectionRing.rotation.z = this.elapsed * 0.8;
    }

    this.statsTimer += dt;
    if (this.statsTimer > 1.2) {
      this.statsTimer = 0;
      this._emitStats();
      if (this.selectedFish && this.onCreatureSelected) {
        this.onCreatureSelected(this._serializeFishInfo(this.selectedFish));
      }
    }

    this.controls.update();

    // 右鍵平移安全邊界限制，避免不小心將魚缸移出畫面外
    if (this.followMode === "none") {
      this.controls.target.x = THREE.MathUtils.clamp(this.controls.target.x, -8.5, 8.5);
      this.controls.target.y = THREE.MathUtils.clamp(this.controls.target.y, -3.8, 3.8);
      this.controls.target.z = THREE.MathUtils.clamp(this.controls.target.z, -4.5, 4.5);
    }

    this.renderer.render(this.scene, this.camera);

    if (this.onFrameUpdate) {
      this.onFrameUpdate();
    }

    // 若正在錄影，將本幀與客製浮水印同步合成到錄影畫布
    if (this.recordCtx && this.recordCanvas && this.isRecording()) {
      this.recordCtx.drawImage(this.renderer.domElement, 0, 0, this.recordCanvas.width, this.recordCanvas.height);
      this._drawWatermark(this.recordCtx, this.recordCanvas.width, this.recordCanvas.height, this.recordWatermarkOpts);
    }
  }

  _updateFishes(dt) {
    const halfW = this.tank.width * 0.45;
    const halfD = this.tank.depth * 0.43;
    const minY = this.tank.sandY + 1.45;
    const maxY = this.tank.surfaceY - 0.85;

    const steer = new THREE.Vector3();
    const sep = new THREE.Vector3();
    const align = new THREE.Vector3();
    const coh = new THREE.Vector3();

    for (let i = 0; i < this.fishes.length; i++) {
      const fish = this.fishes[i];
      const pos = fish.mesh.position;
      const behavior = fish.spec.behavior || "swim";
      steer.set(0, 0, 0);

      fish.hunger = Math.max(15, fish.hunger - dt * 0.35);

      // 特殊生物 1：夢幻水母（優雅垂直脈動漂浮）
      if (behavior === "jelly") {
        fish.swimPhase += dt * 2.4 * this.swimSpeedScale;
        const pulse = Math.sin(fish.swimPhase);
        pos.y += (pulse * 0.32 + 0.04) * dt * this.swimSpeedScale;
        pos.x += Math.sin(this.elapsed * 0.4 + fish.wanderAngle) * dt * 0.38;
        pos.z += Math.cos(this.elapsed * 0.35 + fish.wanderAngle) * dt * 0.28;
        if (pos.y > maxY - 0.6) pos.y = maxY - 0.6;
        if (pos.y < minY + 1.2) pos.y = minY + 1.2;
        pos.x = THREE.MathUtils.clamp(pos.x, -halfW + 1.2, halfW - 1.2);
        pos.z = THREE.MathUtils.clamp(pos.z, -halfD + 1.2, halfD - 1.2);

        const cp = fish.mesh.userData.creatureParts;
        if (cp && cp.kind === "jelly") {
          cp.bell.scale.set(1 + pulse * 0.14, 1 - pulse * 0.16, 1 + pulse * 0.14);
          cp.tentacles.forEach((tObj) => {
            tObj.mesh.rotation.z = Math.sin(this.elapsed * 2.4 + tObj.phase) * 0.18;
            tObj.mesh.rotation.x = Math.cos(this.elapsed * 2.0 + tObj.phase) * 0.12;
          });
        }
        continue;
      }

      // 特殊生物 2：迷你水族蟹／派大紅海星（在沙床表面漫步爬行）
      if (behavior === "crab" || behavior === "starfish") {
        fish.swimPhase += dt * (behavior === "crab" ? 4.5 : 1.2) * this.swimSpeedScale;
        fish.wanderAngle += (Math.random() - 0.5) * dt * 0.85;
        pos.x += Math.cos(fish.wanderAngle) * fish.spec.speed * dt * this.swimSpeedScale;
        pos.z += Math.sin(fish.wanderAngle) * fish.spec.speed * 0.5 * dt * this.swimSpeedScale;
        if (pos.x > halfW - 1.5 || pos.x < -halfW + 1.5) fish.wanderAngle = Math.PI - fish.wanderAngle;
        if (pos.z > halfD - 1.5 || pos.z < -halfD + 1.5) fish.wanderAngle = -fish.wanderAngle;
        pos.x = THREE.MathUtils.clamp(pos.x, -halfW + 1.2, halfW - 1.2);
        pos.z = THREE.MathUtils.clamp(pos.z, -halfD + 1.2, halfD - 1.2);
        pos.y = this.getSandHeightAt(pos.x, pos.z) + 0.06;
        fish.mesh.rotation.y =
          behavior === "starfish"
            ? fish.mesh.rotation.y + dt * 0.25
            : Math.sin(this.elapsed * 0.5 + fish.wanderAngle) * 0.4;

        const cp = fish.mesh.userData.creatureParts;
        if (cp && cp.kind === "crab") {
          cp.claws.forEach((cl) => {
            cl.pivot.rotation.z = cl.side * (0.1 + Math.sin(fish.swimPhase) * 0.22);
          });
        }
        continue;
      }

      // 特殊生物 3：黃金海馬（保持直立姿態優雅漂浮＋背鰭快振）
      if (behavior === "seahorse") {
        fish.swimPhase += dt * 14 * this.swimSpeedScale;
        fish.wanderAngle += (Math.random() - 0.5) * dt * 0.9;
        const vx = Math.cos(fish.wanderAngle) * fish.spec.speed * this.swimSpeedScale;
        const vz = Math.sin(fish.wanderAngle) * fish.spec.speed * this.swimSpeedScale;
        pos.x += vx * dt;
        pos.z += vz * dt;
        pos.y += Math.sin(this.elapsed * 1.4 + fish.wanderAngle) * dt * 0.28;
        if (pos.x > halfW - 1.5 || pos.x < -halfW + 1.5) fish.wanderAngle = Math.PI - fish.wanderAngle;
        if (pos.z > halfD - 1.5 || pos.z < -halfD + 1.5) fish.wanderAngle = -fish.wanderAngle;
        pos.x = THREE.MathUtils.clamp(pos.x, -halfW + 1.2, halfW - 1.2);
        pos.y = THREE.MathUtils.clamp(pos.y, minY + 0.5, maxY - 0.6);
        pos.z = THREE.MathUtils.clamp(pos.z, -halfD + 1.2, halfD - 1.2);
        fish.mesh.rotation.y = Math.atan2(vx, vz);

        const cp = fish.mesh.userData.creatureParts;
        if (cp && cp.kind === "seahorse") {
          cp.fin.rotation.y = Math.PI / 2 + Math.sin(fish.swimPhase) * 0.45;
        }
        continue;
      }

      let targetFoodIndex = -1;
      let minFoodDist = 9.5;
      for (let fIdx = 0; fIdx < this.foods.length; fIdx++) {
        const d = pos.distanceTo(this.foods[fIdx].mesh.position);
        if (d < minFoodDist) {
          minFoodDist = d;
          targetFoodIndex = fIdx;
        }
      }

      let chasing = false;
      if (targetFoodIndex !== -1) {
        const food = this.foods[targetFoodIndex];
        const toFood = food.mesh.position.clone().sub(pos);
        if (minFoodDist < 0.65) {
          this.scene.remove(food.mesh);
          this.foods.splice(targetFoodIndex, 1);
          fish.hunger = Math.min(100, fish.hunger + food.nutrition);
          fish.energy = Math.min(100, fish.energy + 12);
          // 吃飼料後體型緩慢成長（最多長到 1.32 倍）
          if (fish.growth < 1.32) {
            fish.growth = Math.min(1.32, fish.growth + 0.025);
            fish.mesh.scale.setScalar(fish.growth);
          }
          this.totalFedCount += 1;
          this.spawnBubble(pos.x, pos.y + 0.15, pos.z);
          this.audio.playBubble(0.04);
        } else {
          steer.add(toFood.normalize().multiplyScalar(5.5));
          chasing = true;
        }
      } else if (this.attractPoint) {
        const toAttract = this.attractPoint.clone().sub(pos);
        const dist = toAttract.length();
        if (dist > 1.3 && dist < 11) {
          steer.add(toAttract.normalize().multiplyScalar(2.4));
        }
      }

      sep.set(0, 0, 0);
      align.set(0, 0, 0);
      coh.set(0, 0, 0);
      let sameCount = 0;

      for (let j = 0; j < this.fishes.length; j++) {
        if (i === j) continue;
        const other = this.fishes[j];
        const diff = pos.clone().sub(other.mesh.position);
        const dist = diff.length();

        if (dist < 1.6 && dist > 0.001) {
          sep.add(diff.divideScalar(dist * dist));
        }
        if (other.species === fish.species && dist < 4.8) {
          align.add(other.velocity);
          coh.add(other.mesh.position);
          sameCount++;
        }
      }

      steer.add(sep.multiplyScalar(1.85));
      if (sameCount > 0) {
        align.divideScalar(sameCount).sub(fish.velocity).multiplyScalar(0.55 * fish.spec.schooling);
        coh.divideScalar(sameCount).sub(pos).multiplyScalar(0.42 * fish.spec.schooling);
        steer.add(align).add(coh);
      }

      fish.wanderAngle += (Math.random() - 0.5) * dt * 2.2;
      steer.x += Math.cos(fish.wanderAngle) * 0.45;
      steer.z += Math.sin(fish.wanderAngle) * 0.45;
      steer.y += Math.sin(this.elapsed * 0.9 + fish.swimPhase) * 0.22;

      const margin = 1.8;
      const localMinY = behavior === "bottom" ? this.getSandHeightAt(pos.x, pos.z) + 0.35 : minY;
      const localMaxY = behavior === "bottom" ? this.tank.sandY + 2.6 : maxY;
      if (pos.x > halfW - margin) steer.x -= (pos.x - (halfW - margin)) * 2.6;
      if (pos.x < -halfW + margin) steer.x += (-halfW + margin - pos.x) * 2.6;
      if (pos.z > halfD - margin) steer.z -= (pos.z - (halfD - margin)) * 2.6;
      if (pos.z < -halfD + margin) steer.z += (-halfD + margin - pos.z) * 2.6;
      if (pos.y > localMaxY - 0.6) steer.y -= (pos.y - (localMaxY - 0.6)) * 3.0;
      if (pos.y < localMinY + 0.6) steer.y += (localMinY + 0.6 - pos.y) * 3.0;

      fish.velocity.addScaledVector(steer, dt);
      const maxSpeed = fish.spec.speed * this.swimSpeedScale * (chasing ? 1.75 : 1.0);
      const minSpeed = fish.spec.speed * 0.45 * this.swimSpeedScale;
      const curSpeed = fish.velocity.length();
      if (curSpeed > maxSpeed) {
        fish.velocity.multiplyScalar(maxSpeed / curSpeed);
      } else if (curSpeed < minSpeed && curSpeed > 0.001) {
        fish.velocity.multiplyScalar(minSpeed / curSpeed);
      }

      pos.addScaledVector(fish.velocity, dt);
      pos.x = THREE.MathUtils.clamp(pos.x, -halfW, halfW);
      pos.y = THREE.MathUtils.clamp(pos.y, localMinY, localMaxY);
      pos.z = THREE.MathUtils.clamp(pos.z, -halfD, halfD);

      const lookTarget = pos.clone().add(fish.velocity);
      fish.mesh.lookAt(lookTarget);

      const speedRatio = curSpeed / Math.max(0.4, fish.spec.speed);
      fish.swimPhase += dt * (6.2 + speedRatio * 5.2);
      const parts = fish.mesh.userData.fishParts;
      const cParts = fish.mesh.userData.creatureParts;
      if (parts) {
        const wag = Math.sin(fish.swimPhase);
        parts.tailPivot.rotation.y = wag * (0.32 + speedRatio * 0.14);
        parts.bodyMesh.rotation.y = -wag * 0.055;
        parts.leftPec.rotation.y = 0.48 + Math.sin(fish.swimPhase * 0.8) * 0.24;
        parts.rightPec.rotation.y = -0.48 - Math.sin(fish.swimPhase * 0.8) * 0.24;
      } else if (cParts && cParts.kind === "turtle") {
        // 水龜優雅划水
        const stroke = Math.sin(fish.swimPhase * 0.55);
        cParts.flippers.forEach((fl) => {
          fl.pivot.rotation.y = fl.side * (fl.isFront ? stroke * 0.55 : -stroke * 0.25);
          fl.pivot.rotation.z = fl.side * stroke * 0.18;
        });
      } else if (cParts && cParts.kind === "ray") {
        // 藍點魔鬼魚優雅雙翼滑翔拍動
        const flap = Math.sin(fish.swimPhase * 0.48);
        cParts.wings.forEach((w) => {
          w.pivot.rotation.z = w.side * flap * 0.26;
        });
      } else if (cParts && cParts.kind === "mermaid") {
        // 吉祥物美人魚優雅海豚式上下擺尾＋雙手輕柔划水
        const wave = Math.sin(fish.swimPhase * 0.62);
        const wave2 = Math.sin(fish.swimPhase * 0.62 - 0.85);
        cParts.upperTailPivot.rotation.x = wave * 0.26;
        cParts.lowerTailPivot.rotation.x = wave2 * 0.38;
        cParts.arms.forEach((a) => {
          a.pivot.rotation.y = a.side * (0.15 + wave * 0.22);
          a.pivot.rotation.x = wave * 0.16;
        });
      }
    }
  }
}
