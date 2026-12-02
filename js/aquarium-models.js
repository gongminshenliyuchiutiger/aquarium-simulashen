import * as THREE from "three";

/**
 * 高擬真水生生物配置表（10 種觀賞魚 + 4 種特色水生生物 = 14 種）
 * behavior: "swim" | "jelly" | "turtle" | "bottom" | "crab"
 */
export const FISH_SPECIES = {
  cichlidBlue: {
    name: "藍斑馬慈鯛",
    category: "fish",
    behavior: "swim",
    length: 1.48,
    height: 0.64,
    width: 0.34,
    tailSize: 0.44,
    dorsalHeight: 0.25,
    finColor: 0x38bdf8,
    speed: 1.65,
    schooling: 0.45,
  },
  cichlidYellow: {
    name: "電光黃王子",
    category: "fish",
    behavior: "swim",
    length: 1.38,
    height: 0.58,
    width: 0.32,
    tailSize: 0.42,
    dorsalHeight: 0.23,
    finColor: 0xfacc15,
    speed: 1.75,
    schooling: 0.5,
  },
  cichlidRed: {
    name: "紅寶石慈鯛",
    category: "fish",
    behavior: "swim",
    length: 1.52,
    height: 0.66,
    width: 0.36,
    tailSize: 0.46,
    dorsalHeight: 0.26,
    finColor: 0xf97316,
    speed: 1.55,
    schooling: 0.4,
  },
  clownfish: {
    name: "公子小丑魚",
    category: "fish",
    behavior: "swim",
    length: 1.08,
    height: 0.56,
    width: 0.32,
    tailSize: 0.4,
    dorsalHeight: 0.24,
    finColor: 0xff8c32,
    speed: 1.5,
    schooling: 0.45,
  },
  bluetang: {
    name: "藍倒吊",
    category: "fish",
    behavior: "swim",
    length: 1.32,
    height: 0.74,
    width: 0.28,
    tailSize: 0.46,
    dorsalHeight: 0.28,
    finColor: 0xffd43b,
    speed: 1.95,
    schooling: 0.55,
  },
  koi: {
    name: "紅白錦鯉",
    category: "fish",
    behavior: "swim",
    length: 1.72,
    height: 0.6,
    width: 0.44,
    tailSize: 0.58,
    dorsalHeight: 0.26,
    finColor: 0xfff1e6,
    speed: 1.32,
    schooling: 0.35,
  },
  neon: {
    name: "霓虹燈魚",
    category: "fish",
    behavior: "swim",
    length: 0.66,
    height: 0.26,
    width: 0.16,
    tailSize: 0.25,
    dorsalHeight: 0.13,
    finColor: 0x67e8f9,
    speed: 2.35,
    schooling: 0.92,
  },
  angelfish: {
    name: "白金神仙魚",
    category: "fish",
    behavior: "swim",
    length: 1.18,
    height: 1.02,
    width: 0.19,
    tailSize: 0.52,
    dorsalHeight: 0.54,
    finColor: 0xe2e8f0,
    speed: 1.25,
    schooling: 0.42,
  },
  betta: {
    name: "夢幻鬥魚",
    category: "fish",
    behavior: "swim",
    length: 1.2,
    height: 0.52,
    width: 0.24,
    tailSize: 0.74,
    dorsalHeight: 0.44,
    finColor: 0xf472b6,
    speed: 1.25,
    schooling: 0.2,
  },
  discus: {
    name: "七彩神仙魚",
    category: "fish",
    behavior: "swim",
    length: 1.22,
    height: 1.16,
    width: 0.2,
    tailSize: 0.38,
    dorsalHeight: 0.26,
    finColor: 0x22d3ee,
    speed: 1.12,
    schooling: 0.5,
  },
  turtle: {
    name: "迷你水龜",
    category: "creature",
    behavior: "turtle",
    length: 1.6,
    height: 0.62,
    width: 1.1,
    speed: 0.95,
    schooling: 0.15,
  },
  jellyfish: {
    name: "夢幻水母",
    category: "creature",
    behavior: "jelly",
    length: 1.0,
    height: 1.5,
    width: 1.0,
    speed: 0.52,
    schooling: 0.1,
  },
  shrimp: {
    name: "極火水晶蝦",
    category: "creature",
    behavior: "bottom",
    length: 0.76,
    height: 0.28,
    width: 0.24,
    speed: 0.85,
    schooling: 0.35,
  },
  crab: {
    name: "迷你水族蟹",
    category: "creature",
    behavior: "crab",
    length: 0.75,
    height: 0.42,
    width: 0.92,
    speed: 0.65,
    schooling: 0.1,
  },
  seahorse: {
    name: "黃金海馬",
    category: "creature",
    behavior: "seahorse",
    length: 0.55,
    height: 1.25,
    width: 0.35,
    speed: 0.58,
    schooling: 0.2,
  },
  starfish: {
    name: "派大紅海星",
    category: "creature",
    behavior: "starfish",
    length: 0.95,
    height: 0.2,
    width: 0.95,
    speed: 0.22,
    schooling: 0.05,
  },
  stingray: {
    name: "藍點魔鬼魚",
    category: "creature",
    behavior: "ray",
    length: 1.85,
    height: 0.28,
    width: 1.65,
    speed: 1.15,
    schooling: 0.25,
  },
  puffer: {
    name: "圓滾滾河豚",
    category: "creature",
    behavior: "swim",
    length: 0.92,
    height: 0.82,
    width: 0.78,
    tailSize: 0.28,
    dorsalHeight: 0.16,
    finColor: 0xfde047,
    speed: 0.95,
    schooling: 0.2,
  },
  octopus: {
    name: "迷你可愛章魚",
    category: "creature",
    behavior: "jelly",
    length: 1.05,
    height: 1.25,
    width: 1.05,
    speed: 0.72,
    schooling: 0.1,
  },
  axolotl: {
    name: "粉紅六角恐龍",
    category: "creature",
    behavior: "bottom",
    length: 1.48,
    height: 0.44,
    width: 0.56,
    speed: 0.82,
    schooling: 0.15,
  },
  mermaid: {
    name: "快樂美人魚",
    category: "creature",
    behavior: "mermaid",
    maxCount: 1,
    length: 1.95,
    height: 0.78,
    width: 0.65,
    speed: 1.15,
    schooling: 0.1,
  },
  tigerfish: {
    name: "幸福老虎魚",
    category: "creature",
    behavior: "mermaid",
    length: 1.68,
    height: 0.72,
    width: 0.62,
    speed: 1.28,
    schooling: 0.25,
  },
};

const textureCache = new Map();
const envTexCache = new Map();

/**
 * 建立半透明放射狀鰭條貼圖，讓魚鰭像真實活體一樣有細緻條紋與通透感
 */
function getFinTexture() {
  if (envTexCache.has("fin")) return envTexCache.get("fin");
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 128, 0);
  grad.addColorStop(0, "rgba(255,255,255,0.92)");
  grad.addColorStop(0.65, "rgba(255,255,255,0.68)");
  grad.addColorStop(1, "rgba(255,255,255,0.28)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  // 細緻鰭條脈絡
  ctx.strokeStyle = "rgba(255,255,255,0.35)";
  ctx.lineWidth = 1.5;
  for (let y = 6; y < 128; y += 8) {
    ctx.beginPath();
    ctx.moveTo(0, 64);
    ctx.lineTo(128, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  envTexCache.set("fin", tex);
  return tex;
}

/**
 * 繪製高解析擬真魚身紋理（包含漸層體色、斑紋、鰓蓋陰影與細緻反光魚鱗）
 */
function getFishTexture(speciesKey) {
  if (textureCache.has(speciesKey)) {
    return textureCache.get(speciesKey);
  }

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  if (speciesKey === "cichlidBlue") {
    // 藍斑馬慈鯛（參考圖經典藍黑橫條慈鯛）
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, "#0284c7");
    grad.addColorStop(0.5, "#0ea5e9");
    grad.addColorStop(0.82, "#38bdf8");
    grad.addColorStop(1, "#bae6fd");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    // 垂直深黑藍斑馬條紋
    ctx.fillStyle = "rgba(8, 20, 42, 0.88)";
    for (let x = 115; x <= 415; x += 48) {
      ctx.beginPath();
      ctx.ellipse(x, 118, 13, 108, 0.08, 0, Math.PI * 2);
      ctx.fill();
    }
    // 頭部金屬藍高光
    const headGrad = ctx.createRadialGradient(78, 110, 10, 88, 118, 70);
    headGrad.addColorStop(0, "rgba(125, 211, 252, 0.7)");
    headGrad.addColorStop(1, "rgba(14, 165, 233, 0)");
    ctx.fillStyle = headGrad;
    ctx.fillRect(0, 0, 180, 256);
  } else if (speciesKey === "cichlidYellow") {
    // 電光黃王子（鮮亮檸檬金黃＋背部黑線）
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, "#eab308");
    grad.addColorStop(0.42, "#fde047");
    grad.addColorStop(0.85, "#fef08a");
    grad.addColorStop(1, "#fef9c3");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    // 背緣細緻炭黑邊
    ctx.fillStyle = "rgba(24, 24, 27, 0.72)";
    ctx.fillRect(80, 0, 340, 22);
  } else if (speciesKey === "cichlidRed") {
    // 紅寶石慈鯛（溫潤亮橘紅＋淡淡金屬藍亮點）
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, "#c2410c");
    grad.addColorStop(0.45, "#f97316");
    grad.addColorStop(0.85, "#fb923c");
    grad.addColorStop(1, "#fed7aa");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    // 微弱珠光亮點
    ctx.fillStyle = "rgba(255, 237, 213, 0.32)";
    for (let i = 0; i < 65; i++) {
      ctx.beginPath();
      ctx.arc(90 + Math.random() * 340, 55 + Math.random() * 145, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (speciesKey === "clownfish") {
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, "#ea580c");
    grad.addColorStop(0.5, "#ff7b1c");
    grad.addColorStop(1, "#fdba74");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    const stripes = [
      { x: 110, w: 42 },
      { x: 252, w: 54 },
      { x: 404, w: 32 },
    ];
    stripes.forEach((s) => {
      ctx.fillStyle = "#141414";
      ctx.fillRect(s.x - 6, 0, s.w + 12, 256);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(s.x, 0, s.w, 256);
    });
  } else if (speciesKey === "neon") {
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, "#0f2942");
    grad.addColorStop(0.55, "#d8f1fa");
    grad.addColorStop(1, "#f0f9ff");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    const cyanGrad = ctx.createLinearGradient(0, 72, 0, 128);
    cyanGrad.addColorStop(0, "#00f5ff");
    cyanGrad.addColorStop(1, "#0088ff");
    ctx.fillStyle = cyanGrad;
    ctx.fillRect(45, 76, 360, 44);

    ctx.fillStyle = "#ff2450";
    ctx.fillRect(245, 118, 250, 68);
  } else if (speciesKey === "bluetang") {
    const grad = ctx.createLinearGradient(0, 0, 512, 0);
    grad.addColorStop(0, "#1246d6");
    grad.addColorStop(0.68, "#1d63ff");
    grad.addColorStop(0.84, "#ffd43b");
    grad.addColorStop(1, "#ffca28");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    ctx.fillStyle = "#09132e";
    ctx.beginPath();
    ctx.ellipse(230, 88, 130, 56, 0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1b5cff";
    ctx.beginPath();
    ctx.ellipse(245, 92, 62, 28, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (speciesKey === "koi") {
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, "#fff8f0");
    grad.addColorStop(1, "#f1e6db");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    const patches = [
      { x: 115, y: 78, rx: 64, ry: 44, c: "#e63946" },
      { x: 265, y: 115, rx: 78, ry: 52, c: "#f24822" },
      { x: 392, y: 84, rx: 52, ry: 36, c: "#e63946" },
      { x: 205, y: 66, rx: 28, ry: 18, c: "#1d1d24" },
      { x: 336, y: 146, rx: 26, ry: 17, c: "#1d1d24" },
    ];
    patches.forEach((p) => {
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, p.rx, p.ry, 0.25, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (speciesKey === "betta") {
    const grad = ctx.createLinearGradient(0, 0, 512, 256);
    grad.addColorStop(0, "#2563eb");
    grad.addColorStop(0.42, "#9333ea");
    grad.addColorStop(0.75, "#ec4899");
    grad.addColorStop(1, "#38bdf8");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);
  } else if (speciesKey === "discus") {
    // 藍松石七彩神仙：紅橘底色＋水波狀螢光松石藍條紋
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, "#ea580c");
    grad.addColorStop(0.5, "#f97316");
    grad.addColorStop(1, "#c2410c");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    ctx.strokeStyle = "#22d3ee";
    ctx.lineWidth = 10;
    for (let y = 26; y < 236; y += 26) {
      ctx.beginPath();
      ctx.moveTo(20, y);
      for (let x = 20; x <= 490; x += 40) {
        ctx.lineTo(x, y + Math.sin(x * 0.04 + y) * 9);
      }
      ctx.stroke();
    }
  } else if (speciesKey === "puffer") {
    // 圓滾滾河豚：亮暖黃背＋雪白肚皮＋深棕斑點
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, "#ca8a04");
    grad.addColorStop(0.45, "#facc15");
    grad.addColorStop(0.62, "#fef9c3");
    grad.addColorStop(1, "#ffffff");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    ctx.fillStyle = "rgba(92, 58, 12, 0.72)";
    for (let i = 0; i < 42; i++) {
      ctx.beginPath();
      ctx.arc(70 + Math.random() * 370, 22 + Math.random() * 110, 5 + Math.random() * 6, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // 白金神仙魚（銀白珍珠光澤＋垂直煙灰條紋）
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, "#cbd5e1");
    grad.addColorStop(0.45, "#f8fafc");
    grad.addColorStop(1, "#e2e8f0");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    ctx.fillStyle = "rgba(30, 41, 59, 0.68)";
    [118, 222, 326].forEach((x, idx) => {
      ctx.fillRect(x, 0, idx === 1 ? 30 : 20, 256);
    });
  }

  // 鰓蓋弧線陰影，增添活體立體感
  ctx.strokeStyle = "rgba(0, 0, 0, 0.24)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(112, 128, 52, -Math.PI * 0.42, Math.PI * 0.42);
  ctx.stroke();

  // 細緻魚鱗光澤紋理
  ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
  ctx.lineWidth = 1.1;
  for (let y = 16; y < 244; y += 16) {
    for (let x = 100; x < 486; x += 18) {
      const offset = (y / 16) % 2 === 0 ? 0 : 9;
      ctx.beginPath();
      ctx.arc(x + offset, y, 8.5, -Math.PI * 0.42, Math.PI * 0.42);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(speciesKey, texture);
  return texture;
}

/**
 * 程序化天然青苔岩石紋理＋凹凸貼圖（Behind Glass 擬真風格）
 */
function getMossRockTextures() {
  if (envTexCache.has("mossRock")) return envTexCache.get("mossRock");

  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = 512;
  colorCanvas.height = 512;
  const cCtx = colorCanvas.getContext("2d");

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = 512;
  bumpCanvas.height = 512;
  const bCtx = bumpCanvas.getContext("2d");

  // 基底溫潤灰褐天然溪石色
  cCtx.fillStyle = "#5c5346";
  cCtx.fillRect(0, 0, 512, 512);
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, 512, 512);

  // 多層石塊斑駁肌理與裂縫
  const stonePalette = ["#4b4237", "#6e6456", "#7c7060", "#3e372e", "#877a69"];
  for (let i = 0; i < 1600; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 4 + Math.random() * 24;
    cCtx.fillStyle = stonePalette[i % stonePalette.length];
    cCtx.globalAlpha = 0.25 + Math.random() * 0.35;
    cCtx.beginPath();
    cCtx.ellipse(x, y, r, r * (0.5 + Math.random() * 0.6), Math.random() * Math.PI, 0, Math.PI * 2);
    cCtx.fill();

    const g = 60 + Math.floor(Math.random() * 140);
    bCtx.fillStyle = `rgb(${g},${g},${g})`;
    bCtx.globalAlpha = 0.35;
    bCtx.beginPath();
    bCtx.arc(x, y, r * 0.8, 0, Math.PI * 2);
    bCtx.fill();
  }

  // 上半部自然附生的橄欖綠／翠綠水下青苔
  const mossPalette = ["#3f6212", "#4d7c0f", "#65a30d", "#365314"];
  for (let i = 0; i < 420; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 280; // 偏向石頭受光面上半部
    const r = 6 + Math.random() * 22;
    cCtx.fillStyle = mossPalette[i % mossPalette.length];
    cCtx.globalAlpha = 0.18 + Math.random() * 0.28;
    cCtx.beginPath();
    cCtx.ellipse(x, y, r, r * 0.7, Math.random() * Math.PI, 0, Math.PI * 2);
    cCtx.fill();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  const res = { map, bumpMap };
  envTexCache.set("mossRock", res);
  return res;
}

/**
 * 程序化天然沉木樹皮紋理＋凹凸貼圖
 */
function getDriftwoodTextures() {
  if (envTexCache.has("driftwood")) return envTexCache.get("driftwood");

  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = 512;
  colorCanvas.height = 512;
  const cCtx = colorCanvas.getContext("2d");

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = 512;
  bumpCanvas.height = 512;
  const bCtx = bumpCanvas.getContext("2d");

  cCtx.fillStyle = "#4a3320";
  cCtx.fillRect(0, 0, 512, 512);
  bCtx.fillStyle = "#787878";
  bCtx.fillRect(0, 0, 512, 512);

  // 縱向沉木纖維裂紋
  const woodColors = ["#362314", "#5c4028", "#6d4c31", "#2c1c0f", "#4e3924"];
  for (let i = 0; i < 420; i++) {
    const y = Math.random() * 512;
    const h = 2 + Math.random() * 7;
    cCtx.fillStyle = woodColors[i % woodColors.length];
    cCtx.globalAlpha = 0.45;
    cCtx.fillRect(0, y, 512, h);

    const g = 50 + Math.floor(Math.random() * 160);
    bCtx.fillStyle = `rgb(${g},${g},${g})`;
    bCtx.globalAlpha = 0.5;
    bCtx.fillRect(0, y, 512, h);
  }

  // 少量沉木附生青苔點綴
  for (let i = 0; i < 120; i++) {
    cCtx.fillStyle = "#4d7c0f";
    cCtx.globalAlpha = 0.22;
    cCtx.beginPath();
    cCtx.ellipse(Math.random() * 512, Math.random() * 512, 18, 6, 0, 0, Math.PI * 2);
    cCtx.fill();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  const res = { map, bumpMap };
  envTexCache.set("driftwood", res);
  return res;
}

/**
 * 建立 3D 迷你水龜模型（+Z 朝頭，四肢可划水動畫）
 */
function createTurtleMesh() {
  const root = new THREE.Group();

  // 龜甲（帶深綠與金褐斑塊）
  const shellGeo = new THREE.SphereGeometry(0.62, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.58);
  shellGeo.scale(0.88, 0.62, 1.15);
  const shellMat = new THREE.MeshStandardMaterial({
    color: 0x365314,
    roughness: 0.55,
    metalness: 0.08,
  });
  const shell = new THREE.Mesh(shellGeo, shellMat);
  shell.position.y = -0.05;
  shell.castShadow = true;
  root.add(shell);

  // 龜甲邊緣紋路環
  const rimMat = new THREE.MeshStandardMaterial({ color: 0x65a30d, roughness: 0.6 });
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.06, 8, 20), rimMat);
  rim.rotation.x = Math.PI / 2;
  rim.scale.set(0.9, 1.16, 1);
  rim.position.y = -0.04;
  root.add(rim);

  // 腹甲
  const bellyMat = new THREE.MeshStandardMaterial({ color: 0xd9c88a, roughness: 0.7 });
  const belly = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.42, 0.1, 16), bellyMat);
  belly.scale.set(0.92, 1, 1.12);
  belly.position.y = -0.1;
  root.add(belly);

  const skinMat = new THREE.MeshStandardMaterial({ color: 0x4d7c0f, roughness: 0.65 });

  // 龜頭與雙眼
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 12), skinMat);
  head.scale.set(0.9, 0.85, 1.25);
  head.position.set(0, 0.02, 0.78);
  root.add(head);

  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.1 });
  [-1, 1].forEach((side) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), eyeMat);
    eye.position.set(side * 0.11, 0.08, 0.9);
    root.add(eye);
  });

  // 四肢（前鰭較長，游泳時優雅划動）
  const flippers = [];
  const flGeo = new THREE.SphereGeometry(0.18, 10, 8);
  flGeo.scale(1.6, 0.25, 0.65);

  [
    { x: 0.48, z: 0.34, s: 1.0, side: 1 },
    { x: -0.48, z: 0.34, s: 1.0, side: -1 },
    { x: 0.38, z: -0.44, s: 0.72, side: 1 },
    { x: -0.38, z: -0.44, s: 0.72, side: -1 },
  ].forEach((cfg) => {
    const pivot = new THREE.Group();
    pivot.position.set(cfg.x, -0.06, cfg.z);
    const fl = new THREE.Mesh(flGeo, skinMat);
    fl.position.x = cfg.side * 0.16 * cfg.s;
    fl.scale.setScalar(cfg.s);
    pivot.add(fl);
    root.add(pivot);
    flippers.push({ pivot, side: cfg.side, isFront: cfg.z > 0 });
  });

  root.userData.creatureParts = { kind: "turtle", flippers };
  return root;
}

/**
 * 建立 3D 夢幻發光水母模型（傘蓋脈動＋多條漂浮觸手）
 */
function createJellyfishMesh() {
  const root = new THREE.Group();
  const bellGeo = new THREE.SphereGeometry(0.42, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.56);
  const bellMat = new THREE.MeshPhysicalMaterial({
    color: 0xf0abfc,
    emissive: 0xc026d3,
    emissiveIntensity: 0.52,
    roughness: 0.12,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
  });
  const bell = new THREE.Mesh(bellGeo, bellMat);
  bell.position.y = 0.25;
  root.add(bell);

  // 內部發光核心
  const coreMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.7,
  });
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), coreMat);
  core.position.y = 0.35;
  root.add(core);

  // 觸手群
  const tentacleMat = new THREE.MeshBasicMaterial({
    color: 0xf5d0fe,
    transparent: true,
    opacity: 0.65,
  });
  const tentacles = [];
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const r = i % 2 === 0 ? 0.26 : 0.14;
    const h = 0.72 + (i % 3) * 0.18;
    const tGeo = new THREE.CylinderGeometry(0.016, 0.005, h, 5);
    tGeo.translate(0, -h / 2, 0);
    const tMesh = new THREE.Mesh(tGeo, tentacleMat);
    tMesh.position.set(Math.cos(ang) * r, 0.22, Math.sin(ang) * r);
    root.add(tMesh);
    tentacles.push({ mesh: tMesh, phase: i * 0.8 });
  }

  root.userData.creatureParts = { kind: "jelly", bell, tentacles };
  return root;
}

/**
 * 建立 3D 極火水晶蝦模型（亮紅分節蝦身＋白色長觸鬚）
 */
function createShrimpMesh() {
  const root = new THREE.Group();
  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: 0xef4444,
    roughness: 0.2,
    clearcoat: 0.9,
    emissive: 0x991b1b,
    emissiveIntensity: 0.2,
  });

  // 4 節彎曲蝦體
  const segs = [
    { z: 0.18, y: 0.02, r: 0.11 },
    { z: 0.02, y: 0.05, r: 0.105 },
    { z: -0.14, y: 0.03, r: 0.088 },
    { z: -0.28, y: -0.02, r: 0.065 },
  ];
  segs.forEach((s) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(s.r, 10, 8), bodyMat);
    m.scale.set(0.85, 0.95, 1.35);
    m.position.set(0, s.y, s.z);
    root.add(m);
  });

  // 扇形小尾
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.16, 6), bodyMat);
  tail.rotation.x = -Math.PI / 2;
  tail.position.set(0, -0.05, -0.38);
  root.add(tail);

  // 黑亮小眼＋一對細長白觸鬚
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x050505 });
  const antMat = new THREE.MeshBasicMaterial({ color: 0xfef2f2, transparent: true, opacity: 0.85 });
  [-1, 1].forEach((side) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 6), eyeMat);
    eye.position.set(side * 0.06, 0.07, 0.29);
    root.add(eye);

    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.003, 0.45, 5), antMat);
    ant.rotation.x = Math.PI * 0.42;
    ant.rotation.z = side * 0.35;
    ant.position.set(side * 0.12, 0.05, 0.44);
    root.add(ant);
  });

  root.userData.creatureParts = { kind: "shrimp", tail };
  return root;
}

/**
 * 建立 3D 迷你水族蟹模型（亮橘圓甲＋一對大螯＋八足）
 */
function createCrabMesh() {
  const root = new THREE.Group();
  const shellMat = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.45 });
  const clawMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.4 });

  const carapace = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 10), shellMat);
  carapace.scale.set(1.3, 0.56, 1.0);
  carapace.position.y = 0.16;
  carapace.castShadow = true;
  root.add(carapace);

  // 立體眼柄
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x09090b });
  [-1, 1].forEach((side) => {
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.12, 6), shellMat);
    stalk.position.set(side * 0.12, 0.28, 0.22);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), eyeMat);
    eye.position.set(side * 0.12, 0.35, 0.23);
    root.add(stalk, eye);
  });

  // 左右大螯
  const claws = [];
  [-1, 1].forEach((side) => {
    const clawPivot = new THREE.Group();
    clawPivot.position.set(side * 0.3, 0.14, 0.2);
    const pincer = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), clawMat);
    pincer.scale.set(1.3, 0.8, 0.9);
    pincer.position.set(side * 0.1, 0.04, 0.12);
    clawPivot.add(pincer);
    root.add(clawPivot);
    claws.push({ pivot: clawPivot, side });
  });

  // 左右步足
  const legGeo = new THREE.CylinderGeometry(0.02, 0.012, 0.28, 5);
  [-1, 1].forEach((side) => {
    for (let i = 0; i < 3; i++) {
      const leg = new THREE.Mesh(legGeo, shellMat);
      leg.position.set(side * 0.36, 0.08, 0.05 - i * 0.12);
      leg.rotation.z = side * 0.85;
      root.add(leg);
    }
  });

  root.userData.creatureParts = { kind: "crab", claws };
  return root;
}

/**
 * 建立 3D 黃金海馬模型（直立 S 型身軀＋細長吻部＋捲尾＋微振背鰭）
 */
function createSeahorseMesh() {
  const root = new THREE.Group();
  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: 0xf59e0b,
    roughness: 0.35,
    clearcoat: 0.6,
  });

  // S 形彎曲海馬主體
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.42, 0.08),   // 頭頂
    new THREE.Vector3(0, 0.25, -0.02),  // 頸部
    new THREE.Vector3(0, 0.02, 0.14),   // 圓鼓腹部
    new THREE.Vector3(0, -0.24, 0.02),  // 下身
    new THREE.Vector3(0, -0.45, -0.04), // 捲尾上段
    new THREE.Vector3(0, -0.52, 0.1),   // 捲尾內彎
    new THREE.Vector3(0, -0.42, 0.15),  // 尾尖
  ]);
  const geo = new THREE.TubeGeometry(curve, 32, 0.12, 10, false);
  const pos = geo.attributes.position;
  const center = new THREE.Vector3();
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    const ring = Math.floor(i / 11);
    const t = Math.min(1, ring / 32);
    curve.getPointAt(t, center);
    v.fromBufferAttribute(pos, i);
    const rFactor = t < 0.35 ? 0.95 + Math.sin(t * Math.PI * 2.5) * 0.32 : Math.max(0.22, 1.1 - t * 0.95);
    v.sub(center).multiplyScalar(rFactor).add(center);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  const body = new THREE.Mesh(geo, bodyMat);
  body.castShadow = true;
  root.add(body);

  // 細長管狀海馬吻部
  const snout = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.048, 0.28, 8), bodyMat);
  snout.rotation.x = Math.PI * 0.46;
  snout.position.set(0, 0.36, 0.22);
  root.add(snout);

  // 皇冠頭棘
  const crown = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.14, 5), bodyMat);
  crown.position.set(0, 0.52, 0.04);
  crown.rotation.x = -0.35;
  root.add(crown);

  // 雙眼
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x09090b });
  [-1, 1].forEach((side) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), eyeMat);
    eye.position.set(side * 0.085, 0.4, 0.12);
    root.add(eye);
  });

  // 透明小背鰭（快速振動推進）
  const finMat = new THREE.MeshPhysicalMaterial({
    color: 0xfde68a,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
  });
  const fin = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.22), finMat);
  fin.rotation.y = Math.PI / 2;
  fin.position.set(0, 0.04, -0.06);
  root.add(fin);

  root.userData.creatureParts = { kind: "seahorse", fin };
  return root;
}

/**
 * 建立 3D 派大紅海星模型（五芒星立體雕塑＋顆粒點綴）
 */
function createStarfishMesh() {
  const root = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: 0xe11d48,
    roughness: 0.72,
    metalness: 0.05,
  });
  const dotMat = new THREE.MeshStandardMaterial({ color: 0xfda4af, roughness: 0.5 });

  // 中央星盤
  const hub = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), mat);
  hub.scale.set(1.1, 0.55, 1.1);
  hub.position.y = 0.08;
  root.add(hub);

  // 五隻漸細星臂
  for (let i = 0; i < 5; i++) {
    const ang = (i / 5) * Math.PI * 2;
    const armGroup = new THREE.Group();
    armGroup.rotation.y = ang;

    const armGeo = new THREE.ConeGeometry(0.13, 0.52, 8);
    armGeo.rotateX(Math.PI / 2);
    armGeo.scale(1.0, 0.55, 1.0);
    const arm = new THREE.Mesh(armGeo, mat);
    arm.position.set(0, 0.06, 0.28);
    arm.castShadow = true;
    armGroup.add(arm);

    // 星臂背脊顆粒點綴
    [0.18, 0.3, 0.4].forEach((z, idx) => {
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.025 - idx * 0.004, 6, 6), dotMat);
      dot.position.set(0, 0.11 - idx * 0.015, z);
      armGroup.add(dot);
    });

    root.add(armGroup);
  }

  root.userData.creatureParts = { kind: "starfish" };
  return root;
}

/**
 * 建立 3D 藍點魔鬼魚／魟魚模型（雙翼波浪拍動滑翔＋長尾）
 */
function createStingrayMesh() {
  const root = new THREE.Group();

  // 繪製藍點魔鬼魚紋理
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#5c6448";
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = "#38bdf8";
  for (let i = 0; i < 48; i++) {
    ctx.beginPath();
    ctx.arc(24 + Math.random() * 208, 24 + Math.random() * 208, 6 + Math.random() * 7, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;

  const rayMat = new THREE.MeshPhysicalMaterial({
    map: tex,
    roughness: 0.32,
    clearcoat: 0.75,
    side: THREE.DoubleSide,
  });

  // 中央脊身
  const spine = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), rayMat);
  spine.scale.set(0.9, 0.32, 1.9);
  spine.castShadow = true;
  root.add(spine);

  // 左右寬大菱形胸翼（可上下拍動滑翔）
  const wings = [];
  [-1, 1].forEach((side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.18, 0, 0);

    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0.52);
    wingShape.quadraticCurveTo(side * 0.75, 0.16, side * 0.78, -0.06);
    wingShape.quadraticCurveTo(side * 0.55, -0.42, 0, -0.48);
    wingShape.closePath();

    const wingGeo = new THREE.ShapeGeometry(wingShape, 12);
    wingGeo.rotateX(-Math.PI / 2);
    const wingMesh = new THREE.Mesh(wingGeo, rayMat);
    wingMesh.castShadow = true;
    pivot.add(wingMesh);
    root.add(pivot);
    wings.push({ pivot, side });
  });

  // 細長鞭尾
  const tailGeo = new THREE.ConeGeometry(0.055, 1.15, 8);
  tailGeo.rotateX(-Math.PI / 2);
  const tail = new THREE.Mesh(tailGeo, rayMat);
  tail.position.set(0, -0.02, -0.95);
  root.add(tail);

  // 背部突眼
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x09090b });
  [-1, 1].forEach((side) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 8), eyeMat);
    eye.position.set(side * 0.12, 0.11, 0.32);
    root.add(eye);
  });

  root.userData.creatureParts = { kind: "ray", wings, tail };
  return root;
}

/**
 * 建立 3D 迷你可愛章魚模型（圓潤頭部＋八隻律動觸腕）
 */
function createOctopusMesh() {
  const root = new THREE.Group();
  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: 0xf43f5e,
    roughness: 0.28,
    clearcoat: 0.75,
  });

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 14), bodyMat);
  head.scale.set(0.95, 1.15, 0.95);
  head.position.y = 0.28;
  head.castShadow = true;
  root.add(head);

  const eyeWhite = new THREE.MeshStandardMaterial({ color: 0xffffff });
  const eyePupil = new THREE.MeshStandardMaterial({ color: 0x09090b });
  [-1, 1].forEach((side) => {
    const ew = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), eyeWhite);
    ew.position.set(side * 0.18, 0.24, 0.27);
    const ep = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), eyePupil);
    ep.position.set(side * 0.19, 0.24, 0.34);
    root.add(ew, ep);
  });

  const tentacles = [];
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const tGeo = new THREE.ConeGeometry(0.075, 0.65, 8);
    tGeo.translate(0, -0.32, 0);
    const arm = new THREE.Mesh(tGeo, bodyMat);
    arm.position.set(Math.cos(ang) * 0.22, 0.04, Math.sin(ang) * 0.22);
    arm.rotation.z = -Math.cos(ang) * 0.32;
    arm.rotation.x = Math.sin(ang) * 0.32;
    root.add(arm);
    tentacles.push({ mesh: arm, phase: i * 0.75 });
  }

  root.userData.creatureParts = { kind: "jelly", bell: head, tentacles };
  return root;
}

/**
 * 建立 3D 粉紅六角恐龍（墨西哥鈍口螈：粉嫩身軀＋頭側六根羽狀外腮）
 */
function createAxolotlMesh() {
  const root = new THREE.Group();
  const skinMat = new THREE.MeshPhysicalMaterial({
    color: 0xfbcfe8,
    roughness: 0.3,
    clearcoat: 0.7,
  });
  const gillMat = new THREE.MeshStandardMaterial({
    color: 0xf43f5e,
    roughness: 0.5,
  });

  // 圓潤身軀＋尾巴
  const torso = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 12), skinMat);
  torso.scale.set(0.95, 0.72, 2.2);
  torso.castShadow = true;
  root.add(torso);

  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.75, 10), skinMat);
  tail.rotation.x = -Math.PI / 2;
  tail.scale.set(0.45, 1.0, 1.0);
  tail.position.set(0, 0, -0.68);
  root.add(tail);

  // 圓圓大頭
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), skinMat);
  head.scale.set(1.18, 0.82, 1.08);
  head.position.set(0, 0.03, 0.44);
  root.add(head);

  // 頭兩側各三根標誌性羽狀紅外腮
  [-1, 1].forEach((side) => {
    [-0.3, 0.08, 0.46].forEach((pitch, idx) => {
      const gill = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.028, 0.24, 6), gillMat);
      gill.position.set(side * 0.28, 0.05 + (idx - 1) * 0.06, 0.34);
      gill.rotation.z = side * (1.15 - idx * 0.22);
      gill.rotation.y = pitch * side;
      root.add(gill);
    });
  });

  // 呆萌小黑眼
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x09090b });
  [-1, 1].forEach((side) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), eyeMat);
    eye.position.set(side * 0.13, 0.08, 0.62);
    root.add(eye);
  });

  // 四隻小腳
  const flippers = [];
  const legGeo = new THREE.SphereGeometry(0.075, 8, 8);
  legGeo.scale(1.5, 0.55, 0.8);
  [
    { x: 0.2, z: 0.16, side: 1 },
    { x: -0.2, z: 0.16, side: -1 },
    { x: 0.18, z: -0.24, side: 1 },
    { x: -0.18, z: -0.24, side: -1 },
  ].forEach((cfg) => {
    const pivot = new THREE.Group();
    pivot.position.set(cfg.x, -0.1, cfg.z);
    const leg = new THREE.Mesh(legGeo, skinMat);
    leg.position.x = cfg.side * 0.08;
    pivot.add(leg);
    root.add(pivot);
    flippers.push({ pivot, side: cfg.side, isFront: cfg.z > 0 });
  });

  root.userData.creatureParts = { kind: "turtle", flippers };
  return root;
}

/**
 * 建立 3D 快樂美人魚模型（圓潤立體 3D 造型＋淺灰衛衣＋漸層青藍美人魚尾）
 * +Z 朝向前進方向，魚尾在 -Z 方向優雅海豚式擺動
 */
function createMermaidMesh() {
  const root = new THREE.Group();

  // 繪製可愛淡定臉部貼圖
  const faceCanvas = document.createElement("canvas");
  faceCanvas.width = 256;
  faceCanvas.height = 256;
  const fCtx = faceCanvas.getContext("2d");
  fCtx.fillStyle = "#ffe2c6";
  fCtx.fillRect(0, 0, 256, 256);

  fCtx.fillStyle = "rgba(251, 113, 133, 0.25)";
  fCtx.beginPath();
  fCtx.ellipse(86, 146, 16, 10, 0, 0, Math.PI * 2);
  fCtx.ellipse(170, 146, 16, 10, 0, 0, Math.PI * 2);
  fCtx.fill();

  fCtx.strokeStyle = "#1c1917";
  fCtx.lineWidth = 6;
  fCtx.lineCap = "round";
  fCtx.beginPath();
  fCtx.moveTo(86, 102);
  fCtx.quadraticCurveTo(100, 96, 114, 102);
  fCtx.moveTo(142, 102);
  fCtx.quadraticCurveTo(156, 96, 170, 102);
  fCtx.stroke();

  fCtx.fillStyle = "#18181b";
  fCtx.beginPath();
  fCtx.ellipse(100, 124, 9, 10, 0, 0, Math.PI * 2);
  fCtx.ellipse(156, 124, 9, 10, 0, 0, Math.PI * 2);
  fCtx.fill();
  fCtx.fillStyle = "#ffffff";
  fCtx.beginPath();
  fCtx.arc(103, 120, 3, 0, Math.PI * 2);
  fCtx.arc(159, 120, 3, 0, Math.PI * 2);
  fCtx.fill();

  fCtx.strokeStyle = "#292524";
  fCtx.lineWidth = 5;
  fCtx.beginPath();
  fCtx.moveTo(114, 158);
  fCtx.quadraticCurveTo(130, 168, 148, 155);
  fCtx.stroke();

  const faceTex = new THREE.CanvasTexture(faceCanvas);
  faceTex.colorSpace = THREE.SRGBColorSpace;

  // 繪製美人魚夢幻青藍魚鱗貼圖
  const scaleCanvas = document.createElement("canvas");
  scaleCanvas.width = 256;
  scaleCanvas.height = 256;
  const sCtx = scaleCanvas.getContext("2d");
  const sGrad = sCtx.createLinearGradient(0, 0, 0, 256);
  sGrad.addColorStop(0, "#22d3ee");
  sGrad.addColorStop(0.5, "#0284c7");
  sGrad.addColorStop(1, "#7c3aed");
  sCtx.fillStyle = sGrad;
  sCtx.fillRect(0, 0, 256, 256);
  sCtx.strokeStyle = "rgba(224, 249, 255, 0.45)";
  sCtx.lineWidth = 2;
  for (let y = 12; y < 256; y += 18) {
    for (let x = 10; x < 256; x += 20) {
      const off = (y / 18) % 2 === 0 ? 0 : 10;
      sCtx.beginPath();
      sCtx.arc(x + off, y, 9, 0, Math.PI);
      sCtx.stroke();
    }
  }
  const scaleTex = new THREE.CanvasTexture(scaleCanvas);
  scaleTex.colorSpace = THREE.SRGBColorSpace;

  const bodyRoot = new THREE.Group();
  root.add(bodyRoot);

  // 1. 原本的圓潤立體頭部＋深色短髮罩與兩側瀏海
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.16, 0.56);

  const headMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.27, 22, 18),
    new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.48 })
  );
  headMesh.rotation.y = -Math.PI / 2;
  headMesh.castShadow = true;
  headGroup.add(headMesh);

  const hairMat = new THREE.MeshStandardMaterial({ color: 0x1e1815, roughness: 0.72 });
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.288, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.58),
    hairMat
  );
  hairCap.rotation.x = -0.32;
  hairCap.position.set(0, 0.03, -0.02);
  headGroup.add(hairCap);

  [-1, 1].forEach((side) => {
    const bang = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.18, 6, 8), hairMat);
    bang.position.set(side * 0.21, 0.02, 0.11);
    bang.rotation.z = side * -0.22;
    bang.rotation.x = 0.25;
    headGroup.add(bang);
  });
  bodyRoot.add(headGroup);

  // 2. 淺灰休閒衛衣上身與雙手
  const hoodieMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.75 });
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.34, 8, 14), hoodieMat);
  torso.rotation.x = Math.PI * 0.46;
  torso.position.set(0, 0.04, 0.12);
  torso.castShadow = true;
  bodyRoot.add(torso);

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xffe2c6, roughness: 0.5 });
  const arms = [];
  [-1, 1].forEach((side) => {
    const armPivot = new THREE.Group();
    armPivot.position.set(side * 0.2, 0.06, 0.24);
    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.24, 6, 8), hoodieMat);
    sleeve.rotation.z = side * 0.85;
    sleeve.rotation.x = -0.35;
    sleeve.position.set(side * 0.12, -0.05, -0.06);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 8), skinMat);
    hand.position.set(side * 0.24, -0.11, -0.14);
    armPivot.add(sleeve, hand);
    bodyRoot.add(armPivot);
    arms.push({ pivot: armPivot, side });
  });

  const belt = new THREE.Mesh(
    new THREE.TorusGeometry(0.175, 0.032, 8, 18),
    new THREE.MeshPhysicalMaterial({ color: 0x67e8f9, emissive: 0x0891b2, emissiveIntensity: 0.4, roughness: 0.2 })
  );
  belt.position.set(0, 0.01, -0.12);
  bodyRoot.add(belt);

  // 3. 漸層美人魚尾＋雙瓣半透明大尾鰭
  const tailMat = new THREE.MeshPhysicalMaterial({
    map: scaleTex,
    roughness: 0.22,
    metalness: 0.18,
    clearcoat: 0.92,
    clearcoatRoughness: 0.12,
  });

  const upperTailPivot = new THREE.Group();
  upperTailPivot.position.set(0, 0.0, -0.14);
  const upperTailGeo = new THREE.CylinderGeometry(0.11, 0.18, 0.48, 14);
  upperTailGeo.rotateX(Math.PI / 2);
  upperTailGeo.translate(0, 0, -0.24);
  const upperTail = new THREE.Mesh(upperTailGeo, tailMat);
  upperTail.castShadow = true;
  upperTailPivot.add(upperTail);
  bodyRoot.add(upperTailPivot);

  const lowerTailPivot = new THREE.Group();
  lowerTailPivot.position.set(0, 0, -0.46);
  const lowerTailGeo = new THREE.CylinderGeometry(0.055, 0.11, 0.42, 12);
  lowerTailGeo.rotateX(Math.PI / 2);
  lowerTailGeo.translate(0, 0, -0.21);
  const lowerTail = new THREE.Mesh(lowerTailGeo, tailMat);
  lowerTail.castShadow = true;
  lowerTailPivot.add(lowerTail);

  const flukeMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    emissive: 0x6366f1,
    emissiveIntensity: 0.32,
    alphaMap: getFinTexture(),
    transparent: true,
    opacity: 0.86,
    roughness: 0.18,
    side: THREE.DoubleSide,
  });

  const flukeShape = new THREE.Shape();
  flukeShape.moveTo(0, 0);
  flukeShape.quadraticCurveTo(0.28, 0.16, 0.46, 0.36);
  flukeShape.quadraticCurveTo(0.22, 0.48, 0, 0.22);
  flukeShape.quadraticCurveTo(-0.22, 0.48, -0.46, 0.36);
  flukeShape.quadraticCurveTo(-0.28, 0.16, 0, 0);
  const flukeGeo = new THREE.ShapeGeometry(flukeShape, 14);
  flukeGeo.rotateX(-Math.PI / 2);
  const fluke = new THREE.Mesh(flukeGeo, flukeMat);
  fluke.position.set(0, 0, -0.4);
  lowerTailPivot.add(fluke);

  upperTailPivot.add(lowerTailPivot);

  root.userData.creatureParts = {
    kind: "mermaid",
    upperTailPivot,
    lowerTailPivot,
    arms,
  };
  return root;
}

/**
 * 建立 3D 幸福老虎魚模型（真正的立體可愛小老虎＋流線魚尾巴，全 3D 動物雕塑）
 */
function createTigerfishMesh() {
  const root = new THREE.Group();

  // 繪製橘底黑虎斑貼圖（包覆在立體虎頭與虎身上）
  const furCanvas = document.createElement("canvas");
  furCanvas.width = 256;
  furCanvas.height = 256;
  const bCtx = furCanvas.getContext("2d");
  const bGrad = bCtx.createLinearGradient(0, 0, 0, 256);
  bGrad.addColorStop(0, "#ea580c");
  bGrad.addColorStop(0.55, "#fb923c");
  bGrad.addColorStop(1, "#fdba74");
  bCtx.fillStyle = bGrad;
  bCtx.fillRect(0, 0, 256, 256);

  // 自然黑色虎斑條紋
  bCtx.fillStyle = "#1c1917";
  for (let x = 22; x < 245; x += 42) {
    bCtx.beginPath();
    bCtx.moveTo(x, 0);
    bCtx.lineTo(x + 18, 0);
    bCtx.lineTo(x + 9, 138);
    bCtx.closePath();
    bCtx.fill();
  }
  const furTex = new THREE.CanvasTexture(furCanvas);
  furTex.colorSpace = THREE.SRGBColorSpace;

  const tigerMat = new THREE.MeshPhysicalMaterial({
    map: furTex,
    roughness: 0.38,
    clearcoat: 0.45,
  });
  const orangeMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.5 });
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.65 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xfff7ed, roughness: 0.6 });
  const pinkMat = new THREE.MeshStandardMaterial({ color: 0xfb7185, roughness: 0.4 });

  // 1. 立體 3D 可愛小老虎頭（貓科圓臉＋立體突出白吻部＋小虎鬚＋圓耳）
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.08, 0.56);

  // 虎頭主體
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.27, 22, 18), tigerMat);
  skull.scale.set(1.12, 0.96, 1.05);
  skull.castShadow = true;
  headGroup.add(skull);

  // 額頭立體黑色「王」字條紋
  const markGeoH = new THREE.BoxGeometry(0.11, 0.022, 0.022);
  const markGeoV = new THREE.BoxGeometry(0.024, 0.11, 0.022);
  [0.18, 0.145, 0.11].forEach((yPos, idx) => {
    const bar = new THREE.Mesh(markGeoH, stripeMat);
    bar.scale.x = idx === 1 ? 0.78 : 1.0;
    bar.position.set(0, yPos, 0.245 - idx * 0.005);
    headGroup.add(bar);
  });
  const vBar = new THREE.Mesh(markGeoV, stripeMat);
  vBar.position.set(0, 0.145, 0.245);
  headGroup.add(vBar);

  // 貓科立體雪白肉嘟嘟口鼻吻部（左右兩顆鼓鼓臉頰球＋下巴）
  [-1, 1].forEach((side) => {
    const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.105, 14, 12), whiteMat);
    muzzle.scale.set(1.05, 0.9, 1.15);
    muzzle.position.set(side * 0.082, -0.055, 0.235);
    headGroup.add(muzzle);

    // 立體虎鬚（每側 3 根黑色細鬚）
    [-0.14, 0, 0.14].forEach((pitch) => {
      const whisker = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.004, 0.22, 5), stripeMat);
      whisker.rotation.z = Math.PI / 2 + side * pitch;
      whisker.rotation.y = side * -0.22;
      whisker.position.set(side * 0.2, -0.05 + pitch * 0.18, 0.24);
      headGroup.add(whisker);
    });
  });

  const chin = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), whiteMat);
  chin.scale.set(1.1, 0.7, 0.95);
  chin.position.set(0, -0.125, 0.225);
  headGroup.add(chin);

  // 立體粉紅小虎鼻
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.048, 12, 10), pinkMat);
  nose.scale.set(1.25, 0.85, 0.9);
  nose.position.set(0, -0.015, 0.33);
  headGroup.add(nose);

  // 立體水汪汪大眼珠（黑瞳＋亮白反光高光點）
  const pupilMat = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.08, metalness: 0.2 });
  const glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  [-1, 1].forEach((side) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.056, 14, 12), pupilMat);
    eye.position.set(side * 0.13, 0.048, 0.238);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 8), glintMat);
    glint.position.set(side * 0.13 - 0.014, 0.064, 0.285);
    headGroup.add(eye, glint);
  });

  // 立體圓圓小虎耳（橘外耳＋粉紅內耳）
  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.105, 12, 10), orangeMat);
    ear.scale.set(1.0, 1.0, 0.55);
    ear.position.set(side * 0.21, 0.21, 0.02);
    const inner = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), pinkMat);
    inner.scale.set(1.0, 1.0, 0.42);
    inner.position.set(side * 0.21, 0.21, 0.06);
    headGroup.add(ear, inner);
  });

  root.add(headGroup);

  // 2. 俯臥流線型虎斑身軀＋雪白小肚皮（真老虎游泳姿態）
  const bodyGeo = new THREE.SphereGeometry(0.32, 24, 18);
  bodyGeo.scale(0.84, 0.78, 1.55);
  const body = new THREE.Mesh(bodyGeo, tigerMat);
  body.position.set(0, 0.02, 0.08);
  body.castShadow = true;
  root.add(body);

  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 12), whiteMat);
  belly.scale.set(0.78, 0.52, 1.6);
  belly.position.set(0, -0.14, 0.12);
  root.add(belly);

  // 一對短胖貼身小虎前爪（收在胸下優雅划水，不是人形張開手臂）
  const arms = [];
  [-1, 1].forEach((side) => {
    const pawPivot = new THREE.Group();
    pawPivot.position.set(side * 0.17, -0.16, 0.26);
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.14, 6, 8), orangeMat);
    leg.rotation.x = 0.55;
    leg.position.set(0, -0.05, 0.04);
    const paw = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), whiteMat);
    paw.scale.set(1.0, 0.72, 1.25);
    paw.position.set(0, -0.12, 0.11);
    pawPivot.add(leg, paw);
    root.add(pawPivot);
    arms.push({ pivot: pawPivot, side });
  });

  // 3. 順暢銜接虎身的金橘魚尾（上尾段＋下尾樞軸＋飄逸雙瓣大魚尾鰭）
  const upperTailPivot = new THREE.Group();
  upperTailPivot.position.set(0, 0.01, -0.32);
  const upperTailGeo = new THREE.CylinderGeometry(0.11, 0.22, 0.46, 14);
  upperTailGeo.rotateX(Math.PI / 2);
  upperTailGeo.translate(0, 0, -0.23);
  const upperTail = new THREE.Mesh(upperTailGeo, tigerMat);
  upperTail.castShadow = true;
  upperTailPivot.add(upperTail);
  root.add(upperTailPivot);

  const lowerTailPivot = new THREE.Group();
  lowerTailPivot.position.set(0, 0, -0.44);
  const lowerTailGeo = new THREE.CylinderGeometry(0.052, 0.11, 0.34, 12);
  lowerTailGeo.rotateX(Math.PI / 2);
  lowerTailGeo.translate(0, 0, -0.17);
  const lowerTail = new THREE.Mesh(lowerTailGeo, tigerMat);
  lowerTail.castShadow = true;
  lowerTailPivot.add(lowerTail);

  const flukeMat = new THREE.MeshPhysicalMaterial({
    color: 0xfbbf24,
    emissive: 0xd97706,
    emissiveIntensity: 0.22,
    alphaMap: getFinTexture(),
    transparent: true,
    opacity: 0.88,
    roughness: 0.2,
    side: THREE.DoubleSide,
  });

  const flukeShape = new THREE.Shape();
  flukeShape.moveTo(0, 0);
  flukeShape.quadraticCurveTo(0.3, 0.2, 0.52, 0.38);
  flukeShape.quadraticCurveTo(0.22, 0.5, 0, 0.22);
  flukeShape.quadraticCurveTo(-0.22, 0.5, -0.52, 0.38);
  flukeShape.quadraticCurveTo(-0.3, 0.2, 0, 0);
  const flukeGeo = new THREE.ShapeGeometry(flukeShape, 14);
  flukeGeo.rotateX(-Math.PI / 2);
  const fluke = new THREE.Mesh(flukeGeo, flukeMat);
  fluke.position.set(0, 0, -0.33);
  lowerTailPivot.add(fluke);

  upperTailPivot.add(lowerTailPivot);

  root.userData.creatureParts = {
    kind: "mermaid",
    upperTailPivot,
    lowerTailPivot,
    arms,
  };
  return root;
}

/**
 * 建立高擬真流線型 3D 水生生物模型（含 10 種魚與 12 種特色生物 = 22 種）
 */
export function createFishMesh(speciesKey = "cichlidBlue") {
  if (speciesKey === "turtle") return createTurtleMesh();
  if (speciesKey === "jellyfish") return createJellyfishMesh();
  if (speciesKey === "shrimp") return createShrimpMesh();
  if (speciesKey === "crab") return createCrabMesh();
  if (speciesKey === "seahorse") return createSeahorseMesh();
  if (speciesKey === "starfish") return createStarfishMesh();
  if (speciesKey === "stingray") return createStingrayMesh();
  if (speciesKey === "octopus") return createOctopusMesh();
  if (speciesKey === "axolotl") return createAxolotlMesh();
  if (speciesKey === "mermaid") return createMermaidMesh();
  if (speciesKey === "tigerfish") return createTigerfishMesh();

  const spec = FISH_SPECIES[speciesKey] || FISH_SPECIES.cichlidBlue;
  const root = new THREE.Group();

  // 1. 流線型雕塑魚體
  const bodyGeo = new THREE.SphereGeometry(0.5, 32, 24);
  const pos = bodyGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);

    const t = z + 0.5; // 0 (尾) ~ 1 (頭)
    const taperTail = t < 0.46 ? 0.28 + (t / 0.46) * 0.72 : 1.0;
    const taperHead = t > 0.7 ? 1.0 - ((t - 0.7) / 0.3) * 0.5 : 1.0;
    const widthFactor = taperTail * taperHead;

    x *= spec.width * widthFactor;
    y *= spec.height * (0.42 + 0.58 * taperTail) * (t > 0.78 ? 0.8 : 1.0);
    z *= spec.length;
    pos.setXYZ(i, x, y, z);
  }
  bodyGeo.computeVertexNormals();

  const uv = bodyGeo.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    const zVal = pos.getZ(i);
    const yVal = pos.getY(i);
    const u = 1 - (zVal / spec.length + 0.5);
    const v = yVal / spec.height + 0.5;
    uv.setXY(i, THREE.MathUtils.clamp(u, 0, 1), THREE.MathUtils.clamp(v, 0, 1));
  }

  const bodyMat = new THREE.MeshPhysicalMaterial({
    map: getFishTexture(speciesKey),
    roughness: 0.2,
    metalness: 0.14,
    clearcoat: 0.9,
    clearcoatRoughness: 0.14,
    emissive: speciesKey === "neon" ? new THREE.Color(0x0066aa) : new THREE.Color(0x000000),
    emissiveIntensity: speciesKey === "neon" ? 0.32 : 0,
  });

  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  root.add(bodyMesh);

  // 2. 具鰭條紋理的半透明魚鰭材質
  const finMat = new THREE.MeshPhysicalMaterial({
    color: spec.finColor,
    alphaMap: getFinTexture(),
    transparent: true,
    opacity: 0.82,
    roughness: 0.28,
    side: THREE.DoubleSide,
  });

  // 3. 尾鰭
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0, -spec.length * 0.45);

  const tailShape = new THREE.Shape();
  tailShape.moveTo(0, 0);
  tailShape.quadraticCurveTo(-spec.tailSize * 0.42, spec.tailSize * 0.72, -spec.tailSize, spec.tailSize * 0.64);
  tailShape.quadraticCurveTo(-spec.tailSize * 0.7, 0, -spec.tailSize, -spec.tailSize * 0.64);
  tailShape.quadraticCurveTo(-spec.tailSize * 0.42, -spec.tailSize * 0.72, 0, 0);

  const tailGeo = new THREE.ShapeGeometry(tailShape, 14);
  tailGeo.rotateY(-Math.PI / 2);
  const tailMesh = new THREE.Mesh(tailGeo, finMat);
  tailPivot.add(tailMesh);
  root.add(tailPivot);

  // 4. 優雅長背鰭
  const dorsalShape = new THREE.Shape();
  dorsalShape.moveTo(spec.length * 0.22, 0);
  dorsalShape.quadraticCurveTo(-spec.length * 0.04, spec.dorsalHeight * 1.25, -spec.length * 0.4, spec.dorsalHeight * 0.45);
  dorsalShape.lineTo(-spec.length * 0.35, 0);
  dorsalShape.closePath();

  const dorsalGeo = new THREE.ShapeGeometry(dorsalShape, 12);
  dorsalGeo.rotateY(-Math.PI / 2);
  const dorsalMesh = new THREE.Mesh(dorsalGeo, finMat);
  dorsalMesh.position.set(0, spec.height * 0.39, 0);
  root.add(dorsalMesh);

  // 5. 臀鰭／腹鰭
  const ventralShape = new THREE.Shape();
  ventralShape.moveTo(spec.length * 0.06, 0);
  ventralShape.quadraticCurveTo(-spec.length * 0.14, -spec.dorsalHeight * 0.9, -spec.length * 0.36, -spec.dorsalHeight * 0.38);
  ventralShape.lineTo(-spec.length * 0.26, 0);
  ventralShape.closePath();
  const ventralGeo = new THREE.ShapeGeometry(ventralShape, 10);
  ventralGeo.rotateY(-Math.PI / 2);
  const ventralMesh = new THREE.Mesh(ventralGeo, finMat);
  ventralMesh.position.set(0, -spec.height * 0.37, 0);
  root.add(ventralMesh);

  // 6. 左右胸鰭
  const pecShape = new THREE.Shape();
  pecShape.moveTo(0, 0);
  pecShape.quadraticCurveTo(-spec.length * 0.16, spec.height * 0.2, -spec.length * 0.25, 0);
  pecShape.quadraticCurveTo(-spec.length * 0.16, -spec.height * 0.18, 0, 0);
  const pecGeo = new THREE.ShapeGeometry(pecShape, 8);
  pecGeo.rotateY(-Math.PI / 2);

  const leftPec = new THREE.Mesh(pecGeo, finMat);
  leftPec.position.set(spec.width * 0.42, -spec.height * 0.08, spec.length * 0.12);
  leftPec.rotation.y = 0.48;
  root.add(leftPec);

  const rightPec = new THREE.Mesh(pecGeo, finMat);
  rightPec.position.set(-spec.width * 0.42, -spec.height * 0.08, spec.length * 0.12);
  rightPec.rotation.y = -0.48;
  root.add(rightPec);

  // 7. 立體雙眼（帶金色虹膜環與深黑瞳孔）
  const eyeRadius = Math.max(0.036, spec.height * 0.105);
  const irisGeo = new THREE.SphereGeometry(eyeRadius, 12, 12);
  const irisMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.15, metalness: 0.2 });
  const pupilGeo = new THREE.SphereGeometry(eyeRadius * 0.65, 10, 10);
  const pupilMat = new THREE.MeshStandardMaterial({ color: 0x050505, roughness: 0.05 });

  [-1, 1].forEach((side) => {
    const eyeGroup = new THREE.Group();
    const iris = new THREE.Mesh(irisGeo, irisMat);
    const pupil = new THREE.Mesh(pupilGeo, pupilMat);
    pupil.position.set(side * eyeRadius * 0.4, 0, eyeRadius * 0.36);
    eyeGroup.add(iris, pupil);
    eyeGroup.position.set(
      side * spec.width * 0.31,
      spec.height * 0.1,
      spec.length * 0.31
    );
    root.add(eyeGroup);
  });

  root.userData.fishParts = {
    bodyMesh,
    tailPivot,
    leftPec,
    rightPec,
    dorsalMesh,
  };

  return root;
}

/**
 * 內部輔助：建立一小簇附生在沉木或石縫上的細葉水草／莫絲
 */
function createMossTuft(scale = 1.0) {
  const tuft = new THREE.Group();
  const greens = [0x4d7c0f, 0x65a30d, 0x3f6212, 0x84cc16];
  const leafCount = 12;

  for (let i = 0; i < leafCount; i++) {
    const mat = new THREE.MeshStandardMaterial({
      color: greens[i % greens.length],
      roughness: 0.65,
      side: THREE.DoubleSide,
    });
    const h = (0.35 + Math.random() * 0.42) * scale;
    const w = (0.09 + Math.random() * 0.07) * scale;
    const geo = new THREE.PlaneGeometry(w, h, 1, 3);
    geo.translate(0, h / 2, 0);
    const p = geo.attributes.position;
    for (let j = 0; j < p.count; j++) {
      const y = p.getY(j);
      const ratio = y / h;
      p.setX(j, p.getX(j) * Math.sin(ratio * Math.PI * 0.85 + 0.15));
      p.setZ(j, Math.pow(ratio, 2) * 0.12 * scale);
    }
    geo.computeVertexNormals();

    const leaf = new THREE.Mesh(geo, mat);
    leaf.rotation.y = (i / leafCount) * Math.PI * 2 + Math.random() * 0.4;
    leaf.rotation.x = 0.25 + Math.random() * 0.55;
    tuft.add(leaf);
  }
  return tuft;
}

/**
 * 內部輔助：雕塑高細分自然岩石（平滑著色＋噪點凹凸）
 */
function createOrganicRockMesh(radius, sx, sy, sz, mat, seed = 1) {
  const geo = new THREE.IcosahedronGeometry(radius, 3);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const vx = p.getX(i);
    const vy = p.getY(i);
    const vz = p.getZ(i);
    const n1 = Math.sin(vx * 2.4 + seed) * Math.cos(vy * 2.8 - seed) * Math.sin(vz * 2.1 + seed);
    const n2 = Math.sin(vx * 5.6 - vz * 4.9 + seed * 2) * 0.07;
    const disp = 0.86 + n1 * 0.18 + n2;
    // 底部略微壓平，讓巨石穩穩坐落沙床
    const flatBottom = vy < -radius * 0.35 ? 0.65 : 1.0;
    p.setXYZ(i, vx * disp * sx, vy * disp * sy * flatBottom, vz * disp * sz);
  }
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * 建立高擬真 3D 水族造景物件（自然沉木、青苔巨石、莫絲水草叢、搖曳水草、石穴拱門、河床碎石等）
 */
export function createDecorMesh(type, scale = 1.0) {
  const group = new THREE.Group();
  const animatedParts = [];
  const bubbleOrigins = [];

  if (type === "driftwood") {
    // 天然蜿蜒沉木枝幹＋附生翠綠莫絲（Behind Glass 靈魂造景）
    const woodTex = getDriftwoodTextures();
    const woodMat = new THREE.MeshStandardMaterial({
      map: woodTex.map,
      bumpMap: woodTex.bumpMap,
      bumpScale: 0.08,
      roughness: 0.86,
      metalness: 0.04,
    });

    const createTaperedBranch = (points, startRadius, endRadius) => {
      const curve = new THREE.CatmullRomCurve3(points);
      const geo = new THREE.TubeGeometry(curve, 26, startRadius, 10, false);
      const pos = geo.attributes.position;
      const center = new THREE.Vector3();
      const vertex = new THREE.Vector3();

      for (let i = 0; i < pos.count; i++) {
        const ringIdx = Math.floor(i / 11);
        const t = Math.min(1, ringIdx / 26);
        curve.getPointAt(t, center);
        vertex.fromBufferAttribute(pos, i);
        const targetFactor = THREE.MathUtils.lerp(1.0, endRadius / startRadius, t);
        vertex.sub(center).multiplyScalar(targetFactor).add(center);
        pos.setXYZ(i, vertex.x, vertex.y, vertex.z);
      }
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, woodMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      return { mesh, curve };
    };

    // 主幹向斜上方自然伸展
    const main = createTaperedBranch(
      [
        new THREE.Vector3(-1.8, 0.1, 0.2),
        new THREE.Vector3(-0.6, 0.95, 0.05),
        new THREE.Vector3(0.75, 1.85, -0.25),
        new THREE.Vector3(1.95, 3.05, -0.4),
        new THREE.Vector3(2.45, 4.15, -0.15),
      ],
      0.34,
      0.07
    );
    group.add(main.mesh);

    // 側枝 1（向左上方優雅分岔）
    const branch1 = createTaperedBranch(
      [
        new THREE.Vector3(-0.3, 1.1, 0.0),
        new THREE.Vector3(-1.1, 2.0, -0.3),
        new THREE.Vector3(-1.75, 3.15, -0.55),
      ],
      0.18,
      0.045
    );
    group.add(branch1.mesh);

    // 側枝 2（向前右側延伸）
    const branch2 = createTaperedBranch(
      [
        new THREE.Vector3(0.55, 1.65, -0.18),
        new THREE.Vector3(1.45, 2.05, 0.55),
        new THREE.Vector3(2.3, 2.5, 0.95),
      ],
      0.16,
      0.04
    );
    group.add(branch2.mesh);

    // 在沉木枝幹上附生多叢翠綠水草莫絲
    [0.25, 0.48, 0.72].forEach((t) => {
      const pt = main.curve.getPointAt(t);
      const tuft = createMossTuft(1.15);
      tuft.position.copy(pt).add(new THREE.Vector3(0, 0.14, 0));
      group.add(tuft);
      animatedParts.push({ mesh: tuft, kind: "sway", phase: Math.random() * 6, amp: 0.05 });
    });
  } else if (type === "rock") {
    // 高擬真青苔自然巨石群
    const rockTex = getMossRockTextures();
    const rockMat = new THREE.MeshStandardMaterial({
      map: rockTex.map,
      bumpMap: rockTex.bumpMap,
      bumpScale: 0.12,
      roughness: 0.88,
      metalness: 0.04,
    });

    const mainRock = createOrganicRockMesh(1.35, 1.28, 0.92, 1.05, rockMat, Math.random() * 10);
    mainRock.position.set(0, 0.72, 0);
    group.add(mainRock);

    const sideRock = createOrganicRockMesh(0.85, 1.15, 0.76, 0.95, rockMat, Math.random() * 10 + 3);
    sideRock.position.set(1.15, 0.42, 0.45);
    sideRock.rotation.y = 1.2;
    group.add(sideRock);

    // 石縫附生青翠水草
    const tuft1 = createMossTuft(1.0);
    tuft1.position.set(0.62, 0.45, 0.65);
    group.add(tuft1);
    animatedParts.push({ mesh: tuft1, kind: "sway", phase: Math.random() * 6, amp: 0.05 });
  } else if (type === "bush") {
    // 茂密自然莫絲水草叢（多簇高低錯落）
    for (let i = 0; i < 4; i++) {
      const tuft = createMossTuft(1.2 + Math.random() * 0.55);
      const ang = (i / 4) * Math.PI * 2;
      const dist = i === 0 ? 0 : 0.42 + Math.random() * 0.25;
      tuft.position.set(Math.cos(ang) * dist, 0, Math.sin(ang) * dist);
      group.add(tuft);
      animatedParts.push({ mesh: tuft, kind: "sway", phase: Math.random() * 6, amp: 0.07 });
    }
  } else if (type === "kelp") {
    // 高挺搖曳水草叢
    const leafMat1 = new THREE.MeshStandardMaterial({ color: 0x3f7d20, roughness: 0.58, side: THREE.DoubleSide });
    const leafMat2 = new THREE.MeshStandardMaterial({ color: 0x65a30d, roughness: 0.52, side: THREE.DoubleSide });

    const bladeCount = 9;
    for (let i = 0; i < bladeCount; i++) {
      const h = 2.0 + Math.random() * 2.2;
      const w = 0.14 + Math.random() * 0.08;
      const bladeGeo = new THREE.PlaneGeometry(w, h, 2, 10);
      bladeGeo.translate(0, h / 2, 0);

      const p = bladeGeo.attributes.position;
      for (let j = 0; j < p.count; j++) {
        const y = p.getY(j);
        const ratio = THREE.MathUtils.clamp(y / h, 0, 1);
        const curve = Math.sin(ratio * Math.PI * 1.4) * 0.14;
        const taper = 1 - Math.pow(ratio, 1.8) * 0.88;
        p.setX(j, p.getX(j) * taper);
        p.setZ(j, p.getZ(j) + curve);
      }
      bladeGeo.computeVertexNormals();

      const blade = new THREE.Mesh(bladeGeo, i % 2 === 0 ? leafMat1 : leafMat2);
      const angle = (i / bladeCount) * Math.PI * 2 + Math.random() * 0.35;
      const dist = 0.08 + Math.random() * 0.38;
      blade.position.set(Math.cos(angle) * dist, 0, Math.sin(angle) * dist);
      blade.rotation.y = angle;
      blade.castShadow = true;
      group.add(blade);
      animatedParts.push({
        mesh: blade,
        kind: "sway",
        phase: Math.random() * Math.PI * 2,
        amp: 0.08 + Math.random() * 0.06,
      });
    }
  } else if (type === "arch") {
    // 自然青苔石穴拱門
    const rockTex = getMossRockTextures();
    const archMat = new THREE.MeshStandardMaterial({
      map: rockTex.map,
      bumpMap: rockTex.bumpMap,
      bumpScale: 0.1,
      roughness: 0.88,
    });
    const archGeo = new THREE.TorusGeometry(1.55, 0.42, 16, 28, Math.PI);
    const p = archGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const jitter = 0.88 + Math.sin(p.getX(i) * 3.8 + p.getZ(i) * 4.2) * 0.15;
      p.setXYZ(i, p.getX(i) * jitter, p.getY(i) * jitter, p.getZ(i) * jitter);
    }
    archGeo.computeVertexNormals();
    const archMesh = new THREE.Mesh(archGeo, archMat);
    archMesh.position.y = 0.06;
    archMesh.castShadow = true;
    archMesh.receiveShadow = true;
    group.add(archMesh);

    const tuft = createMossTuft(0.95);
    tuft.position.set(0.15, 1.82, 0.1);
    group.add(tuft);
  } else if (type === "coral") {
    // 彩色鹿角珊瑚分支
    const palette = [0xfb7185, 0xf97316, 0xe879f9, 0xf43f5e];
    const baseColor = palette[Math.floor(Math.random() * palette.length)];
    const mat = new THREE.MeshStandardMaterial({ color: baseColor, roughness: 0.72 });

    const addBranch = (parent, radius, height, depth) => {
      const geo = new THREE.CylinderGeometry(radius * 0.65, radius, height, 10);
      geo.translate(0, height / 2, 0);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);

      if (depth <= 0) {
        const tip = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.72, 8, 8), mat);
        tip.position.y = height;
        mesh.add(tip);
        return;
      }

      const subCount = 2 + (depth === 2 ? 1 : 0);
      for (let i = 0; i < subCount; i++) {
        const holder = new THREE.Group();
        holder.position.y = height * (0.62 + Math.random() * 0.35);
        holder.rotation.z = (Math.random() - 0.5) * 1.1;
        holder.rotation.x = (Math.random() - 0.5) * 1.1;
        holder.rotation.y = (i / subCount) * Math.PI * 2;
        mesh.add(holder);
        addBranch(holder, radius * 0.68, height * 0.72, depth - 1);
      }
    };

    for (let k = 0; k < 3; k++) {
      const rootBranch = new THREE.Group();
      rootBranch.position.set((Math.random() - 0.5) * 0.4, 0, (Math.random() - 0.5) * 0.4);
      rootBranch.rotation.z = (Math.random() - 0.5) * 0.35;
      group.add(rootBranch);
      addBranch(rootBranch, 0.15, 0.75 + Math.random() * 0.25, 2);
    }
  } else if (type === "pebbles") {
    // 河床天然碎石／卵石堆
    const colors = [0x94a3b8, 0x78716c, 0xa8a29e, 0x64748b, 0x57534e];
    for (let i = 0; i < 14; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: colors[i % colors.length],
        roughness: 0.78,
      });
      const r = 0.12 + Math.random() * 0.22;
      const geo = new THREE.DodecahedronGeometry(r, 2);
      const stone = new THREE.Mesh(geo, mat);
      stone.scale.set(1.2, 0.55 + Math.random() * 0.25, 1.0);
      const ang = Math.random() * Math.PI * 2;
      const dist = Math.random() * 0.95;
      stone.position.set(Math.cos(ang) * dist, r * 0.35, Math.sin(ang) * dist);
      stone.rotation.y = Math.random() * Math.PI;
      stone.receiveShadow = true;
      stone.castShadow = true;
      group.add(stone);
    }
  } else if (type === "bubbler") {
    // 打氣氣泡石
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.9 });
    const ringMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 });

    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.46, 0.16, 18), ringMat);
    base.position.y = 0.08;
    const disk = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.12, 18), stoneMat);
    disk.position.y = 0.18;
    group.add(base, disk);

    bubbleOrigins.push(
      new THREE.Vector3(0, 0.28, 0),
      new THREE.Vector3(0.14, 0.28, 0.08),
      new THREE.Vector3(-0.14, 0.28, -0.08)
    );
  } else if (type === "chest") {
    // 氣泡沉船寶箱
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x7c4a21, roughness: 0.8 });
    const metalMat = new THREE.MeshStandardMaterial({ color: 0xd4a348, roughness: 0.35, metalness: 0.78 });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xb45309,
      emissiveIntensity: 0.3,
      roughness: 0.25,
      metalness: 0.85,
    });

    const boxBase = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.62, 0.72), woodMat);
    boxBase.position.y = 0.31;
    boxBase.castShadow = true;
    boxBase.receiveShadow = true;
    group.add(boxBase);

    const band = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.1, 0.76), metalMat);
    band.position.y = 0.52;
    group.add(band);

    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 0.62, -0.36);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.26, 0.72), woodMat);
    lid.position.set(0, 0.13, 0.36);
    lidPivot.add(lid);
    lidPivot.rotation.x = -0.58;
    group.add(lidPivot);

    animatedParts.push({ mesh: lidPivot, kind: "chestLid", phase: Math.random() * 6 });

    for (let i = 0; i < 8; i++) {
      const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.04, 10), goldMat);
      coin.position.set((Math.random() - 0.5) * 0.75, 0.62 + Math.random() * 0.08, (Math.random() - 0.5) * 0.35);
      coin.rotation.set(Math.random() * 0.5, 0, Math.random() * 0.5);
      group.add(coin);
    }
    bubbleOrigins.push(new THREE.Vector3(0, 0.7, 0));
  } else if (type === "anemone") {
    // 螢光律動海葵
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x7e22ce, roughness: 0.65 });
    const baseGeo = new THREE.CylinderGeometry(0.45, 0.58, 0.36, 14);
    baseGeo.translate(0, 0.18, 0);
    group.add(new THREE.Mesh(baseGeo, baseMat));

    const tentacleMat = new THREE.MeshStandardMaterial({
      color: 0xf0abfc,
      emissive: 0xa855f7,
      emissiveIntensity: 0.48,
      roughness: 0.35,
    });
    const tipMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x22d3ee,
      emissiveIntensity: 0.8,
      roughness: 0.2,
    });

    for (let i = 0; i < 18; i++) {
      const ring = i < 7 ? 0.18 : 0.36;
      const angle = (i / (i < 7 ? 7 : 11)) * Math.PI * 2;
      const h = 0.65 + (i % 3) * 0.16;
      const tGroup = new THREE.Group();
      tGroup.position.set(Math.cos(angle) * ring, 0.32, Math.sin(angle) * ring);
      tGroup.rotation.z = -Math.cos(angle) * 0.35;
      tGroup.rotation.x = Math.sin(angle) * 0.35;

      const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.055, h, 7), tentacleMat);
      stalk.position.y = h / 2;
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), tipMat);
      bulb.position.y = h;
      tGroup.add(stalk, bulb);
      group.add(tGroup);
      animatedParts.push({ mesh: tGroup, kind: "sway", phase: Math.random() * 6, amp: 0.14 });
    }
  } else if (type === "crystal") {
    // 夜光海藍水晶叢
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.8,
      roughness: 0.12,
      metalness: 0.1,
      transmission: 0.45,
      transparent: true,
      opacity: 0.9,
    });
    [
      { x: 0, z: 0, h: 1.55, r: 0.22, rx: 0.06, rz: -0.04 },
      { x: 0.28, z: 0.15, h: 1.08, r: 0.16, rx: 0.24, rz: -0.22 },
      { x: -0.26, z: 0.12, h: 0.92, r: 0.15, rx: 0.18, rz: 0.28 },
      { x: 0.08, z: -0.26, h: 1.18, r: 0.17, rx: -0.26, rz: 0.12 },
    ].forEach((s) => {
      const geo = new THREE.ConeGeometry(s.r, s.h, 6);
      geo.translate(0, s.h / 2, 0);
      const mesh = new THREE.Mesh(geo, crystalMat);
      mesh.position.set(s.x, 0, s.z);
      mesh.rotation.set(s.rx, Math.random() * Math.PI, s.rz);
      group.add(mesh);
    });
  } else if (type === "amphora") {
    // 海底古希臘斑駁陶罐（斜躺沙床）
    const clayMat = new THREE.MeshStandardMaterial({
      color: 0xb45309,
      roughness: 0.86,
      metalness: 0.05,
    });
    const potGroup = new THREE.Group();
    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.55, 18, 14), clayMat);
    belly.scale.set(0.88, 1.35, 0.88);
    belly.castShadow = true;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.5, 14), clayMat);
    neck.position.y = 0.78;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.055, 8, 18), clayMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 1.02;

    [-1, 1].forEach((side) => {
      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.045, 7, 14, Math.PI), clayMat);
      handle.position.set(side * 0.26, 0.62, 0);
      handle.rotation.z = side * -Math.PI / 2;
      potGroup.add(handle);
    });
    potGroup.add(belly, neck, rim);
    potGroup.rotation.z = 1.12;
    potGroup.position.set(0.1, 0.45, 0);
    group.add(potGroup);
  }

  group.scale.setScalar(scale);
  group.userData.decorType = type;
  group.userData.decorScale = scale;

  return { group, animatedParts, bubbleOrigins };
}

/**
 * 離屏使用真實 3D 魚模型渲染每種魚在魚缸中的實景預覽圖（DataURL）
 * 渲染完成即釋放暫存 WebGL Context，零效能負擔
 */
export function generateFishThumbnails() {
  const thumbnails = {};
  const width = 180;
  const height = 108;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 20);
  camera.position.set(2.45, 0.25, 0.72);
  camera.lookAt(0, 0, -0.08);

  const hemi = new THREE.HemisphereLight(0xe0f9ff, 0x3b6e82, 1.35);
  const key = new THREE.DirectionalLight(0xfffdf5, 2.4);
  key.position.set(3, 5, 4);
  const rim = new THREE.PointLight(0x7dd3fc, 1.1, 15);
  rim.position.set(-2, 1, -3);
  scene.add(hemi, key, rim);

  Object.keys(FISH_SPECIES).forEach((keyName) => {
    const fish = createFishMesh(keyName);
    // 快樂美人魚與幸福老虎魚採用正面微側 3/4 角度，清楚呈現正臉＋魚尾
    if (keyName === "mermaid" || keyName === "tigerfish") {
      fish.rotation.y = 0.82;
      fish.rotation.x = 0.12;
    } else {
      fish.rotation.y = 0.24;
    }
    if (fish.userData.fishParts?.tailPivot) {
      fish.userData.fishParts.tailPivot.rotation.y = 0.28;
    }

    // 依魚體包圍盒自動縮放至完美填滿預覽框
    const box = new THREE.Box3().setFromObject(fish);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const maxDim = Math.max(size.x, size.y, size.z, 0.5);
    const fitScale = 1.55 / maxDim;
    fish.scale.setScalar(fitScale);
    fish.position.sub(center.multiplyScalar(fitScale));

    scene.add(fish);
    renderer.render(scene, camera);
    thumbnails[keyName] = renderer.domElement.toDataURL("image/png");
    scene.remove(fish);
  });

  renderer.dispose();
  return thumbnails;
}

/**
 * 單一來源：建立 6 種真實 3D 飼料模型（魚缸投餵與 3D 示意圖共用同一模型，確保 100% 一致）
 */
export function createFoodMesh(type = "pellet", variantIdx = 0) {
  const flakeColors = [0xf43f5e, 0xfacc15, 0x34d399, 0xf97316];

  if (type === "shrimp") {
    // 高蛋白豐年蝦：粉橘微彎蝦粒
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: 0xfb7185,
      emissive: 0x881337,
      emissiveIntensity: 0.22,
      roughness: 0.35,
    });
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.13, 5, 8), mat);
    body.rotation.z = 0.65;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.062, 8, 8), mat);
    head.position.set(0.06, 0.04, 0);
    g.add(body, head);
    return g;
  }

  if (type === "glow") {
    // 星光夜光飼料：發光青藍多面星晶
    const mat = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x22d3ee,
      emissiveIntensity: 1.15,
      roughness: 0.18,
    });
    return new THREE.Mesh(new THREE.OctahedronGeometry(0.115, 0), mat);
  }

  if (type === "flake") {
    // 七彩薄片飼料：繽紛多色薄片
    const mat = new THREE.MeshStandardMaterial({
      color: flakeColors[variantIdx % flakeColors.length],
      roughness: 0.45,
      side: THREE.DoubleSide,
    });
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.135, 6), mat);
    m.scale.set(1.25, 0.85, 1);
    return m;
  }

  if (type === "bloodworm") {
    // 紅蟲營養條：鮮紅細長彎條
    const mat = new THREE.MeshStandardMaterial({
      color: 0xdc2626,
      emissive: 0x7f1d1d,
      emissiveIntensity: 0.22,
      roughness: 0.38,
    });
    return new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.24, 5, 8), mat);
  }

  if (type === "wafer") {
    // 底棲沈底藻錠：深綠螺旋藻圓錠
    const mat = new THREE.MeshStandardMaterial({
      color: 0x4d7c0f,
      roughness: 0.65,
    });
    return new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.055, 14), mat);
  }

  // 預設 pellet：天然螺旋藻微粒（金褐圓粒）
  const mat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    roughness: 0.45,
  });
  return new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 10), mat);
}

/**
 * 統一離屏渲染全站「造景、飼料、環境燈光」真實 3D 實景預覽圖
 * 共用單一暫存 WebGLRenderer，渲染完成立即釋放，零額外效能開銷
 */
export function generateExtra3DThumbnails() {
  const result = { decors: {}, feeds: {}, lights: {} };
  const width = 180;
  const height = 108;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 30);

  const hemi = new THREE.HemisphereLight(0xe0f9ff, 0x7c6e55, 1.35);
  const key = new THREE.DirectionalLight(0xfffdf5, 2.4);
  key.position.set(3.5, 6, 4.5);
  scene.add(hemi, key);

  // 1. 造景 3D 實景預覽圖（12 種，依各造景幾何比例最佳化取景角度）
  const decorTypes = [
    "driftwood", "rock", "bush", "kelp", "arch", "coral",
    "pebbles", "bubbler", "chest", "anemone", "crystal", "amphora",
  ];
  decorTypes.forEach((dType) => {
    const { group } = createDecorMesh(dType, 1.0);

    // 打氣氣泡石預覽圖額外加上幾顆立體小氣泡，一眼可辨識
    if (dType === "bubbler") {
      const bMat = new THREE.MeshPhysicalMaterial({
        color: 0xe0f7ff,
        roughness: 0.08,
        transparent: true,
        opacity: 0.78,
      });
      [
        [0, 0.52, 0, 0.08],
        [0.12, 0.78, 0.06, 0.065],
        [-0.1, 0.96, -0.04, 0.09],
        [0.04, 1.2, 0.02, 0.055],
      ].forEach(([bx, by, bz, br]) => {
        const bm = new THREE.Mesh(new THREE.SphereGeometry(br, 10, 10), bMat);
        bm.position.set(bx, by, bz);
        group.add(bm);
      });
    }

    const box = new THREE.Box3().setFromObject(group);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const maxDim = Math.max(size.x, size.y, size.z, 0.5);
    const fitScale = 2.2 / maxDim;

    if (dType === "kelp") {
      // 高挺水草葉片較細長，預覽時略微加寬並正視取景以清楚呈現翠綠葉叢
      group.scale.set(fitScale * 2.1, fitScale * 1.05, fitScale * 2.1);
      group.position.set(-center.x * fitScale * 2.1, -center.y * fitScale * 1.05, -center.z * fitScale * 2.1);
      camera.position.set(0.4, 0.25, 3.1);
    } else if (dType === "pebbles") {
      group.scale.setScalar(fitScale);
      group.position.sub(center.multiplyScalar(fitScale));
      camera.position.set(1.6, 2.2, 2.4);
    } else {
      group.scale.setScalar(fitScale);
      group.position.sub(center.multiplyScalar(fitScale));
      camera.position.set(2.6, 1.45, 3.0);
    }
    camera.lookAt(0, 0, 0);

    scene.add(group);
    renderer.render(scene, camera);
    result.decors[dType] = renderer.domElement.toDataURL("image/png");
    scene.remove(group);
  });

  // 2. 飼料 3D 實景預覽圖（直接使用與魚缸投餵 100% 相同的 createFoodMesh 模型）
  camera.position.set(0, 0.35, 2.35);
  camera.lookAt(0, 0, 0);
  const feedKeys = ["pellet", "shrimp", "glow", "flake", "bloodworm", "wafer"];
  feedKeys.forEach((fKey) => {
    const fg = new THREE.Group();
    const coords = [
      [-0.46, 0.24, 0.08],
      [-0.14, -0.14, 0.22],
      [0.2, 0.28, -0.08],
      [0.48, -0.08, 0.1],
      [0.02, 0.06, 0.36],
      [-0.3, -0.28, -0.12],
      [0.28, -0.26, 0.18],
    ];
    coords.forEach(([x, y, z], idx) => {
      const m = createFoodMesh(fKey, idx);
      m.position.set(x, y, z);
      m.rotation.set(idx * 0.65, idx * 1.05, idx * 0.45);
      m.scale.setScalar(1.25);
      fg.add(m);
    });
    scene.add(fg);
    renderer.render(scene, camera);
    result.feeds[fKey] = renderer.domElement.toDataURL("image/png");
    scene.remove(fg);
  });

  // 3. 環境燈光 3D 迷你魚缸實景預覽圖（4 種燈譜）
  const miniTank = new THREE.Group();
  const sand = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 5),
    new THREE.MeshStandardMaterial({ color: 0xdfd2b9, roughness: 0.9 })
  );
  sand.rotation.x = -Math.PI / 2;
  sand.position.y = -0.95;
  miniTank.add(sand);

  const miniRock = createDecorMesh("rock", 0.42).group;
  miniRock.position.set(-1.1, -0.95, -0.6);
  const miniWood = createDecorMesh("driftwood", 0.36).group;
  miniWood.position.set(0.35, -0.95, -0.5);
  const miniFish = createFishMesh("cichlidBlue");
  miniFish.scale.setScalar(0.55);
  miniFish.position.set(-0.2, 0.25, 0.35);
  miniFish.rotation.y = 0.6;
  const miniFish2 = createFishMesh("cichlidYellow");
  miniFish2.scale.setScalar(0.48);
  miniFish2.position.set(0.85, 0.42, 0.15);
  miniFish2.rotation.y = -0.7;
  miniTank.add(miniRock, miniWood, miniFish, miniFish2);
  scene.add(miniTank);

  camera.position.set(0, 0.1, 3.6);
  camera.lookAt(0, -0.1, 0);

  const lightStyles = [
    { key: "crystal", bg: 0x3da9bf, sun: 0xfffdf5, sunInt: 2.6, sky: 0xdff9ff, hemiInt: 1.3 },
    { key: "emerald", bg: 0x227a72, sun: 0xf4fff8, sunInt: 2.3, sky: 0xcffae8, hemiInt: 1.15 },
    { key: "sunset", bg: 0x5b6d8a, sun: 0xffe08a, sunInt: 2.5, sky: 0xffd7a8, hemiInt: 1.1 },
    { key: "ocean", bg: 0x062147, sun: 0x60a5fa, sunInt: 1.8, sky: 0x3b82f6, hemiInt: 0.85 },
    { key: "sakura", bg: 0x8b469c, sun: 0xfff1f2, sunInt: 2.35, sky: 0xfbcfe8, hemiInt: 1.15 },
    { key: "aurora", bg: 0x31388f, sun: 0x99f6e4, sunInt: 2.1, sky: 0x5eead4, hemiInt: 1.05 },
    { key: "tropical", bg: 0x0891b2, sun: 0xffffff, sunInt: 2.75, sky: 0xecfeff, hemiInt: 1.32 },
    { key: "amber", bg: 0x5c2d0c, sun: 0xfde68a, sunInt: 2.15, sky: 0xfcd34d, hemiInt: 0.95 },
  ];

  lightStyles.forEach((st) => {
    scene.background = new THREE.Color(st.bg);
    key.color.setHex(st.sun);
    key.intensity = st.sunInt;
    hemi.color.setHex(st.sky);
    hemi.intensity = st.hemiInt;
    renderer.render(scene, camera);
    result.lights[st.key] = renderer.domElement.toDataURL("image/png");
  });

  scene.remove(miniTank);
  renderer.dispose();
  return result;
}

