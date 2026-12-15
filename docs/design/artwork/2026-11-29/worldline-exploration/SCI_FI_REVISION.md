# 科幻文明修订候选

用户确认中心橡皮擦和抹除世界的概念正确，要求保留艺术性并加入时停英雄既有文明与外星表面。两张仍为候选，未写入 cards.json。

## 来源边界

已读 `references/setting-art-contract.md`。`data/setting.json` 的四个 faction 条目仍标为 incomplete，descriptionScope 为 visual-direction；因此仅取其已写明的材料、配色与机械方向，不把候选画面视作新文明历史、具体城市或星球的正式定稿。

- 阿斯特拉帝国：`data/setting.json` factions.astra，深红/炭黑军工材质、精密装甲、重型泰坦、城市工程。画面将其表现为城市工业结构与泰坦装配设施。
- 械心天庭：`data/setting.json` factions.machine，白蓝精密机体、发光接口、模块化机械。`bestiary-data.js` 的天使条目有天庭服务器城、轨道圣堂、舰队数据航道。画面表现白蓝模块服务器城和轨道环平台。
- 烈阳教会：`data/setting.json` factions.solar，白金、橙红光照、太阳纹样与高热。`bestiary-data.js` sun-amber-swarm 明确戴森环外缘、日冕采集塔、散热井及教会关系。画面表现日冕采集和戴森环段。
- 猎空同盟：`data/setting.json` factions.skyraider，深森林绿/暗血红、修补装备、义体、工业朋克。画面仅按该视觉方向呈现补丁船体与修理设施，不新增其领地或历史。
- 外星矿区：`bestiary-data.js` star-shell-packbeast 的小行星矿带、低重力荒原、露天采矿营地；仅使用环境，没有画生物。
- 月面谷地：`bestiary-data.js` echo-homing-beast 的月面谷地和低干扰观测站；仅使用环境，没有画生物。

以上建筑造型是依据已给方向的美术演绎，不宣称为新增规范建筑样式；不编造地名、徽记、历史或新物种。

## 结果

- `assets/card-art/worldline-eraser-exploration/04-gilded-scifi-civilizations.png`：以 02 版画作为构图/媒介编辑输入。金箔、排线与负空间保留，六片替换为工程文明与外星环境。推荐此版，缩图轮廓和材料语言最有辨识度。
- `assets/card-art/worldline-eraser-exploration/05-oil-scifi-civilizations.png`：以 01 油画作为构图/媒介编辑输入。保留厚涂笔触、深空间和戏剧光线；六片均替换为科幻环境。

内置 image_gen 分别调用，两图都是 992 × 1586 PNG。没有任何旧工业动漫人物模板作为输入。完整提示词见同目录 `04-gilded-scifi-civilizations.prompt.md` 与 `05-oil-scifi-civilizations.prompt.md`。

目视验收：两张均已去掉中世纪城堡、海洋鲸鱼、古典宫殿与魔法森林；保留可辨认橡皮擦、旋涡世界切片和擦除留白。没有文本、卡框、UI、人物或生物泄漏。版画未变成普通写实 CG；油画保留厚涂语汇。科幻文明的建筑是候选演绎，最终是否采用仍由用户选择。

原生输出：
- `/Users/jesusmicah/.codex/generated_images/01a229af-b06b-7403-ad46-ef0a07fedc3f/exec-63fb8650-676a-45af-98f5-4e06612a2720.png`
- `/Users/jesusmicah/.codex/generated_images/01a229af-b06b-7403-ad46-ef0a07fedc3f/exec-d1643d64-3760-4142-90c1-59ad29c49ccd.png`
