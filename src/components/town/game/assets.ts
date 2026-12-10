// 素材规格与索引表 —— /town v5:Serene Village revamped (LimeZu, CC-BY 4.0)
// 世界图块/建筑/物件来自 SV;村民来自 Modern Interiors Free(LimeZu,仅非商业);
// 史莱姆(玩家/宠物)与室内墙面程序化生成,本站原创,无授权限制。
// 出处与许可详见 public/town/ASSETS.md,裁切脚本 scripts/extract-town-sv.mjs。

export const TILE = 16;

// 独立 PNG(public/town/sv/、public/town/gen/),键 = 纹理键
export const IMAGES = [
  "sv-house-blog",
  "sv-house-projects",
  "sv-house-about",
  "sv-house-cafe",
  "sv-house-home",
  "sv-tree-teal",
  "sv-tree-dark",
  "sv-tree-round",
  "sv-lake",
  "sv-mush-red",
  "sv-mush-white",
  "sv-rock-small",
  "sv-rock-big",
  "sv-grove",
  "sv-flower-pink",
  "sv-flower-yellow",
  "sv-flower-white",
  "sv-sign-board",
  "sv-sign-arrow",
  "sv-sign-post",
  "sv-grass",
  "sv-dirt",
  "sv-door",
  "gen-crate",
  "gen-barrel",
  // 室内家具(public/town/furn/,MC Home 免费包 16px 原生裁切)
  "furn-bookcase",
  "furn-kitchen",
  "furn-cabinet",
  "furn-bed",
  "furn-desk",
  "furn-round",
  "furn-alchemy",
  "furn-shelf",
  "furn-rug",
] as const;

// 精灵表(public/town/):村民 idle 呼吸动画 16x32 × 24 帧 = 6f × [下/上/左/右];
// 史莱姆 16x16 × 4 帧;篝火 16x16 × 4 帧
export interface SheetDef {
  key: string;
  file: string;
  frameWidth: number;
  frameHeight: number;
}

export const SHEETS: SheetDef[] = [
  { key: "gen-slime", file: "gen/slime.png", frameWidth: 16, frameHeight: 16 },
  {
    key: "char-amelia",
    file: "char/amelia_idle.png",
    frameWidth: 16,
    frameHeight: 32,
  },
  {
    key: "char-bob",
    file: "char/bob_idle.png",
    frameWidth: 16,
    frameHeight: 32,
  },
  {
    key: "char-adam",
    file: "char/adam_idle.png",
    frameWidth: 16,
    frameHeight: 32,
  },
  {
    key: "char-alex",
    file: "char/alex_idle.png",
    frameWidth: 16,
    frameHeight: 32,
  },
  {
    key: "char-amelia-walk",
    file: "char/amelia_walk.png",
    frameWidth: 16,
    frameHeight: 32,
  },
  {
    key: "char-bob-walk",
    file: "char/bob_walk.png",
    frameWidth: 16,
    frameHeight: 32,
  },
  {
    key: "char-adam-walk",
    file: "char/adam_walk.png",
    frameWidth: 16,
    frameHeight: 32,
  },
  {
    key: "char-alex-walk",
    file: "char/alex_walk.png",
    frameWidth: 16,
    frameHeight: 32,
  },
  {
    key: "sv-campfire",
    file: "sv/campfire.png",
    frameWidth: 16,
    frameHeight: 16,
  },
  // 动物(public/town/animal/):CraftPix 免费包 32px 帧经
  // scripts/extract-town-craftpix.mjs 缩 50% 回 16px;行序 = 下/上/左/右,
  // 与 DIR_FRAME 一致(hare-idle / fox-walk 逐行目检确认)
  { key: "an-hare-idle", file: "animal/hare-idle.png", frameWidth: 16, frameHeight: 16 },
  { key: "an-hare-walk", file: "animal/hare-walk.png", frameWidth: 16, frameHeight: 16 },
  { key: "an-fox-idle", file: "animal/fox-idle.png", frameWidth: 16, frameHeight: 16 },
  { key: "an-fox-walk", file: "animal/fox-walk.png", frameWidth: 16, frameHeight: 16 },
  { key: "an-deer-idle", file: "animal/deer-idle.png", frameWidth: 16, frameHeight: 16 },
  { key: "an-deer-walk", file: "animal/deer-walk.png", frameWidth: 16, frameHeight: 16 },
  { key: "an-sheep-idle", file: "animal/sheep-idle.png", frameWidth: 16, frameHeight: 16 },
  { key: "an-sheep-walk", file: "animal/sheep-walk.png", frameWidth: 16, frameHeight: 16 },
  { key: "an-piglet-idle", file: "animal/piglet-idle.png", frameWidth: 16, frameHeight: 16 },
  { key: "an-piglet-walk", file: "animal/piglet-walk.png", frameWidth: 16, frameHeight: 16 },
  { key: "an-rooster-idle", file: "animal/rooster-idle.png", frameWidth: 16, frameHeight: 16 },
  { key: "an-rooster-walk", file: "animal/rooster-walk.png", frameWidth: 16, frameHeight: 16 },
  { key: "an-turkey-idle", file: "animal/turkey-idle.png", frameWidth: 16, frameHeight: 16 },
  { key: "an-turkey-walk", file: "animal/turkey-walk.png", frameWidth: 16, frameHeight: 16 },
  // 牛为 64px 帧缩半 = 32px 帧(2 格宽的大型牲畜)
  { key: "an-bull-idle", file: "animal/bull-idle.png", frameWidth: 32, frameHeight: 32 },
  { key: "an-bull-walk", file: "animal/bull-walk.png", frameWidth: 32, frameHeight: 32 },
  { key: "an-boar-idle", file: "animal/boar-idle.png", frameWidth: 16, frameHeight: 16 },
  { key: "an-boar-walk", file: "animal/boar-walk.png", frameWidth: 16, frameHeight: 16 },
  { key: "an-grouse-idle", file: "animal/grouse-idle.png", frameWidth: 16, frameHeight: 16 },
  { key: "an-grouse-walk", file: "animal/grouse-walk.png", frameWidth: 16, frameHeight: 16 },
];

// 村民(室外 NPC 与室内老板共用;待机用朝下前 6 帧)
export const VILLAGERS = ["amelia", "bob", "adam", "alex"] as const;
export type VillagerKey = (typeof VILLAGERS)[number];

export const IDLE_FRAMES = 6; // 每方向帧数
export const WALK_FRAMES = 6; // 行走每方向帧数
// walk 帧方向偏移:下/上/左/右 各占 6 帧
export const DIR_FRAME: Record<"down" | "up" | "left" | "right", number> = {
  down: 0,
  up: 1,
  left: 2,
  right: 3,
};
export const CAMPFIRE_FRAMES = 4;

// ---- 动物(CraftPix)----
// 每物种每方向的帧数;表布局:行 = 方向(DIR_FRAME 序),列 = 帧。
// 牧场动物源自同一张 192x256 表拆半:idle = 行 0-3(6f)、walk = 行 4-7(4f)。
export type CritterSp =
  | "hare"
  | "fox"
  | "deer"
  | "sheep"
  | "piglet"
  | "rooster"
  | "turkey"
  | "bull"
  | "boar"
  | "grouse";

export const CRITTER_FRAMES: Record<
  CritterSp,
  { idle: number; walk: number }
> = {
  hare: { idle: 4, walk: 5 },
  fox: { idle: 4, walk: 6 },
  deer: { idle: 4, walk: 6 },
  sheep: { idle: 6, walk: 4 },
  piglet: { idle: 6, walk: 4 },
  rooster: { idle: 6, walk: 4 },
  turkey: { idle: 6, walk: 4 },
  bull: { idle: 6, walk: 4 },
  boar: { idle: 4, walk: 6 },
  grouse: { idle: 4, walk: 6 },
};

// 史莱姆(gen/slime.png 64x16 = 4 帧静息呼吸,玩家/宠物共用)
export const SLIME_FRAMES = 4;

// ---- 地面纹理变体(运行时程序化生成)----
// baseColor 取自 sv-grass / sv-dirt 的基准色;kind 决定噪点形态
export function buildGroundVariants(
  baseColor: [number, number, number],
  kind: "grass" | "dirt"
): HTMLCanvasElement[] {
  const out: HTMLCanvasElement[] = [];
  const [br, bg, bb] = baseColor;
  for (let v = 0; v < 4; v++) {
    const cv = document.createElement("canvas");
    cv.width = 16;
    cv.height = 16;
    const ctx = cv.getContext("2d")!;
    ctx.fillStyle = `rgb(${br},${bg},${bb})`;
    ctx.fillRect(0, 0, 16, 16);
    const dark =
      kind === "grass"
        ? `rgb(${Math.max(0, br - 24)},${Math.max(0, bg - 28)},${Math.max(0, bb - 18)})`
        : `rgb(${Math.max(0, br - 34)},${Math.max(0, bg - 30)},${Math.max(0, bb - 24)})`;
    const light =
      kind === "grass"
        ? `rgb(${Math.min(255, br + 14)},${Math.min(255, bg + 18)},${Math.min(255, bb + 10)})`
        : `rgb(${Math.min(255, br + 20)},${Math.min(255, bg + 16)},${Math.min(255, bb + 12)})`;
    const count = 5 + v * 2;
    for (let i = 0; i < count; i++) {
      ctx.fillStyle = i % 2 === 0 ? dark : light;
      if (kind === "dirt") {
        ctx.fillRect(
          (v * 11 + i * 5) % 14,
          (v * 19 + i * 7) % 15,
          2 + (i % 2),
          1
        );
      } else {
        ctx.fillRect(
          (v * 37 + i * 13) % 16,
          (v * 23 + i * 7) % 16,
          1,
          i % 3 === 0 ? 2 : 1
        );
      }
    }
    out.push(cv);
  }
  return out;
}

// ---- 路径贴片(运行时程序化生成,SV 式不规则方齿草缘)----
// 16x16 共 16 张,索引位:N=1 E=2 S=4 W=8,置位 = 该侧邻接草地。
// 画法:泥底(带噪点)→ 对每处草侧盖 4px 深的方齿草缘(2px 步进,
// 齿深 3/4 交替)→ 齿根压 1px 深绿阴影线;对角草(仅斜角相邻)在角上
// 补 5x5 草色缺角。与 SV 源贴片的波浪方齿缘同构。
export function buildPathTiles(
  grass: [number, number, number],
  dirt: [number, number, number]
): HTMLCanvasElement[] {
  const [gr, gg, gb] = grass;
  const [dr, dg, db] = dirt;
  const grassCss = `rgb(${gr},${gg},${gb})`;
  const grassDark = `rgb(${Math.max(0, gr - 30)},${Math.max(0, gg - 34)},${Math.max(0, gb - 22)})`;
  const dirtCss = `rgb(${dr},${dg},${db})`;
  const dirtLight = `rgb(${Math.min(255, dr + 20)},${Math.min(255, dg + 16)},${Math.min(255, db + 12)})`;

  const tiles: HTMLCanvasElement[] = [];
  for (let mask = 0; mask < 16; mask++) {
    const cv = document.createElement("canvas");
    cv.width = 16;
    cv.height = 16;
    const ctx = cv.getContext("2d")!;
    // 泥底 + 噪点
    ctx.fillStyle = dirtCss;
    ctx.fillRect(0, 0, 16, 16);
    ctx.fillStyle = dirtLight;
    for (let i = 0; i < 6; i++)
      ctx.fillRect((mask * 7 + i * 5) % 14, (mask * 13 + i * 7) % 15, 2, 1);
    const has = (bit: number) => (mask & bit) !== 0;
    // 方齿草缘:沿边 2px 步进,齿深 3/4 交替,齿根 1px 深绿
    const fringe = (side: "n" | "s" | "w" | "e") => {
      for (let i = 0; i < 8; i++) {
        const depth = i % 2 === 0 ? 4 : 3;
        ctx.fillStyle = grassCss;
        if (side === "n") ctx.fillRect(i * 2, 0, 2, depth);
        if (side === "s") ctx.fillRect(i * 2, 16 - depth, 2, depth);
        if (side === "w") ctx.fillRect(0, i * 2, depth, 2);
        if (side === "e") ctx.fillRect(16 - depth, i * 2, depth, 2);
        ctx.fillStyle = grassDark;
        if (side === "n") ctx.fillRect(i * 2, depth, 2, 1);
        if (side === "s") ctx.fillRect(i * 2, 15 - depth, 2, 1);
        if (side === "w") ctx.fillRect(depth, i * 2, 1, 2);
        if (side === "e") ctx.fillRect(15 - depth, i * 2, 1, 2);
      }
    };
    if (has(1)) fringe("n");
    if (has(4)) fringe("s");
    if (has(8)) fringe("w");
    if (has(2)) fringe("e");
    // 对角草缺角(两侧都是泥、仅斜角是草):角上 5x5 草块
    const diag = (cx: 0 | 15, cy: 0 | 15) => {
      ctx.fillStyle = grassCss;
      ctx.fillRect(cx === 0 ? 0 : 11, cy === 0 ? 0 : 11, 5, 5);
      ctx.fillStyle = grassDark;
      ctx.fillRect(cx === 0 ? 0 : 11, cy === 0 ? 5 : 10, 5, 1);
      ctx.fillRect(cx === 0 ? 5 : 10, cy === 0 ? 0 : 11, 1, 5);
    };
    if (!has(1) && !has(8) && mask & 16) diag(0, 0);
    tiles.push(cv);
  }
  return tiles;
}

// ---- 门口门牌(程序化,SV 木色)----
// 12x15:木柱 + 挂牌,牌面两道刻痕示意文字。
export function buildNameplate(): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 12;
  cv.height = 15;
  const ctx = cv.getContext("2d")!;
  ctx.fillStyle = "#5f4126"; // 柱
  ctx.fillRect(5, 4, 2, 11);
  ctx.fillStyle = "#8a5a33";
  ctx.fillRect(5, 4, 1, 11);
  ctx.fillStyle = "#b98a56"; // 牌
  ctx.fillRect(1, 1, 10, 7);
  ctx.fillStyle = "#5f4126";
  ctx.fillRect(1, 1, 10, 1);
  ctx.fillRect(1, 7, 10, 1);
  ctx.fillRect(1, 1, 1, 7);
  ctx.fillRect(10, 1, 1, 7);
  ctx.fillStyle = "#7a5533"; // 刻痕文字
  ctx.fillRect(3, 3, 6, 1);
  ctx.fillRect(3, 5, 4, 1);
  return cv;
}

// ---- 室内家具(程序化,SV 木色;16 宽,原点底部居中)----
export type FurnKind =
  | "bookshelf"
  | "workbench"
  | "counter"
  | "stove"
  | "bed"
  | "mailrack"
  | "table";

export const FURN_KINDS: FurnKind[] = [
  "bookshelf",
  "workbench",
  "counter",
  "stove",
  "bed",
  "mailrack",
  "table",
];

export function buildFurniture(kind: FurnKind): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  const ctx = cv.getContext("2d")!;
  const WOOD = "#9c6b3f";
  const DARK = "#5f4126";
  const LIGHT = "#b98a56";
  const CLOTH = "#d8d3c0";
  if (kind === "bookshelf") {
    cv.width = 16;
    cv.height = 24;
    ctx.fillStyle = DARK;
    ctx.fillRect(0, 0, 16, 24);
    ctx.fillStyle = WOOD;
    ctx.fillRect(1, 1, 14, 22);
    ctx.fillStyle = DARK;
    ctx.fillRect(1, 10, 14, 2);
    ctx.fillRect(1, 20, 14, 2);
    const books = ["#c94f42", "#e0b23e", "#5fa8c9", "#6da34f"];
    for (let s = 0; s < 2; s++)
      for (let b = 0; b < 4; b++) {
        ctx.fillStyle = books[(b + s) % 4];
        ctx.fillRect(2 + b * 3, s === 0 ? 3 : 13, 2, 7);
      }
  } else if (kind === "workbench") {
    cv.width = 16;
    cv.height = 14;
    ctx.fillStyle = LIGHT;
    ctx.fillRect(0, 2, 16, 4);
    ctx.fillStyle = DARK;
    ctx.fillRect(0, 5, 16, 1);
    ctx.fillStyle = WOOD;
    ctx.fillRect(1, 6, 2, 8);
    ctx.fillRect(13, 6, 2, 8);
    ctx.fillStyle = "#7d8a94"; // 台钳
    ctx.fillRect(11, 0, 3, 3);
  } else if (kind === "counter") {
    cv.width = 16;
    cv.height = 12;
    ctx.fillStyle = LIGHT;
    ctx.fillRect(0, 0, 16, 3);
    ctx.fillStyle = WOOD;
    ctx.fillRect(0, 3, 16, 9);
    ctx.fillStyle = DARK;
    ctx.fillRect(0, 3, 16, 1);
    ctx.fillRect(7, 4, 2, 8);
  } else if (kind === "stove") {
    cv.width = 16;
    cv.height = 16;
    ctx.fillStyle = "#8d8d84"; // 石身
    ctx.fillRect(1, 2, 14, 14);
    ctx.fillStyle = "#6f6f66";
    ctx.fillRect(1, 2, 14, 2);
    ctx.fillStyle = DARK; // 炉口
    ctx.fillRect(4, 8, 8, 7);
    ctx.fillStyle = "#e8862e"; // 火
    ctx.fillRect(5, 11, 6, 4);
    ctx.fillStyle = "#f4c542";
    ctx.fillRect(6, 12, 4, 3);
  } else if (kind === "bed") {
    cv.width = 16;
    cv.height = 26;
    ctx.fillStyle = DARK;
    ctx.fillRect(0, 0, 16, 26);
    ctx.fillStyle = WOOD;
    ctx.fillRect(1, 1, 14, 24);
    ctx.fillStyle = CLOTH; // 褥
    ctx.fillRect(2, 6, 12, 18);
    ctx.fillStyle = "#f4f1e4"; // 枕
    ctx.fillRect(3, 2, 10, 4);
    ctx.fillStyle = "#a45548"; // 被
    ctx.fillRect(2, 13, 12, 11);
    ctx.fillStyle = "#c9756a";
    ctx.fillRect(2, 13, 12, 2);
  } else if (kind === "mailrack") {
    cv.width = 16;
    cv.height = 24;
    ctx.fillStyle = DARK;
    ctx.fillRect(0, 0, 16, 24);
    ctx.fillStyle = WOOD;
    ctx.fillRect(1, 1, 14, 22);
    for (let r = 0; r < 3; r++) {
      ctx.fillStyle = DARK;
      ctx.fillRect(2, 2 + r * 7, 12, 6);
      ctx.fillStyle = CLOTH; // 信
      ctx.fillRect(3, 3 + r * 7, 4, 4);
      ctx.fillRect(9, 4 + r * 7, 4, 4);
    }
  } else {
    // table
    cv.width = 16;
    cv.height = 12;
    ctx.fillStyle = LIGHT;
    ctx.fillRect(0, 1, 16, 4);
    ctx.fillStyle = DARK;
    ctx.fillRect(0, 4, 16, 1);
    ctx.fillStyle = WOOD;
    ctx.fillRect(2, 5, 2, 7);
    ctx.fillRect(12, 5, 2, 7);
  }
  return cv;
}

// ---- 室内墙面/木地板(程序化生成,本站原创)----
// wall: 米色灰泥 + 顶部檐口线;floor: 暖木色横板缝。各 2 变体。
export function buildIndoorVariants(): {
  wall: HTMLCanvasElement[];
  floor: HTMLCanvasElement[];
} {
  const wall = (v: number): HTMLCanvasElement => {
    const cv = document.createElement("canvas");
    cv.width = 16;
    cv.height = 16;
    const ctx = cv.getContext("2d")!;
    ctx.fillStyle = "#e8c795";
    ctx.fillRect(0, 0, 16, 16);
    ctx.fillStyle = "#c69a63"; // 顶部檐口
    ctx.fillRect(0, 0, 16, 3);
    ctx.fillStyle = "#d4ab74"; // 石膏噪点
    for (let i = 0; i < 6 + v * 2; i++)
      ctx.fillRect((v * 7 + i * 5) % 15, 4 + ((v * 3 + i * 7) % 11), 2, 1);
    ctx.fillStyle = "#a87d4e"; // 底部阴影线
    ctx.fillRect(0, 15, 16, 1);
    return cv;
  };
  const floor = (v: number): HTMLCanvasElement => {
    const cv = document.createElement("canvas");
    cv.width = 16;
    cv.height = 16;
    const ctx = cv.getContext("2d")!;
    ctx.fillStyle = "#b98a58";
    ctx.fillRect(0, 0, 16, 16);
    ctx.fillStyle = "#9c7145"; // 横板缝
    ctx.fillRect(0, 7, 16, 1);
    ctx.fillRect(0, 15, 16, 1);
    ctx.fillStyle = "#a87d4e"; // 竖板端
    ctx.fillRect((v * 5 + 3) % 14, 0, 1, 7);
    ctx.fillRect((v * 11 + 8) % 14, 8, 1, 7);
    return cv;
  };
  return { wall: [wall(0), wall(1)], floor: [floor(0), floor(1)] };
}

// ---- 路灯(程序化,SV 木色 + 暖光灯头;16x30,原点底部居中)----
export function buildLamp(): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 16;
  cv.height = 30;
  const ctx = cv.getContext("2d")!;
  ctx.fillStyle = "#4a3a28"; // 灯柱
  ctx.fillRect(7, 8, 2, 22);
  ctx.fillStyle = "#6d5636";
  ctx.fillRect(7, 8, 1, 22);
  ctx.fillStyle = "#4a3a28"; // 底座
  ctx.fillRect(5, 28, 6, 2);
  ctx.fillStyle = "#5f4126"; // 灯帽
  ctx.fillRect(4, 2, 8, 2);
  ctx.fillStyle = "#3a3126"; // 灯框
  ctx.fillRect(4, 4, 8, 7);
  ctx.fillStyle = "#f4c542"; // 灯芯
  ctx.fillRect(5, 5, 6, 5);
  ctx.fillStyle = "#fff3c4";
  ctx.fillRect(6, 6, 4, 3);
  return cv;
}

// ---- 夜间光晕(硬边像素同心方,暖色;48x48)----
export function buildGlow(): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 48;
  cv.height = 48;
  const ctx = cv.getContext("2d")!;
  // 同心环以画布正中(24,24)为心——origin(0.5,0.5) 挂在灯头上即精确对位
  // (旧版画在 y=18,整体上偏 6px,v5 反馈)
  const rings: [number, number, number][] = [
    [22, 7, 26], // [半宽, 半高, alpha]
    [16, 5, 42],
    [10, 4, 70],
  ];
  for (const [hw, hh, alpha] of rings) {
    ctx.fillStyle = `rgba(244, 197, 66, ${alpha / 255})`;
    ctx.fillRect(24 - hw, 24 - hh, hw * 2, hh * 2);
  }
  ctx.fillStyle = "rgba(255, 243, 196, 0.35)";
  ctx.fillRect(24 - 5, 24 - 3, 10, 6);
  return cv;
}

// ---- 日记本(程序化;合着的厚本子 + 书签带;12x10)----
export function buildDiary(): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 12;
  cv.height = 10;
  const ctx = cv.getContext("2d")!;
  ctx.fillStyle = "#5f4126"; // 书页边
  ctx.fillRect(0, 1, 12, 9);
  ctx.fillStyle = "#8c3b32"; // 封面(暗红)
  ctx.fillRect(1, 0, 10, 9);
  ctx.fillStyle = "#a84a3f";
  ctx.fillRect(1, 0, 10, 1);
  ctx.fillStyle = "#e8dcc0"; // 书页
  ctx.fillRect(9, 2, 2, 6);
  ctx.fillStyle = "#f4c542"; // 书签带
  ctx.fillRect(5, 6, 2, 3);
  return cv;
}

// ---- 搜索水晶球(程序化;木座 + 蓝晶球 + 高光;14x16,原点底部居中)----
export function buildOrb(): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 14;
  cv.height = 16;
  const ctx = cv.getContext("2d")!;
  ctx.fillStyle = "#5f4126"; // 木座
  ctx.fillRect(3, 12, 8, 4);
  ctx.fillStyle = "#7a5533";
  ctx.fillRect(3, 12, 8, 1);
  ctx.fillStyle = "#4a3a28"; // 球托
  ctx.fillRect(5, 10, 4, 2);
  // 晶球:深蓝底 → 中蓝 → 高光斜斑
  ctx.fillStyle = "#2a4a6e";
  ctx.fillRect(4, 3, 6, 7);
  ctx.fillRect(5, 2, 4, 9);
  ctx.fillStyle = "#3f6f9e";
  ctx.fillRect(5, 4, 4, 4);
  ctx.fillStyle = "#7fb2d9";
  ctx.fillRect(5, 3, 2, 2);
  ctx.fillStyle = "#e8f4fc"; // 星点
  ctx.fillRect(8, 5, 1, 1);
  ctx.fillRect(6, 7, 1, 1);
  return cv;
}

// ---- 标签图腾(程序化;刻痕木柱 + 彩色签带;14x26,原点底部居中)----
// 彩带四色与书架书脊同源,呼应「标签 = 归档的另一条路径」;
// 不用 sv-sign-post:那是一丛细木条,观感像栅栏且与 (36,17) 原有路标混淆。
export function buildTotem(): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 14;
  cv.height = 26;
  const ctx = cv.getContext("2d")!;
  ctx.fillStyle = "#4a3a28"; // 柱身
  ctx.fillRect(4, 2, 6, 24);
  ctx.fillStyle = "#5f4126";
  ctx.fillRect(5, 2, 4, 24);
  ctx.fillStyle = "#3a2d20"; // 柱头
  ctx.fillRect(3, 0, 8, 3);
  ctx.fillStyle = "#6d5636";
  ctx.fillRect(3, 0, 8, 1);
  // 四道彩色签带(刻进去的感觉:右下留 1px 暗边)
  const bands = ["#c94f42", "#e0b23e", "#5fa8c9", "#6da34f"];
  bands.forEach((c, i) => {
    const y = 5 + i * 5;
    ctx.fillStyle = c;
    ctx.fillRect(5, y, 4, 3);
    ctx.fillStyle = "#3a2d20";
    ctx.fillRect(5, y + 3, 4, 1);
  });
  ctx.fillStyle = "#4a3a28"; // 底座
  ctx.fillRect(2, 24, 10, 2);
  return cv;
}

// ---- 交互提示气泡(白底墨边红感叹号 + 泡尾;10x10,原点底部居中)----
// 挂在最近交互点上方,替代纯底部文字提示,降低「不知道能点啥」成本。
export function buildHintBubble(): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 10;
  cv.height = 10;
  const ctx = cv.getContext("2d")!;
  ctx.fillStyle = "#17120e"; // 外框
  ctx.fillRect(0, 0, 10, 8);
  ctx.fillStyle = "#fffdf5"; // 泡体
  ctx.fillRect(1, 1, 8, 6);
  ctx.fillStyle = "#d0122a"; // 感叹号
  ctx.fillRect(4, 2, 2, 3);
  ctx.fillRect(4, 6, 2, 1);
  ctx.fillStyle = "#17120e"; // 泡尾
  ctx.fillRect(4, 8, 2, 2);
  return cv;
}

// ---- 「有新篇」气泡(程序化;红底白叹号 + 泡尾;14x13,原点底部居中)----
// 最新文章发布 7 天内挂在书屋门头;与白色交互提示气泡以颜色区分。
export function buildNewsBubble(): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 14;
  cv.height = 13;
  const ctx = cv.getContext("2d")!;
  ctx.fillStyle = "#7d1020"; // 深红外圈
  ctx.fillRect(1, 0, 12, 10);
  ctx.fillStyle = "#d0122a"; // 牌面
  ctx.fillRect(2, 1, 10, 8);
  ctx.fillStyle = "#fffdf5"; // 感叹号
  ctx.fillRect(6, 2, 2, 4);
  ctx.fillRect(6, 7, 2, 1);
  ctx.fillStyle = "#7d1020"; // 泡尾
  ctx.fillRect(6, 10, 2, 3);
  return cv;
}

// ---- 天气粒子(程序化;雨丝 2x9 斜条,雪花 3x3 白点)----
export function buildRainDrop(): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 2;
  cv.height = 9;
  const ctx = cv.getContext("2d")!;
  ctx.fillStyle = "rgba(190, 214, 236, 0.75)";
  ctx.fillRect(0, 0, 2, 9);
  ctx.fillStyle = "rgba(236, 246, 252, 0.9)";
  ctx.fillRect(0, 0, 1, 6);
  return cv;
}

export function buildSnowFlake(): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 3;
  cv.height = 3;
  const ctx = cv.getContext("2d")!;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(1, 0, 1, 3);
  ctx.fillRect(0, 1, 3, 1);
  ctx.fillStyle = "#dfe9f4";
  ctx.fillRect(1, 1, 1, 1);
  return cv;
}

// ---- 雨天地面整体变暗:草/泥各压一版暗色调变体,雨停切回亮色 ----
// baseColor 取 sv-grass / sv-dirt 基准色,整体压暗并微微偏蓝(湿感)
export function buildWetVariants(
  baseColor: [number, number, number]
): HTMLCanvasElement[] {
  const out: HTMLCanvasElement[] = [];
  const [br, bg, bb] = baseColor;
  // 压暗 18% 并向蓝偏 6:湿土/湿草的颜色特征
  const wet = (v: number) =>
    Math.max(0, Math.round(v * 0.82)) <= 0
      ? 0
      : Math.min(255, Math.round(v * 0.82) + 6);
  const [wr, wg, wb] = [wet(br), wet(bg), wet(bb)];
  const dark = `rgb(${Math.max(0, wr - 18)},${Math.max(0, wg - 20)},${Math.max(0, wb - 14)})`;
  const light = `rgb(${Math.min(255, wr + 8)},${Math.min(255, wg + 10)},${Math.min(255, wb + 8)})`;
  for (let v = 0; v < 4; v++) {
    const cv = document.createElement("canvas");
    cv.width = 16;
    cv.height = 16;
    const ctx = cv.getContext("2d")!;
    ctx.fillStyle = `rgb(${wr},${wg},${wb})`;
    ctx.fillRect(0, 0, 16, 16);
    for (let i = 0; i < 5 + v * 2; i++) {
      ctx.fillStyle = i % 2 === 0 ? dark : light;
      ctx.fillRect((v * 37 + i * 13) % 15, (v * 23 + i * 7) % 15, 1, 1);
    }
    out.push(cv);
  }
  return out;
}

// ---- 雨后水洼(程序化;两帧涟漪,半透明蓝面 + 亮边;16x12)----
// 两帧交替产生水面微光涟漪;不含雪天用(雪天另有积雪观感,水洼只属雨天)
export function buildPuddleFrame(ripple: boolean): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 16;
  cv.height = 12;
  const ctx = cv.getContext("2d")!;
  // 水面:椭圆两段拼成不规则洼形,半透明(透出底下草/泥色)
  ctx.fillStyle = "rgba(96, 138, 168, 0.42)";
  ctx.beginPath();
  ctx.ellipse(6, 6, 5.2, 3.1, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(10, 7, 4.6, 2.6, 0, 0, Math.PI * 2);
  ctx.fill();
  // 洼缘:上亮下暗,模拟天光反射
  ctx.fillStyle = "rgba(214, 234, 244, 0.5)";
  ctx.fillRect(3, 3, 6, 1);
  ctx.fillRect(8, 4, 5, 1);
  ctx.fillStyle = "rgba(40, 66, 92, 0.5)";
  ctx.fillRect(3, 9, 7, 1);
  ctx.fillRect(10, 8, 4, 1);
  // 涟漪帧:两小段白色高光弧线在水面游走
  if (ripple) {
    ctx.fillStyle = "rgba(236, 246, 252, 0.75)";
    ctx.fillRect(4, 6, 3, 1);
    ctx.fillRect(10, 7, 2, 1);
  } else {
    ctx.fillStyle = "rgba(236, 246, 252, 0.55)";
    ctx.fillRect(6, 5, 3, 1);
    ctx.fillRect(9, 8, 2, 1);
  }
  return cv;
}

// ---- 高地土丘(程序化;32x26 草丘,底缘土层断面;变体 0/1 石块点缀不同)----
// 观感:草地上微微隆起的小丘。顶部圆弧草色,底部 4px 土色断面 + 草缘齿。
export function buildMound(variant: 0 | 1): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 32;
  cv.height = 26;
  const ctx = cv.getContext("2d")!;
  // 丘体:三层椭圆堆出隆起轮廓
  const body = (y: number, w: number, h: number, fill: string) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(16, y, w / 2, h / 2, 0, 0, Math.PI * 2);
    ctx.fill();
  };
  body(19, 30, 13, "#6da34f"); // 基座草
  body(14, 26, 11, "#7bb05a"); // 中层
  body(10, 18, 8, "#8abc68"); // 峰顶亮面
  // 土层断面(底部):压在基座下缘
  ctx.fillStyle = "#8a5a33";
  ctx.fillRect(3, 22, 26, 3);
  ctx.fillStyle = "#a4703f";
  ctx.fillRect(3, 22, 26, 1);
  // 草缘齿(土与草交界)
  ctx.fillStyle = "#5e8c61";
  for (let i = 0; i < 13; i++) ctx.fillRect(3 + i * 2, 21, 2, 1);
  // 变体点缀:0 = 顶上小石,1 = 坡面小白花
  if (variant === 0) {
    ctx.fillStyle = "#9aa39b";
    ctx.fillRect(20, 8, 3, 2);
    ctx.fillStyle = "#c2c9c0";
    ctx.fillRect(20, 8, 3, 1);
  } else {
    ctx.fillStyle = "#fffdf5";
    ctx.fillRect(11, 9, 1, 1);
    ctx.fillRect(19, 12, 1, 1);
    ctx.fillStyle = "#e0b23e";
    ctx.fillRect(11, 9, 1, 1);
    ctx.fillRect(19, 12, 1, 1);
  }
  return cv;
}

// ---- 小池塘(程序化;32x48 水面,与 sv-lake 同色系;静态水 + 岸缘)----
// 场景对 solidAuto 的池子逐格读蓝色占比标碰撞,这里整块画满水色。
export function buildPond(): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 32;
  cv.height = 48;
  const ctx = cv.getContext("2d")!;
  // 水体
  ctx.fillStyle = "#4e7fa8";
  ctx.fillRect(0, 0, 32, 48);
  // 岸缘草齿(四周一圈,模拟草皮压水)
  ctx.fillStyle = "#5e8c61";
  for (let x = 0; x < 32; x += 2) {
    ctx.fillRect(x, 0, 2, 3);
    ctx.fillRect(x, 45, 2, 3);
  }
  for (let y = 0; y < 48; y += 2) {
    ctx.fillRect(0, y, 3, 2);
    ctx.fillRect(29, y, 3, 2);
  }
  // 水面波纹亮线
  ctx.fillStyle = "#6fa0c4";
  ctx.fillRect(6, 10, 9, 1);
  ctx.fillRect(18, 22, 10, 1);
  ctx.fillRect(5, 34, 8, 1);
  ctx.fillStyle = "#8fc2de";
  ctx.fillRect(12, 16, 5, 1);
  ctx.fillRect(22, 40, 6, 1);
  return cv;
}

// ---- 花田(程序化;48x32 草底密集花丛;两变体主花色不同)----
export function buildFlowerField(variant: 0 | 1): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 48;
  cv.height = 32;
  const ctx = cv.getContext("2d")!;
  // 草底
  ctx.fillStyle = "#7bb05a";
  ctx.fillRect(0, 0, 48, 32);
  ctx.fillStyle = "#6da34f";
  for (let i = 0; i < 40; i++)
    ctx.fillRect((i * 17) % 46, (i * 23) % 30, 2, 1);
  // 密集花丛:主色 + 点缀白
  const main = variant === 0 ? "#e8a8b8" : "#e8d488";
  const accents = ["#fffdf5", "#d0122a", "#fffdf5"];
  ctx.fillStyle = main;
  for (let i = 0; i < 26; i++)
    ctx.fillRect(2 + ((i * 11) % 44), 2 + ((i * 13) % 28), 2, 2);
  accents.forEach((c, i) => {
    ctx.fillStyle = c;
    for (let k = 0; k < 6; k++)
      ctx.fillRect(
        3 + ((i * 19 + k * 13) % 42),
        4 + ((i * 7 + k * 11) % 26),
        1,
        1
      );
  });
  return cv;
}

// ---- 许愿井(程序化;石圈 + 井水 + 双柱横杆;16x20,原点底部居中)----
export function buildWell(): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 16;
  cv.height = 20;
  const ctx = cv.getContext("2d")!;
  // 石圈
  ctx.fillStyle = "#8d8d84";
  ctx.fillRect(2, 10, 12, 8);
  ctx.fillStyle = "#6f6f66";
  ctx.fillRect(2, 10, 12, 2);
  ctx.fillRect(2, 16, 12, 2);
  // 井水
  ctx.fillStyle = "#1c2a3a";
  ctx.fillRect(4, 12, 8, 4);
  ctx.fillStyle = "#2c4258";
  ctx.fillRect(4, 12, 8, 1);
  // 双柱与横杆
  ctx.fillStyle = "#5f4126";
  ctx.fillRect(3, 2, 2, 9);
  ctx.fillRect(11, 2, 2, 9);
  ctx.fillStyle = "#7a5533";
  ctx.fillRect(1, 1, 14, 2);
  // 辘轳绳与小桶
  ctx.fillStyle = "#4a3a28";
  ctx.fillRect(7, 3, 1, 4);
  ctx.fillStyle = "#8a5a33";
  ctx.fillRect(5, 7, 5, 3);
  return cv;
}

// ---- 烟花火花与萤火虫光点(程序化;白色小块,tint 上色)----
export function buildSpark(): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 2;
  cv.height = 2;
  const ctx = cv.getContext("2d")!;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 2, 2);
  return cv;
}

// ---- 流云(程序化;半透明白块,高空缓慢漂移,两variant)----
export function buildCloud(variant: 0 | 1): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = variant === 0 ? 64 : 46;
  cv.height = variant === 0 ? 24 : 18;
  const ctx = cv.getContext("2d")!;
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  const blob = (x: number, y: number, w: number, h: number, a: number) => {
    ctx.globalAlpha = a;
    ctx.beginPath();
    ctx.ellipse(x, y, w / 2, h / 2, 0, 0, Math.PI * 2);
    ctx.fill();
  };
  if (variant === 0) {
    blob(16, 12, 30, 13, 0.2);
    blob(36, 10, 26, 11, 0.17);
    blob(50, 15, 18, 8, 0.14);
  } else {
    blob(12, 9, 22, 10, 0.2);
    blob(30, 11, 18, 8, 0.15);
  }
  ctx.globalAlpha = 1;
  return cv;
}

// ---- 飞鸟(程序化;两帧翅膀,7x5,白天高空掠过)----
export function buildBirdFrame(up: boolean): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 7;
  cv.height = 5;
  const ctx = cv.getContext("2d")!;
  ctx.fillStyle = "#2e3d33";
  const px = (x: number, y: number, w = 1, h = 1) => ctx.fillRect(x, y, w, h);
  px(3, 2, 1, 1); // 身体
  if (up) {
    px(1, 0, 2, 1); // 左翅抬起
    px(4, 0, 2, 1);
  } else {
    px(0, 3, 2, 1); // 双翅下压
    px(5, 3, 2, 1);
  }
  px(2, 1, 1, 1);
  px(4, 1, 1, 1);
  return cv;
}

// ---- 湖面鸭子(程序化;两帧划水,12x8,湖面游动)----
export function buildDuckFrame(paddle: boolean): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 12;
  cv.height = 8;
  const ctx = cv.getContext("2d")!;
  // 水波纹
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.fillRect(0, paddle ? 5 : 4, 12, 1);
  // 身体(白鸭)
  ctx.fillStyle = "#fffdf5";
  ctx.fillRect(2, paddle ? 2 : 3, 7, 3);
  ctx.fillRect(3, paddle ? 1 : 2, 5, 1);
  // 头+颈
  ctx.fillStyle = "#fffdf5";
  ctx.fillRect(8, 1, 2, 3);
  // 喙
  ctx.fillStyle = "#e8862e";
  ctx.fillRect(10, 2, 2, 1);
  // 眼
  ctx.fillStyle = "#17120e";
  ctx.fillRect(9, 2, 1, 1);
  return cv;
}

// ---- 荷叶(程序化;绿圆带缺口,湖面点缀)----
export function buildLily(): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 10;
  cv.height = 8;
  const ctx = cv.getContext("2d")!;
  ctx.fillStyle = "#5e8c61";
  ctx.beginPath();
  ctx.ellipse(5, 4, 4.6, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();
  // 缺口(楔形透出水面)
  ctx.clearRect(5, 0, 5, 3);
  ctx.fillStyle = "#6da34f";
  ctx.fillRect(3, 3, 2, 1);
  return cv;
}

// ---- 秋季落叶(程序化;4x4 橙/棕,粒子 tint 用白色底)----
export function buildLeaf(): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 4;
  cv.height = 4;
  const ctx = cv.getContext("2d")!;
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 1, 4, 2);
  ctx.fillRect(1, 0, 2, 1);
  ctx.fillRect(1, 3, 2, 1);
  ctx.fillStyle = "rgba(0,0,0,0.25)"; // 叶脉暗点(tint 前定型)
  ctx.fillRect(1, 1, 1, 1);
  return cv;
}

// ---- 湖面鱼影(程序化;深色椭圆,水下游动的钓鱼目标)----
export function buildFishShadow(): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 12;
  cv.height = 6;
  const ctx = cv.getContext("2d")!;
  ctx.fillStyle = "rgba(16,32,52,0.5)";
  ctx.beginPath();
  ctx.ellipse(5, 3, 4.4, 2.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(9, 3);
  ctx.lineTo(12, 1);
  ctx.lineTo(12, 5);
  ctx.closePath();
  ctx.fill();
  return cv;
}

// ---- 每日宝藏标记(程序化;土堆+闪光,挖掘收集)----
export function buildTreasure(): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 12;
  cv.height = 12;
  const ctx = cv.getContext("2d")!;
  // 土堆
  ctx.fillStyle = "#8a5a33";
  ctx.fillRect(2, 7, 8, 4);
  ctx.fillStyle = "#a4703f";
  ctx.fillRect(3, 6, 6, 2);
  ctx.fillStyle = "#5f4126";
  ctx.fillRect(2, 10, 8, 1);
  // 闪光十字
  ctx.fillStyle = "#f4c542";
  ctx.fillRect(5, 1, 2, 4);
  ctx.fillRect(4, 2, 4, 2);
  ctx.fillStyle = "#fff3c4";
  ctx.fillRect(5, 2, 2, 2);
  return cv;
}

// ---- 季节节令装饰(程序化;冬季雪人/春节灯笼/万圣南瓜)----
export function buildSnowman(): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 18;
  cv.height = 22;
  const ctx = cv.getContext("2d")!;
  // 身体(下大上小)
  ctx.fillStyle = "#fffdf5";
  ctx.beginPath();
  ctx.ellipse(9, 15, 7.5, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(9, 7, 5, 4.4, 0, 0, Math.PI * 2);
  ctx.fill();
  // 煤球眼 + 胡萝卜鼻
  ctx.fillStyle = "#17120e";
  ctx.fillRect(6, 6, 1, 1);
  ctx.fillRect(11, 6, 1, 1);
  ctx.fillStyle = "#e8862e";
  ctx.fillRect(8, 8, 3, 1);
  // 红围巾
  ctx.fillStyle = "#d0122a";
  ctx.fillRect(4, 11, 10, 2);
  ctx.fillRect(6, 13, 3, 2);
  // 树枝手
  ctx.fillStyle = "#5f4126";
  ctx.fillRect(0, 11, 3, 1);
  ctx.fillRect(15, 11, 3, 1);
  return cv;
}

export function buildLantern(): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 10;
  cv.height = 16;
  const ctx = cv.getContext("2d")!;
  // 挂绳
  ctx.fillStyle = "#5f4126";
  ctx.fillRect(4, 0, 2, 3);
  // 金帽
  ctx.fillStyle = "#e0b23e";
  ctx.fillRect(2, 3, 6, 1);
  // 红灯笼体(鼓形)
  ctx.fillStyle = "#d0122a";
  ctx.fillRect(1, 4, 8, 8);
  ctx.fillRect(0, 5, 10, 6);
  ctx.fillStyle = "#f04a3a";
  ctx.fillRect(3, 5, 4, 6);
  // 金底 + 流苏
  ctx.fillStyle = "#e0b23e";
  ctx.fillRect(2, 12, 6, 1);
  ctx.fillStyle = "#e0b23e";
  ctx.fillRect(4, 13, 2, 2);
  return cv;
}

export function buildPumpkin(): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = 14;
  cv.height = 11;
  const ctx = cv.getContext("2d")!;
  // 瓜瓣
  ctx.fillStyle = "#e8862e";
  ctx.fillRect(1, 3, 12, 7);
  ctx.fillRect(0, 4, 14, 5);
  ctx.fillStyle = "#d06f1e";
  ctx.fillRect(4, 3, 2, 7);
  ctx.fillRect(9, 3, 2, 7);
  // 瓜蒂
  ctx.fillStyle = "#6da34f";
  ctx.fillRect(6, 1, 2, 3);
  // 脸(万圣)
  ctx.fillStyle = "#7d3d0e";
  ctx.fillRect(3, 5, 2, 2);
  ctx.fillRect(9, 5, 2, 2);
  ctx.fillRect(5, 7, 4, 1);
  ctx.fillRect(4, 8, 1, 1);
  ctx.fillRect(9, 8, 1, 1);
  return cv;
}
