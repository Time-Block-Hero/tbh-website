# 亚空间之门：艺术风格探索候选

2026-11-29。用户明确要求再次重绘亚空间之门，以更艺术化的画面展现传送门，摆脱单一工业动漫风。此次授权覆盖默认 Industrial Sci-Fi Anime 风格和旧工业场景描述；两张均为候选，未修改卡牌数据或正式选图。

## 依据与边界

- 当前 `data/cards.json`：UID `1d356afd-21ee-4bec-9d40-fe289ee89af2`，中立传说法术「亚空间之门」；原版入场随机点亮一个空箭头，升级版两个。只用于理解“连通/通道”语义，没有更改效果。
- 读取 `references/setting-art-contract.md`、`data/setting.json`、`bestiary-data.js`：背景故事未完成，此卡无指定人物或种族身份。不挪用星云体的法则投影身份，不虚构文明归属或历史事件。画面中的远方环境只是美术空间概念。
- 使用 `.agents/skills/artwork-generation/SKILL.md`、其 `references/artwork-pipeline.md`、`.agents/skills/references/rarity-art-direction.md` 与系统 imagegen skill。
- 本轮独立风格由用户授权，不带默认模板、旧卡图或人物参考；不使用旧工业版 `subspace-gate-02` 限制构图。
- 主体为可实际穿越、连接不同空间的门，连续道路越过门槛；无人物、文字、卡框、爆炸或毁灭裂隙。上方方形裁切保留门洞、目的地与穿越关系。

## 输出与检查

使用内置 `image_gen.imagegen`，每张独立调用。完整输入保存在同目录 `prompts.json`。原始生成图未做二次编辑或拉伸，均为 992×1586，近 5:8。

1. `assets/card-art/subspace-gate-exploration/subspace-gate-oil-01.png`：超现实油画。深紫星空中的暖金单片门，通向翡翠色海洋及晨光建筑；厚涂纹理、宁静留白与两个空间的光线对照。推荐此版：门槛及两侧空间最明确，缩略图轮廓清楚，画面有余白，适合区别于现有工业卡图。
2. `assets/card-art/subspace-gate-exploration/subspace-gate-print-01.png`：几何科幻版画。刻线和限色印刷质感，门外深青宇宙、门内朱红台地，长桥跨越门槛；大斜线更有冲击力。右侧外门墙接近画面边缘，门洞及关键通道仍完整可读。

两张已逐图检查：无字无框无人；传送门并非普通光圈；道路在门内外连续，目的地景观与外侧空间明显不同；主体和阈限均在上方 992×992 区域可读。未执行正式登记，交由协调者与用户选择后处理。

## 来源与校验

油画原始生成文件：`/Users/jesusmicah/.codex/generated_images/01a229a1-f7e2-76e1-9c2f-f6420b4190ed/exec-558b02a1-ced0-4a60-ab6c-1a1c51cee970.png`。

SHA-256：`8945d1cbac798205dcab1234b7e29854099877d032344f77644f8a9c6e07c729`。

版画原始生成文件：`/Users/jesusmicah/.codex/generated_images/01a229a1-f7e2-76e1-9c2f-f6420b4190ed/exec-0e233c49-db05-4aac-87f1-f475fce76bf0.png`。

SHA-256：`1bd4ef42bba7c0b8256c49cc29eb7fb3ada4c69ad95f7e2efa765f1053c8c5a5`。
