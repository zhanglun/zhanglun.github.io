# /town 像素小镇 — 开发上下文

本文档记录 /town 的定位、技术决策、素材来源、调试经验与已知边界，供后续迭代参考。

## 概述

**定位（2026-10-25 起为「博客的小镇形态」，10-31 完成素材与体验重构，
11-02 四批联动/交互/活性/彩蛋扩展后成为完整的游戏版阅读面）**：不是游戏。
镇子即站点地图：四向行走、踩格自动进门、五栋可进建筑
（书屋/工坊/邮局/咖啡馆/小屋，分别串联 /blog、/projects、/about）、
人形村民对话、跟随小史莱姆、日夜循环。
桌面键盘 + 移动端虚拟键 + 手柄三种输入。
昼夜系统:自动 150s 循环(初始相位按访客本地时间)/真实时钟/强制昼/夜四档
(HUD「昼夜」按钮循环切换,持久化 town-daycycle);
夜幕降临时路灯光晕点亮、NPC 说夜间专属台词。
村民游走:在 home 半径内随机走动(walk 动画 4 向各 6 帧);
动物(2026-11-02):野生动物(兔/狐/鹿)散在林缘、牧场动物(羊/猪/公鸡)
圈在东南树丛旁,NPC 式随机游走纯氛围,无作息不参与交互;
**作息**:入夜或下雨径直走回出生点淡出进屋(雨天镇长也回),天亮雨停复出。
天气:四级来源 `?weather=` 强制 > HUD 右上角手动选择(循环 实况/晴/雨/雪,
持久化 town-weather)> 实况(IP 定位 ipapi.co→ipwho.is 兜底 → 天气经自家
`/api/weather` Vercel Function 代理 Open-Meteo 并 10 分钟缓存,本地 dev
回退直连;全程无 key 无授权弹窗,静默失败,sessionStorage 会话内复用)>
日期哈希兜底(冬 45% 雪、其余月 22% 雨,确定性:同一天全站一致);
雨雪粒子铺满相机可视区,雨声/村民回屋等随源自动收敛。
**雨天渐变(2026-12-10)**:雨势 rainAmount 0-1 每帧逼近(≈2s 过渡),
驱动五件事——雨粒子 emitter alpha 渐入渐出、雨色罩(0x4a5a6e × 0.16)
压灰蒙湿气、湿地面层(wetRt:同布局重绘 buildWetVariants 暗色变体,
alpha 封顶 0.55)、水洼(gen-puddle 两帧涟漪,PUDDLE_SPOTS 数据驱动
9 处,雨势 0.45 起按序错峰淡入,模拟积水过程)、雨声音量
setTargetAtTime 渐入渐出(≈1.4s,不再瞬间有声/戛然而止)。
地形点缀(2026-12-10):高地土丘(gen-mound 2x2 草丘,底行挡路顶行可走,
MOUND_SPOTS×4)、南侧小池塘(gen-pond 2x3,solidAuto 逐格水面碰撞,
与湖心岛同款)、花田(gen-flowerfield 3x2 密集花丛,groundLevel 平铺
不挡路,FLOWER_FIELD_SPOTS×2);PropDef 新增 groundLevel 字段
(压地面层、实体之下)。
书屋日记:可翻的最新文章日记本(构建期注入,「去读这篇」跳原文)。
**归档进镇**:书屋六排书架 = 最近 5 个年份 + 「更早」(全部文章可翻)、
广场标签图腾(高频标签×4)、搜索水晶球(客户端 Fuse 检索标题与标签)、
工坊项目卡、邮局年报信、小屋床头照片。
氛围与玩具:每日一句黑板(按日期从文章确定性抽取)、村民 30% 概率口播
最新文章、7 天内有新文时书屋门头「有新篇」气泡、环境音(昼鸟鸣/夜虫鸣/
雨天雨声,随昼夜天气切换)、6 只可收集萤火虫(彩蛋文案 + 捉满放烟花;
夜间出没,入夜淡入、天亮淡出,绕巢随机游走+呼吸闪烁)、
许愿井(随机回荡旧文书名)、P 键拍照模式(快照拼像框下载)、
新年头三天/`?fireworks=1` 自动烟花、邮局留言簿(构建期数据 + GitHub issue 入口)。
湖心岛(2026-11-03):南面 SV 湖泊整块地形(草岸封盖+草岛+东岸木栈桥),
栈桥按 E 钓鱼——时机小游戏:甩竿后随机 2.2-4.8s 咬钩(bite 提示 950ms
窗口,前 420ms 拉竿=完美判定,稀有概率翻倍),走远脱竿;鱼种图鉴 9 种
(破木靴/鲫鱼/小白条/泥鳅/湖虾/螃蟹/蓝鳃太阳鱼/湖心大青鱼/金色锦鲤),
图鉴计数持久化 town-fishdex;鱼影绕湖游动作视觉目标;每日宝藏(日期哈希
从 10 个候选点选一处,按 E 挖开——挖出物从旧文章取词做「旧书签」,
计数持久化 town-daily,挖过隐没次日换点);镇长每日心愿(四类轮换:
鱼/宝藏/萤火虫/聊天,镇长对话报心愿,完成后致谢,持久化 town-wish)。
天空:流云半透明白块缓慢漂移、白天飞鸟成群掠过(程序化,夜间不出)。
烟囱炊烟:小屋烟囱粒子灰白小团上升消散。
小镇手册:HUD 📖 按钮 / L 键,汇总今日心愿/钓鱼图鉴(9 种)/鱼总数/
萤火虫进度/今日宝藏,条目样式走 :global()(JS 生成节点)。
移动端:dpad 48px+A 键 62px+底部 safe-area。
音效新增:甩竿入水/咬钩提示/挖掘/收藏铃声(Web Audio 程序化)。
加载:页面打开即后台拉起 Phaser,开场屏全程显示像素进度条
(town:loadprogress 事件驱动,5% 一档),就绪后按钮变「进入小镇」,
点击即进不再二次等待。
程序化音效:脚步/开关门/篝火噼啪(Web Audio 合成,零素材),
默认静音,HUD 🔇/🔊 开关(持久化 town-sound)。

**已移除**：任务与经济、能量、开垦/播种/浇水、收获、砍树、
localStorage 存档、工具栏与相关 HUD（早期从 pixel.xyz 逆向带来的玩法层，
与「博客的小镇形态」定位不符）。砍树残留树桩、`mystic-objects` 引用等
一并清理；`state.ts` 收敛为纯事件总线。
（萤火虫收集的 localStorage 只存「捉没捉过」的 id 集合，是化妆品不是资产，
与当年移除的存档系统性质不同。）

## 技术栈与架构

- **Phaser 3.90**（唯一运行时依赖，仅 /town 页面加载）
- **素材（2026-10-25 v5 起）**：
  - 世界图块/建筑：**Serene Village revamped**（LimeZu，**CC-BY 4.0**），
    `scripts/extract-town-sv.mjs` 按连通域包围盒从原 tileset 裁切成独立 PNG
  - 村民：**Modern Interiors Free**（LimeZu，免费版仅非商业）人形 idle 动画
  - 动物（2026-11-02）：**CraftPix 免费包**野生动物（兔/狐/鹿/野猪/黑松鸡）+
    牧场动物（羊/猪/公鸡/火鸡/牛），`scripts/extract-town-craftpix.mjs`
    把 32px 帧缩半回 16px（牛 64px 帧缩半回 32px）；数据驱动
    （`world.ts critterDefs`），NPC 式随机游走、纯氛围
  - 室内家具（2026-11-02）：CraftPix **MC Home** 免费包 9 件（书架/厨房
    置物架/高柜/床/台钳工作台/圆桌/炼金台/洗漱角/地毯），16px 原生直裁；
    家具支持 `w`（多格占位）与 `flat`（平铺装饰不挡路）字段
  - HUD 纸面容器：CraftPix **Basic Pixel Art UI** 素面面板 48x40 作
    border-image 九宫格（`TownGame.astro` 羊皮纸规则）
  - 史莱姆（玩家/宠物）：本站原创，`scripts/make-slime.mjs` 程序化绘制
  - 室内墙面/木地板：运行时程序化生成（`buildIndoorVariants`）
- **模块**：
  - `game/assets.ts` — 素材清单与索引（含地面/室内/程序化道具纹理生成器）
  - `game/world.ts` — 地图/建筑/装饰/NPC 数据驱动定义（`buildGround`/`buildProps`，
    含水晶球/图腾/黑板/许愿井/萤火虫坐标常量）
  - `game/state.ts` — 类型化事件总线（场景 ↔ HUD 单向通信）
  - `game/towndata.ts` — 场景侧构建期数据解析（读 `#town-data` DOM 注入）
  - `game/scenes.ts` — WorldScene/InteriorScene（地面 RenderTexture、
    SV 成品房屋 sprite 居中绘制、碰撞网格、日夜、天气、村民作息、
    转场、调试边框）
  - `game/audio.ts` — Web Audio 音效引擎（含环境音层：鸟鸣/虫鸣/雨声）
- **渲染要点**：内部分辨率 + 整数倍 zoom、相机跟随取整防抖、
  树冠半透明（玩家被遮挡时树变 55% 透明）、debug 边框（`?debug=1` 或
  **Shift+D**（2026-12-10 起;裸 D 是移动键会误触,已禁用）：
  红=碰撞格、绿=树、黄=建筑、白=玩家碰撞盒）

### DOM HUD 文字清晰守则（2026-12-10,像素字体发糊三根因）

Fusion Pixel 是 12px 网格设计的点阵字体,以下三条任一不满足就发虚出灰边:

1. **字号必须是 12 的整数倍**(12/24px,最大实测 24;16/13/13.5/14/17/18px
   全部产生次像素抗锯齿)。全站 HUD 字号已归一,新样式照抄。
2. **禁合成粗体**:`.px` 已设 `font-synthesis: none`(ara.css);SVG/内联
   `font-weight:700` 会触发算法加粗把像素边涂糊,层级靠颜色与字号区分
   (地图文字已改 400)。
3. **居中不用 `translateX(-50%)`**:奇数宽元素会落在 x.5 半像素上整行发糊。
   用 `left:0;right:0;width:fit-content;margin:0 auto` 替代
   (提示条/对话框/引导条已改)。

另:`image-rendering: pixelated` 只作用于图片/CSS 边框图,对文字无效,
文字锐度完全由上面三条决定。
- **路径与门牌（2026-10-28）**：道路为程序化方齿草缘贴片
  （`buildPathTiles`，16 种邻接组合，泥色取自 sv-dirt）；门径 2 格宽，
  与房屋 sprite 底部门阶对齐；每栋建筑门口立程序化门牌
  （`buildNameplate`），走近按 E 出面板（定位介绍 + 前往链接）；
  室内家具差异化（`buildFurniture`：书架/工作台/柜台/炉子/床/信件架），
  进门自动弹屋主格言。

## 与博客的联动

小镇是博客的阅读面之一,联动通过**构建期注入**实现(无运行时 API 依赖):

```
src/pages/town.astro       getCollection → getSortedPosts → buildTownData(全部文章/
                           项目/年报/每日一句/最新一篇,utils/townData.ts)
  └─ <TownGame townData /> 序列化为 props
      └─ <script type="application/json" id="town-data">   注入 DOM
          ├─ TownGame HUD 脚本   JSON.parse → 日记/列表面板/搜索/留言簿渲染
          └─ game/towndata.ts    场景侧同源解析(图腾/口播/气泡/黑板数据)
              └─ EV.diary/EV.list/EV.search 事件   场景命中交互点时 emit
```

- **已实现**(2026-11-02):书屋日记(最新 12 篇)+ 六排书架年份归档(全部文章);
  标签图腾;搜索水晶球;工坊项目卡;邮局年报 + RSS 引导;小屋床头照片;
  每日一句黑板;村民口播最新文章;「有新篇」气泡(7 天内);邮局留言簿
  (`src/data/guestbook.ts` + GitHub issue 入口,唯一非纯静态联动但零运行时 API)。
- 文章页右下角有「小镇」回链(`/town?go=blog`);`/town?go=<建筑id>` 可深链出生
  在任意建筑门口(blog/projects/about/cafe/home)。
- 发布新文章后重新部署,所有注入内容自动更新,无需改小镇代码。
- **可扩展的联动点**(未实现,按需取用):路灯/告示牌点击跳转、
  室内装饰随分类变化、节令装饰(春节灯笼等,一次性脚本)。

## 架构模式（受 Pixels 开源客户端启发）

参考 Mystic Woods 同类游戏 Pixels 的开源客户端
（gitlab.com/pixels-online-oss，AGPL），借鉴其**架构模式**（未复制代码）：

- 数据驱动的实体定义（props/buildings/NPC 均为声明式数据）
- 自定义地面格式 + 程序化生成（无 Tiled 依赖）
- 统一交互管线（nearestInteract 集中裁决，场景只发事件）
- 类型化事件总线（场景 ↔ HUD 单向通信）
- 单机化裁剪：无服务器/多人/权威状态（Pixels 的 Colyseus/权限层不适用）

## 素材来源与许可

详见 `public/town/ASSETS.md`。要点：

- **Serene Village revamped**：CC-BY 4.0，署名 LimeZu 即可自由使用与再分发
  （`public/town/ASSETS.md` 即署名）。取代 Mystic Woods 的主因。
- **Modern Interiors Free（char/）**：免费版 LICENSE 为**仅非商业**。
  本站为个人非商业博客；若站点引入广告等商业行为，需购买完整版或移除该目录。
- **CraftPix 免费包（animal/、ui/）**：可商用、免署名，但**禁止再分发源
  文件**（公开仓库与 MI 免费版同属灰区，商业化盘点时一并处理），
  且禁止用于训练 AI 模型。调研备选与未接入包见
  memory「craftpix asset survey」与 `~/Downloads/素材/`。
- **程序化生成纹理**（`public/town/gen/`、室内）：本站原创，无授权限制。

## 已移除的素材（及原因）

| 来源                    | 状态                    | 原因                                                            |
| ----------------------- | ----------------------- | --------------------------------------------------------------- |
| Mystic Woods 免费版     | 已移除（2026-10-25 v5） | 非商业 + 禁再分发，公开仓库属灰色地带；被 SV(CC-BY)/MI 方案替换 |
| Kenney Tiny 系列（CC0） | 已移除                  | 用户要求统一画风；CC0 本身无限制                                |
| Tiny 16 Basic（CC-BY）  | 已移除                  | 同上                                                            |
| Ara 站内素材（原创）    | 已移除                  | 用户要求去站内素材                                              |
| Pixels AGPL 角色        | 已移除                  | 用户要求统一画风                                                |
| MI 付费版角色           | 未采用                  | 可商用但**禁止再分发**，进不了公开仓库，等于白换                |

## 关键踩坑记录（素材索引）

1. **Kenney Tiny 系列为 12 列**（192px 宽 ÷ 16），不是直觉的 10 列
   ——官方 sampleSheet.tsx 确认，逐格裁切验证。
2. **Mystic objects.png 免费版整个 sheet 叠加水印暗底**：
   物件类（树/石/牌/家具）prop 不可直接裁切使用（黑底块），
   树/花等仅部分格干净（逐格像素扫描 + 目视双重筛选）。
3. **Tiny-16 角色表行序**：行 0=正面(down)、行 1=侧面(素材朝左)、行 3=背面(up)。
   同一 sheet 的 idle 与 walk 行**朝向可能相反**（Mystic player：idle 朝右、
   walk 朝左），flip 逻辑须按动画类型分别设置。
4. **帧索引换算**：`frame = row * cols + cols 列数按图实测`，
   跨 sheet 复用索引时务必重新确认列数。
5. **esbuild 不做类型检查**：未定义标识符（如曾发生的 `INDOOR`、`CROP_KEYS`
   未导入）构建全绿、运行时才 ReferenceError。改完 scenes 必须实际打开
   页面走一遍进门/对话，或给 town 加 astro check。
6. **SV 16x16 sheet 的树行是「树冠融合的连绵树篱」，不能用 32px 硬切**
   （v5 最大踩坑，「树被整齐截断」的真正根因）。树冠实际宽 38-76px 且
   相互压叠，连通域扫描整行报成一个块；任何 32px 硬切都会得到
   「树冠碎片 + 邻树树干残段」的拼接怪——单张裁切图看起来"像一棵树"，
   放进游戏才暴露。先后误诊为渲染 bug、色彩融合、浏览器缓存（缓存问题
   真实存在但只是次生，见第 9 条），最终由用户指出「少了左边和右边」
   才定位。**正确手法：树从 RPG_MAKER_XP 版取**（`Serene_Village_XP.png`，
   树按 64px 间距独立排布、像素密度 2x，裁后缩 50% 回 16px）；
   若必须从 16x16 sheet 裁，先扫树行底部橙色树干簇、以树干为中心取
   窗口，并确认该行树冠不融合。`extract-town-sv.mjs` 内坐标均由此法
   得出，勿凭直觉改。另：素材文件在 dev 服务器运行中重新生成时，浏览器
   可能缓存写入到一半的残缺 PNG（头完好、数据截断），素材 URL 需带
   `?v=ASSET_VERSION` 破缓存，内容变更时递增。
7. **LimeZu 角色表布局**：`*_idle_anim_16x16.png` 为 384x32 = 24 帧
   （16x32/帧），6 帧 × [下/上/左/右]，待机取朝下前 6 帧；walk 表
   （Adam_16x16.png 384x224）同序但分 7 行服装变体。方向顺序
   **不是**常见的 down/right/up/left，是 down/up/left/right（目检确认）。
8. **树要画接触阴影**：SV 树 sprite 高 38-43px、按 3 行占格，边界树行距
   必须 ≥3 行且与顶/底行同列错开，否则上下树冠互相遮挡；散树占位检查
   须覆盖全部 2×3 占格，只查单列会同排水平重叠。另外 SV 树的草基是
   浅绿色，贴在同色系草地上对比度低——每棵树脚下画硬边像素接触阴影
   （`town-shadow`，无模糊），与 ARA 项目页「硬边像素接触阴影」规则一致。
   （注：排查「树被截断」时先后误诊过渲染 bug 与色彩融合，真正根因是
   第 6 条的树篱拼接怪裁切 + 浏览器缓存了写入中途的残缺 PNG，见第 9 条。）
9. **CraftPix 动物表布局（11-02 目检确认）**：狩猎动物每动物每动画一张
   表（Idle 128x128 / Walk 160-192x128），**行 = 方向，序 = 下/上/左/右**
   （与 MI 村民 DIR_FRAME 一致，hare-idle/fox-walk 逐行放大目检）；
   牧场动物是单张 192x256 复合表：行 0-3 = idle（6 帧）+ 行 4-7 = walk
   （4 帧），拆半裁切即可。32px 帧缩 50% nearest 回 16px 与 SV 密度对齐。
10. **CraftPix Main_tiles 的 UI 面板不能用 trim 裁**——素面面板自带烘焙
    阴影，与右侧邻件在 alpha 上粘连，`sharp.trim()` 收不动；须按 8x 放大
    目测 + alpha 直方定界后硬切（panel = 208,197 48x40，勿凭直觉改）。
11. **精灵表接入前必须校验「列数 == 每向帧数」**——牧场动物源表每行 6 列
    但 walk 行只有前 4 列有帧（后 2 列透明），动画索引按「方向×4帧」取
    步长等于把表当 4 列/行：up 播到空帧+下一行帧（闪烁/隐形）、left 播
    up 行、right 播 left 行——羊/猪/鸡/火鸡/牛 walk 全中，而 idle 每行
    6 帧填满所以待机完全正常，极难从待机观感发现问题。修复：walk 半表
    只裁前 4 列（列数=帧数，步长自洽）；狩猎动物列数=帧数不受影响。
    通用手法：接入后做逐格 alpha 非空扫描（空帧=0 才算过）。

## 关键踩坑记录（运行时）

1. **canvas 纹理不能用 drawFrame(key, 0)**——canvas 纹理只有 `__BASE` 帧，
   传数字帧会渲染 missing（黑块+对角线）。用 `rt.draw(key, x, y)`。
2. **RenderTexture/数据字段须挂在 this 上**——create 内局部变量
   与字段脱节会导致后续 update 引用 undefined。
3. **事件处理器中的动态 import 失败是 unhandledrejection**——
   errbar 须同时监听 `window.error` 与 `unhandledrejection`。
4. **自动进门用边沿触发**（先离开门前格再踩上才触发），
   电平触发会导致「出门即被吸回」。
5. **场景重启是同一实例**——create 里须重置提示去重标记等实例状态。
   相机同理：场景重启时相机被重置到初始位，而 `startFollow` 是 0.09 插值
   平滑追踪——不手动对准的话，每次出屋都能看到相机从重置位一路平移到
   门口（v5 用户反馈）。create 里 `centerOn(玩家)` + `fadeIn(200)` 即可。
6. **`load.image` 的纹理不能 `generateFrameNumbers`**——动画帧需要
   spritesheet（SHEETS 注册），独立 PNG 一律走 IMAGES。
7. **后台标签页 rAF 暂停**——自动化测试时 `delayedCall` 转场不会推进，
   需 `game.loop.tick(performance.now())` 配合真实 sleep 手动步进。
   ⚠️ 时间戳一律取「当下」的 `performance.now()`：传未来时间会毒化
   TimeStep，后续真实 tick 算出异常 delta（粒子瞬移/冻结），直到真实
   时间追上为止。rAF 彻底冻结时连 `await new Promise(requestAnimationFrame)`
   都会永久挂起——探针脚本里别用 rAF 当节拍。
8. **浏览器缓存残缺 PNG（v5 实际踩坑，症状极像渲染 bug）**——素材文件在
   dev 服务器与浏览器都开着时被重新生成，浏览器恰好在写入中途请求
   tree-\*.png，缓存了「PNG 头声明 38px、图像数据只有 30 行」的残缺文件。
   症状：树干/树基缺一截，但文件、帧、变换、渲染顺序、遮挡排查全部正常；
   `getSourceImage()` 尺寸也对（头是好的），唯有 GPU 纹理残缺。
   定位手法：同一位置换 fresh fetch（cache: no-store）解码的纹理，
   完整→缓存问题实锤。解法：素材 URL 加 `?v=ASSET_VERSION`，
   素材内容变更时递增。
9. **天气粒子的 scrollFactor 0 坐标系（11-02 踩坑）**——粒子发射器
   `setScrollFactor(0)` 后仍被相机 zoom 缩放：可视区中心是
   `(scale.width/2, scale.height/2)`，半宽高 = `屏幕像素 / zoom / 2`。
   按「屏幕像素」铺发射区会得到「粒子活着但几乎全在屏外」。
   另外 `depth` 不是 `ParticleEmitterConfig` 的合法键，须创建后
   `setDepth()`（类型检查会拦）。
10. **HUD 里 JS 创建的 SVG/节点吃不到 Astro 作用域样式**——
    `<style>` 会被编译成带 `[data-astro-cid]` 的选择器，而
    `createElementNS` 建的节点没有该属性。小地图文字因此以默认
    16px 巨字渲染盖住整张图。解法：JS 节点样式写成正内联属性，
    或选择器走 `:global()`。
11. **HUD 浮层的关闭必须走统一 closeOverlays()（11-03 踩坑）**——
    列表/搜索/面板各自的 HUD 处理器起初只响应「打开」负载，
    场景按 E 时只广播 `EV.panel null` → 归档列表永远留在屏上，
    暗遮罩盖住画布，观感就是「弹窗关不掉、角色不能动」。修法：
    `closeOverlays()` 三连发（panel null / list null / search false），
    HUD 三个处理器都要响应关闭信号；另加进门宽限期（entryGrace
    3.5s），期内按 E 只关进门格言——出生点常在家具交互半径内
    （书屋出生点够到书架），不设防会误触弹出归档列表。
12. **列表/日记条目样式吃不到作用域（踩坑 10 的 DOM 版，11-03）**——
    条目由 `innerHTML` 生成（itemHtml/diaryBody），同样没有
    `[data-astro-cid]`，`.list-items a` 这类规则从未命中过，
    条目一直是浏览器默认裸链接的密集样式。解法：条目级选择器
    全部走 `:global()`（.list-items :global(a) 等）。

## 已知边界与后续方向

- 门径已 2 格宽并对齐房屋门阶（2026-10-31）；建筑 sprite 与占格并非
  整格对齐（居中绘制），调整建筑尺寸需同步检查门前小径与碰撞。
- 已完成（2026-10-31）：路灯夜光、NPC 游走与夜间台词、书屋日记、
  程序化音效、昼夜切换。已完成（2026-11-02 四批）：归档进镇（书架/
  图腾/搜索/项目卡/年报/床头照片）、小地图点图传送、打字机对话、
  交互提示气泡、首次引导、`?go=` 深链、手柄、天气与季节、环境音、
  村民作息（夜间/雨天回屋）、真实时钟档、每日一句、口播新文、新篇
  气泡、萤火虫收集、许愿井、拍照模式、节令烟花、留言簿。
- 可继续迭代：室内装饰丰富度、NPC 对话扩充、节令装饰（春节灯笼等）、
  CraftPix 剩余素材接入（猫跳动画彩蛋、飞鸟氛围、16x16 图标 120 枚）。
  ⚠️ MC Home 的 cat_animation 是单条跳跃弧线、bird_fly 过碎，均不适合
  常规接入，勿再试。
- `src/data/guestbook.ts` 的 repoIssue 指向仓库 issues,若仓库转私有需换。
  (咖啡馆友链村民功能 2026-11-02 上线当日移除——用户不要占位友链数据;
  若日后恢复,参考第一批提交 915cf3a 的 friends.ts + InteriorScene 方案。)
- MI 免费版村民仅限非商业用途（见 ASSETS.md），商业化前需替换。
- 改 town 代码后必跑 `pnpm check` + `pnpm build`（见根 AGENTS.md）。
