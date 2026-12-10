// 小镇世界数据：程序化生成地面与碰撞，建筑/装饰/NPC 全部数据驱动。
// 坐标一律为 tile 格；像素坐标在场景里 × TILE。
// 建筑为 Serene Village 成品房屋 sprite（scripts/extract-town-sv.mjs 裁切），
// 散件为 SV 图块，史莱姆与室内为程序化生成，
// 动物为 CraftPix 免费包（scripts/extract-town-craftpix.mjs 裁切缩半）。

import type { CritterSp } from "./assets";

export const WORLD_W = 64;
export const WORLD_H = 40;

export interface BuildingDef {
  id: string;
  name: string;
  blurb: string;
  link?: { label: string; href: string };
  tx: number; // 左上
  ty: number;
  w: number; // 占格（含屋顶）
  h: number;
  house: string; // SV 房屋纹理键
  interior: InteriorDef;
}

// ⚠️ 摆放家具时勿占用「门柱列」(w>>1) 的 y=2..4 行——那是出门通道,
// 堵住会导致进屋后无法退出(v5 实际踩坑)。
// furn-* = MC Home 免费包裁切件(public/town/furn/,16px 原生);
// w = 占格宽(多格家具碰撞/交互锚/渲染都按整段计),flat = 平铺装饰
// (不挡路不交互,压在地板层)。
export type FurnImg =
  | "crate"
  | "barrel"
  | "bookshelf"
  | "workbench"
  | "counter"
  | "stove"
  | "bed"
  | "mailrack"
  | "table"
  | "furn-bookcase"
  | "furn-kitchen"
  | "furn-cabinet"
  | "furn-bed"
  | "furn-desk"
  | "furn-round"
  | "furn-alchemy"
  | "furn-shelf"
  | "furn-rug";

// 家具/道具挂载的联动动作:场景按 E 时 emit EV.list,HUD 用 town-data 解析渲染。
// 无 act 的家具保持「看看这个」读一句文案的旧行为。
export type FurnAct =
  | "archive" // 书架归档(书屋 bookshelf,按数组顺序对应 shelves[i])
  | "projects" // 工坊项目卡
  | "annual" // 邮局年报 + RSS
  | "about" // 小屋 about/社交出口
  | "guestbook"; // 邮局留言簿(第四批接线)

export interface InteriorDef {
  w: number;
  h: number;
  furniture: {
    img: FurnImg;
    x: number;
    y: number;
    act?: FurnAct;
    w?: number; // 占格宽(默认 1)
    flat?: boolean; // 平铺装饰:不挡路、不进交互候选
  }[];
  motto: string; // 室内墙上格言(进门自动显示于面板副语)
  npc?: { name: string; sheet: string; text: string };
  diary?: { x: number; y: number }; // 日记本所在格(走近可翻,内容取自最新文章)
}

export interface PropDef {
  image?: string; // 独立纹理 key（sv-* / gen-*）
  sheet?: string; // 精灵表 key（篝火）
  anim?: string; // 挂载动画（campfire）
  tx: number;
  ty: number;
  cols?: number;
  rows?: number;
  solid?: boolean;
  solidAuto?: boolean; // 逐格读纹理自动标碰撞(蓝色=水,sv-lake 专用)
  center?: boolean; // 小件在格内居中
  groundLevel?: boolean; // 平铺在地面层(水洼/土丘等,不挡路不遮挡实体)
}

export interface NpcDef {
  name: string;
  sheet: string; // 村民精灵表 key（char-<name>）
  tx: number;
  ty: number;
  lines: string[];
  nightLines?: string[]; // 夜间(游戏时段 0.42-0.78)优先说的台词
}

// 室内家具「可看」文案(按 E 读一句;带 act 的家具出面板不走这里)
export const FURN_LOOKS: Record<FurnImg, string> = {
  crate: "箱子没上锁，装的都是零碎。",
  barrel: "敲一敲，咚咚响，是空的。",
  bookshelf: "书脊排得整整齐齐，最新一本还没归位。",
  workbench: "台钳夹着半成品，刨花还没来得及扫。",
  counter: "柜面擦得发亮，今天还没开张。",
  stove: "炉火温着，锅里的汤在咕嘟。",
  bed: "被子叠得方方正正，枕头有太阳的味道。",
  mailrack: "几个格子空着，信在路上。",
  table: "桌上放着一瓶没盖盖的墨水。",
  "furn-bookcase": "书脊排得整整齐齐，最新一本还没归位。",
  "furn-kitchen": "锅碗瓢盆挂了一墙，汤勺还在滴水。",
  "furn-cabinet": "柜门推得紧紧的，信件都分好了类。",
  "furn-bed": "被子叠得方方正正，枕头有太阳的味道。",
  "furn-desk": "台钳夹着半成品，刨花还没来得及扫。",
  "furn-round": "圆桌上煨着茶壶，杯子倒扣着晾。",
  "furn-alchemy": "瓶瓶罐罐排成一排，标签都是手写的。",
  "furn-shelf": "瓶瓶罐罐摆了一排，毛巾晾在架上。",
  "furn-rug": "地毯织得厚实，踩上去软软的。",
};

// 稳定伪随机（同一种子每次生成同一张镇子）
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (seed >>> 14)) >>> 0) / 4294967296;
  };
}

export const buildings: BuildingDef[] = [
  {
    id: "blog",
    name: "书屋",
    blurb: "镇上最安静的地方，架子上全是写给以后翻看的文字。",
    link: { label: "去读文章", href: "/blog" },
    tx: 8,
    ty: 7,
    w: 4,
    h: 3,
    house: "sv-house-blog",
    interior: {
      w: 13,
      h: 9,
      motto: "写作是把记忆存进镇子的档案室。",
      diary: { x: 11, y: 3 },
      furniture: [
        // 六面书架 = shelves[0..5](最近 5 个年份 + 「更早」),按数组顺序对应
        { img: "furn-bookcase", x: 0, y: 2, w: 2, act: "archive" },
        { img: "furn-bookcase", x: 2, y: 2, w: 2, act: "archive" },
        { img: "furn-bookcase", x: 4, y: 2, w: 2, act: "archive" },
        { img: "furn-bookcase", x: 7, y: 2, w: 2, act: "archive" },
        { img: "furn-bookcase", x: 9, y: 2, w: 2, act: "archive" },
        { img: "furn-bookcase", x: 11, y: 2, w: 2, act: "archive" },
        { img: "furn-round", x: 4, y: 5, w: 2 },
        { img: "crate", x: 11, y: 6 },
      ],
    },
  },
  {
    id: "projects",
    name: "工坊",
    blurb: "锯木声不停的地方，桌上摆着做到一半的各式玩意儿。",
    link: { label: "去看项目", href: "/projects" },
    tx: 47,
    ty: 6,
    w: 4,
    h: 3,
    house: "sv-house-projects",
    interior: {
      w: 13,
      h: 9,
      motto: "慢工出细活，做一件是一件。",
      furniture: [
        { img: "furn-desk", x: 1, y: 2, w: 2, act: "projects" },
        { img: "furn-desk", x: 4, y: 2, w: 2, act: "projects" },
        { img: "furn-alchemy", x: 8, y: 2, w: 2 },
        { img: "crate", x: 11, y: 2 },
        { img: "barrel", x: 11, y: 4 },
        { img: "furn-round", x: 9, y: 5, w: 2 },
      ],
    },
  },
  {
    id: "about",
    name: "邮局",
    blurb: "全镇的信都从这里进出，也收寄站长的自我介绍。",
    link: { label: "认识站长", href: "/about" },
    tx: 28,
    ty: 27,
    w: 3,
    h: 3,
    house: "sv-house-about",
    interior: {
      w: 13,
      h: 9,
      motto: "每一封信都会到，只是有的走得慢。",
      furniture: [
        // 高柜 59px 偏高,放 y=3 让它完整立在墙边(顶部不被墙带截断)
        { img: "furn-cabinet", x: 2, y: 3, w: 3, act: "annual" },
        { img: "furn-desk", x: 8, y: 2, w: 2, act: "guestbook" },
        { img: "barrel", x: 11, y: 3 },
      ],
    },
  },
  {
    id: "cafe",
    name: "咖啡馆",
    blurb: "铲子和水壶靠在门口，老板守着炉子，也收故事。",
    tx: 44,
    ty: 26,
    w: 6,
    h: 4,
    house: "sv-house-cafe",
    interior: {
      w: 13,
      h: 9,
      motto: "今日特供：烤胡萝卜浓汤。",
      furniture: [
        { img: "furn-kitchen", x: 2, y: 2, w: 3 },
        { img: "furn-rug", x: 7, y: 6, w: 3, flat: true },
        { img: "furn-round", x: 8, y: 5, w: 2 },
        { img: "barrel", x: 11, y: 2 },
      ],
      npc: {
        name: "老板阿历克斯",
        sheet: "alex",
        text: "炉上煨着汤，坐一会儿再走。",
      },
    },
  },
  {
    id: "home",
    name: "小屋",
    blurb: "站长的小屋。炉子上的水总是温着的。",
    tx: 7,
    ty: 27,
    w: 4,
    h: 3,
    house: "sv-house-home",
    interior: {
      w: 11,
      h: 8,
      motto: "欢迎回家。炉上有热水，床随你躺。",
      furniture: [
        { img: "furn-shelf", x: 0, y: 2, w: 2 },
        { img: "furn-bed", x: 2, y: 3, w: 2, act: "about" },
        { img: "stove", x: 8, y: 2 },
        { img: "furn-round", x: 6, y: 4, w: 2 },
        { img: "crate", x: 8, y: 5 },
      ],
    },
  },
];

// 广场北缘标签图腾的位置(最多 4 根,内容由构建期 tags 数据决定,
// 场景里按下标对应 townData().tags[i];没排到的图腾保持无字状态)
export const TOTEM_SPOTS: [number, number][] = [
  [25, 16],
  [27, 16],
  [35, 16],
  [37, 16],
];
// 搜索水晶球(广场西侧)
export const ORB_SPOT = { tx: 26, ty: 22 };
// 镇口黑板(每日一句,构建期从文章里按日期抽一句)
export const BOARD_SPOT = { tx: 33, ty: 17 };
// 许愿井(广场东侧)
export const WELL_SPOT = { tx: 36, ty: 20 };
// 萤火虫出没的角落(收集彩蛋,详见 scenes.ts 的蛋文案)
export const FIREFLY_SPOTS: [number, number][] = [
  [8, 11],
  [54, 32],
  [2, 24],
  [61, 8],
  [16, 33],
  [38, 5],
];
// 湖心岛东岸栈桥的钓鱼点(像素坐标,场景按距离出「钓鱼」交互)
export const LAKE_FISH_SPOT = { x: 178, y: 556 };
// 每日宝藏候选挖掘点(日期哈希每天取一处;全部在 buildProps 占位,
// 随机树/花不会落在上面)
export const TREASURE_SPOTS: [number, number][] = [
  [23, 14],
  [41, 18],
  [45, 23],
  [56, 25],
  [22, 25],
  [39, 13],
  [18, 18],
  [52, 22],
  [22, 34],
  [44, 30],
];
// 蘑菇丛采集点(每日可采;交替红/白两丛;buildProps 占位)
export const MUSHROOM_SPOTS: [number, number][] = [
  [12, 13],
  [19, 18],
  [23, 31],
  [38, 9],
  [58, 15],
  [50, 33],
  [6, 26],
];
// 雨天水洼点(仅雨中/雨后出现;铺在路上和草地上,可踩不挡路)。
// 手工挑的格:横街路面上 3 个(踩水观感)、广场 2 个、草地 4 个,
// 全部避开门前格/交互点/宝藏点(与 buildProps 占位规则同源)。
export const PUDDLE_SPOTS: [number, number][] = [
  [15, 20], // 横街西段
  [48, 21], // 横街东段
  [22, 20], // 横街中段
  [27, 24], // 广场西南
  [33, 18], // 广场北(黑板旁)
  [9, 25], // 西南草地
  [43, 12], // 东北草地
  [17, 31], // 南部草地
  [55, 20], // 东部草地
];
// 高地土丘(草地上微微隆起的小丘;底行挡路,顶行可走)。
// 占 2x2 格,已核对避开:建筑占格/门前小径/广场/湖心岛/树丛/宝藏与蘑菇点。
export const MOUND_SPOTS: [number, number][] = [
  [13, 8], // 书屋东侧草地
  [52, 26], // 东南草场北缘
  [56, 7], // 东北角
  [5, 30], // 西南角(湖心岛西侧)
];
// 小池塘(2x3 格水面,填在南侧空草地,与湖心岛呼应;逐格自动碰撞同 sv-lake)
export const POND_SPOT = { tx: 40, ty: 33, cols: 2, rows: 3 };
// 花田(3x2 格密集花丛点缀,纯装饰不挡路;确定性摆放)
export const FLOWER_FIELD_SPOTS: [number, number][] = [
  [21, 10], // 书屋西侧
  [51, 17], // 工坊南侧
];

// 门格：底行中央；玩家踩门前格（自动）或按 E 进入
export function doorOf(b: BuildingDef) {
  return { x: b.tx + Math.floor(b.w / 2), y: b.ty + b.h - 1 };
}

// 建筑实体墙（底部约 40% 高度不可穿）
export function solidRowsOf(b: BuildingDef) {
  return Math.max(1, Math.round(b.h * 0.4));
}

// ---- 地面生成 ----
export const enum Ground {
  GRASS = 0,
  DIRT = 1,
}

export function buildGround(): Uint8Array {
  const g = new Uint8Array(WORLD_W * WORLD_H);
  const set = (x: number, y: number, v: number) => {
    if (x >= 0 && y >= 0 && x < WORLD_W && y < WORLD_H) g[y * WORLD_W + x] = v;
  };
  // 主路：横街 y 20-21，竖街 x 30-31
  for (let x = 1; x < WORLD_W - 1; x++) {
    set(x, 20, Ground.DIRT);
    set(x, 21, Ground.DIRT);
  }
  for (let y = 2; y < WORLD_H - 2; y++) {
    set(30, y, Ground.DIRT);
    set(31, y, Ground.DIRT);
  }
  // 中央广场
  for (let y = 16; y <= 25; y++)
    for (let x = 25; x <= 37; x++) set(x, y, Ground.DIRT);
  // 建筑门前小径:2 格宽(与房屋 sprite 底部门阶同宽),北屋一路铺到横街,
  // 南屋铺两行门阶垫
  for (const b of buildings) {
    const colA = Math.floor(b.tx + b.w / 2 - 0.5);
    const top = b.ty + b.h;
    if (top < 20) {
      for (let y = top; y <= 19; y++) {
        set(colA, y, Ground.DIRT);
        set(colA + 1, y, Ground.DIRT);
      }
    } else {
      set(colA, top, Ground.DIRT);
      set(colA + 1, top, Ground.DIRT);
      set(colA, top + 1, Ground.DIRT);
      set(colA + 1, top + 1, Ground.DIRT);
    }
  }
  return g;
}

// ---- 装饰与碰撞 ----
export function buildProps(): PropDef[] {
  const props: PropDef[] = [];
  const rnd = mulberry32(67556832);
  const taken = new Set<string>();
  const occupy = (x: number, y: number, w: number, h: number) => {
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) taken.add(`${x + i},${y + j}`);
  };
  for (const b of buildings) occupy(b.tx, b.ty, b.w, b.h);
  // 每日宝藏候选点占位(随机树/花不落点上)
  for (const [tx, ty] of TREASURE_SPOTS) occupy(tx, ty, 1, 1);
  // 蘑菇丛占位
  for (const [mx, my] of MUSHROOM_SPOTS) occupy(mx, my, 1, 1);
  // 土丘占位(2x2)
  for (const [hx, hy] of MOUND_SPOTS) occupy(hx, hy, 2, 2);
  // 池塘占位
  occupy(POND_SPOT.tx, POND_SPOT.ty, POND_SPOT.cols, POND_SPOT.rows);
  // 花田占位(3x2)
  for (const [fx, fy] of FLOWER_FIELD_SPOTS) occupy(fx, fy, 3, 2);
  for (let x = 0; x < WORLD_W; x++) {
    taken.add(`${x},20`);
    taken.add(`${x},21`);
  }
  for (let y = 0; y < WORLD_H; y++) {
    taken.add(`30,${y}`);
    taken.add(`31,${y}`);
  }
  for (let y = 16; y <= 25; y++)
    for (let x = 25; x <= 37; x++) taken.add(`${x},${y}`);
  // 通路缓冲带
  for (let y = 19; y <= 22; y++)
    for (let x = 1; x < WORLD_W - 1; x++) taken.add(`${x},${y}`);
  for (let x = 29; x <= 32; x++)
    for (let y = 2; y <= WORLD_H - 3; y++) taken.add(`${x},${y}`);
  for (const b of buildings) {
    const d = doorOf(b);
    for (let y = d.y + 1; y <= d.y + 5; y++)
      for (let x = d.x - 1; x <= d.x + 1; x++) taken.add(`${x},${y}`);
  }

  const free = (x: number, y: number) =>
    x >= 1 &&
    y >= 1 &&
    x < WORLD_W - 1 &&
    y < WORLD_H - 1 &&
    !taken.has(`${x},${y}`);

  // 三种树轮换(各自占格不同,见 assets/world 定义)
  const TREES = [
    { image: "sv-tree-teal", cols: 2, rows: 3 },
    { image: "sv-tree-dark", cols: 2, rows: 3 },
    { image: "sv-tree-round", cols: 2, rows: 2 },
  ];
  const tree = (x: number, y: number) => {
    const t = TREES[(rnd() * TREES.length) | 0];
    props.push({
      image: t.image,
      tx: x,
      ty: y,
      cols: t.cols,
      rows: t.rows,
      solid: true,
    });
    occupy(x, y, t.cols, t.rows);
  };

  // 边界树（碰撞底行）。树 sprite 高 38px、占 3 行：侧列行距必须 ≥3 行，
  // 且与顶/底行（y=0 / WORLD_H-3）同列错开，否则上下树的树冠会盖住上行树干，
  // 看起来像被截断（v5 踩坑，见 town README）。
  for (let x = 0; x < WORLD_W; x += 2) {
    for (const y of [0, WORLD_H - 3]) {
      if (rnd() < 0.8) tree(x, y);
    }
  }
  for (let y = 3; y <= WORLD_H - 6; y += 3) {
    for (const x of [0, WORLD_W - 2]) {
      if (rnd() < 0.8) tree(x, y);
    }
  }
  // 树丛(SV 设计好的四棵连体整体装饰)
  props.push({
    image: "sv-grove",
    tx: 3,
    ty: 11,
    cols: 5,
    rows: 3,
    solid: true,
  });
  props.push({
    image: "sv-grove",
    tx: 52,
    ty: 31,
    cols: 5,
    rows: 3,
    solid: true,
  });
  // 湖心岛(南面):水面逐格自动碰撞,东岸木栈桥为钓鱼点(LAKE_FISH_SPOT)
  props.push({
    image: "sv-lake",
    tx: 2,
    ty: 32,
    cols: 14,
    rows: 5,
    solidAuto: true,
  });
  // 南侧小池塘:与湖心岛同款逐格水面自动碰撞(场景读纹理标蓝)
  props.push({
    image: "gen-pond",
    tx: POND_SPOT.tx,
    ty: POND_SPOT.ty,
    cols: POND_SPOT.cols,
    rows: POND_SPOT.rows,
    solidAuto: true,
  });
  // 高地土丘:草地隆起小丘(底行挡路,顶可走树)
  MOUND_SPOTS.forEach(([hx, hy], i) => {
    props.push({
      image: i % 2 === 0 ? "gen-mound0" : "gen-mound1",
      tx: hx,
      ty: hy,
      cols: 2,
      rows: 2,
      solid: true,
    });
  });
  // 花田:密集花丛(纯装饰平铺,不挡路)
  FLOWER_FIELD_SPOTS.forEach(([fx, fy], i) => {
    props.push({
      image: i % 2 === 0 ? "gen-flowerfield0" : "gen-flowerfield1",
      tx: fx,
      ty: fy,
      cols: 3,
      rows: 2,
      center: true,
      groundLevel: true,
    });
  });
  // 蘑菇丛(每日采集)
  MUSHROOM_SPOTS.forEach(([mx, my], i) => {
    props.push({
      image: i % 2 === 0 ? "sv-mush-red" : "sv-mush-white",
      tx: mx,
      ty: my,
      center: true,
    });
  });
  // 内部散树/花/石（树占 2×3 格，检查须覆盖全部占格，否则同排树会水平重叠）
  const FLOWERS = ["sv-flower-pink", "sv-flower-yellow", "sv-flower-white"];
  const ROCKS = ["sv-rock-small", "sv-rock-big"];
  const fits2x3 = (x: number, y: number) =>
    free(x, y) &&
    free(x + 1, y) &&
    free(x, y + 1) &&
    free(x + 1, y + 1) &&
    free(x, y + 2) &&
    free(x + 1, y + 2);
  for (let i = 0; i < 150; i++) {
    const x = 1 + ((rnd() * (WORLD_W - 3)) | 0);
    const y = 1 + ((rnd() * (WORLD_H - 4)) | 0);
    if (!fits2x3(x, y)) continue;
    const r = rnd();
    if (r < 0.45) {
      tree(x, y);
    } else if (r < 0.75) {
      props.push({
        image: FLOWERS[(rnd() * 3) | 0],
        tx: x,
        ty: y,
        center: true,
      });
      occupy(x, y, 1, 1);
    } else {
      const key = ROCKS[(rnd() * 3) | 0];
      const big = key !== "sv-rock-small";
      props.push({ image: key, tx: x, ty: y, solid: true, center: true });
      occupy(x, y, big ? 2 : 1, big ? 2 : 1);
    }
  }
  // 广场告示牌（木牌+石堆）、路标、篝火与围栏点缀
  props.push({
    image: "sv-sign-board",
    tx: 33,
    ty: 17,
    solid: true,
    center: true,
  });
  props.push({
    sheet: "sv-campfire",
    anim: "campfire",
    tx: 34,
    ty: 23,
    solid: true,
  });
  props.push({
    image: "sv-sign-arrow",
    tx: 27,
    ty: 23,
    solid: true,
    center: true,
  });
  props.push({
    image: "sv-sign-post",
    tx: 36,
    ty: 17,
    solid: true,
    center: true,
  });
  // 广场路标
  props.push({
    image: "sv-sign-board",
    tx: 25,
    ty: 22,
    solid: true,
    center: true,
  });
  // 路灯:沿横街与竖街布置(夜间由场景点亮光晕)
  for (const [lx, ly] of [
    [12, 19],
    [42, 19],
    [52, 19],
    [29, 14],
    [29, 33],
    [26, 16],
    [36, 25],
  ]) {
    props.push({
      image: "gen-lamp",
      tx: lx,
      ty: ly,
      solid: true,
      center: true,
    });
  }
  // 搜索水晶球与标签图腾(广场上,内容按构建期数据在场景里挂接)
  props.push({
    image: "gen-orb",
    tx: ORB_SPOT.tx,
    ty: ORB_SPOT.ty,
    solid: true,
    center: true,
  });
  occupy(ORB_SPOT.tx, ORB_SPOT.ty, 1, 1);
  for (const [tx, ty] of TOTEM_SPOTS) {
    props.push({
      image: "gen-totem",
      tx,
      ty,
      solid: true,
      center: true,
    });
    occupy(tx, ty, 1, 1);
  }
  // 许愿井(广场东侧):按 E 许愿,井里回荡一篇旧文的书名
  props.push({
    image: "gen-well",
    tx: WELL_SPOT.tx,
    ty: WELL_SPOT.ty,
    solid: true,
    center: true,
  });
  occupy(WELL_SPOT.tx, WELL_SPOT.ty, 1, 1);
  // 岩石点缀
  props.push({
    image: "sv-rock-big",
    tx: 22,
    ty: 17,
    solid: true,
    center: true,
  });
  props.push({
    image: "sv-rock-big",
    tx: 40,
    ty: 22,
    solid: true,
    center: true,
  });
  props.push({
    image: "sv-rock-small",
    tx: 17,
    ty: 24,
    solid: true,
    center: true,
  });
  // 花草点缀
  for (let i = 0; i < 60; i++) {
    const x = 1 + ((rnd() * (WORLD_W - 2)) | 0);
    const y = 1 + ((rnd() * (WORLD_H - 2)) | 0);
    if (!free(x, y)) continue;
    props.push({
      image: FLOWERS[(rnd() * 3) | 0],
      tx: x,
      ty: y,
      center: true,
    });
  }
  return props;
}

export const npcDefs: NpcDef[] = [
  {
    name: "镇长艾米莉",
    sheet: "amelia",
    tx: 33,
    ty: 22,
    lines: [
      "欢迎来到小圆镇！这镇子就是站长的博客。",
      "书屋在东北，工坊在西北，邮局在路口。",
      "广场的篝火是入夜才点的，白天凑近看看也行。",
    ],
    nightLines: [
      "夜里镇子安静下来，篝火别扑灭呀。",
      "灯柱下的光圈是留给晚归人的。",
    ],
  },
  {
    name: "花匠波波",
    sheet: "bob",
    tx: 13,
    ty: 15,
    lines: [
      "书屋今早刚开张，架子还热乎着。",
      "路口的野花开得正好，随便看。",
      "西南边那片树丛是新栽的，再等等就成荫了。",
    ],
    nightLines: ["天黑了就早些回，小屋的炉子总温着。"],
  },
  {
    name: "邮差亚当",
    sheet: "adam",
    tx: 44,
    ty: 13,
    lines: [
      "工坊那小子又熬了个通宵。",
      "邮局的信，风里雨里都会送到。",
      "今天有几封挂号信，都盖了戳。",
    ],
    nightLines: ["夜里赶路小心，路灯只照到路口。"],
  },
];

// ---- 动物(CraftPix 免费包):野生动物散在林缘,牧场动物圈在东南树丛旁 ----
// 场景里做 NPC 式随机游走(纯氛围,不参与交互/对话/碰撞);
// tx/ty = 安家格,须为开阔草地;radius = 游走半径 px(默认 40)。
export interface CritterDef {
  sp: CritterSp;
  tx: number;
  ty: number;
  radius?: number;
}

export const critterDefs: CritterDef[] = [
  // 野生动物
  { sp: "hare", tx: 14, ty: 14 },
  { sp: "hare", tx: 20, ty: 30 },
  { sp: "fox", tx: 45, ty: 33 },
  { sp: "deer", tx: 50, ty: 12, radius: 64 },
  { sp: "deer", tx: 22, ty: 5, radius: 64 },
  // 东南树丛旁的草场
  { sp: "sheep", tx: 51, ty: 35 },
  { sp: "sheep", tx: 55, ty: 35 },
  { sp: "piglet", tx: 53, ty: 34 },
  { sp: "rooster", tx: 57, ty: 33 },
  { sp: "turkey", tx: 56, ty: 33 },
  { sp: "bull", tx: 53, ty: 36, radius: 56 },
  // 西南林缘(野猪)与西北树丛下(松鸡)
  { sp: "boar", tx: 19, ty: 35 },
  { sp: "grouse", tx: 6, ty: 15 },
];
