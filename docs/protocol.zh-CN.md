# OpenGame 游戏协议 0.1

**让一条游戏链接经得起更新，让玩家能接着玩，也能接着创作。** 本文给 HTML 游戏作者、播放器和创作工具实现者。协议号标识清单格式，游戏版本由作者命名，客户端有自己的版本号。

[作者倡议](open-game.md) · [玩家指南](guide.zh-CN.md) · [校验器](../web/protocol.js) · [可运行模板](../web/studio.js) · [创作指导](../skills/opengame-standard/SKILL.md)

## 在本机试一遍

在仓库根目录用 Node.js 22.19 或更新版本执行。输出目录和 ZIP 必须为新路径。

```sh
node tools/create.mjs ../inn inn 小小客栈
node tools/pack.mjs ../inn ../inn.zip
node tools/check.mjs ../inn.zip
node server.mjs
```

打开 [本机播放器](http://127.0.0.1:45321/)，导入 ZIP，迎客一次得 1 枚铜钱。在「游玩辅助」安排包场，再迎客一次应累计 6 枚。下一次应累计 7 枚。退出重开，再回退到安排前的检查点。另一种模板是 `stars`。也可以直接从「新建游戏」生成工程。

`pack` 重建包内文件索引，不回写源码目录。只把可公开内容放进待打包目录。工具跳过隐藏文件、符号链接和 node_modules，不会判断文件授权或清除私人信息。检查器验证根清单、路径、引用、文件集合、大小和摘要，不执行脚本，不判定内容可信或实际读档成功。

## 1. 接入程度

|作者提供|播放器可用能力|
|---|---|
|普通 HTML、静态目录或 ZIP|尝试本地运行、保存常用 localStorage 数据、按网址比较快照、手工二创。没有作者承诺的存档兼容性。|
|基础清单 opengame.json|可验证资源索引、入口、分批加载。原有基础清单无需改写。|
|原生清单 0.1|声明稳定作品标识、发行记录与存档策略。按作品能力选填创作资料、世界观、数值、事件和故事目录。|

原生作品仍可由普通浏览器运行。检查 `window.OpenGame` 是否存在，为独立运行提供存储方式。静态站点发布时将 ZIP 解压，保持相对目录，让入口同目录的 `opengame.json` 与全部资源允许目标客户端读取。支持直达 HTTPS 地址，本机开发可用回环 HTTP。也可分享 ZIP 直链。无需注册中心。

## 2. 清单和身份

下面是打包前可写入游戏目录的最小原生配置。准备好 index.html 后执行打包命令。分发时必须使用打包生成的清单，里面包含 `files`。

```json
{
  "protocolVersion": "0.1",
  "id": "example.river-inn",
  "title": "渡口客栈",
  "version": "1.1.0",
  "entry": "index.html",
  "release": {"id":"inn-r2","previous":"inn-r1","notes":"客房增加一张床。旧进度可以继续。"},
  "save": {"mode":"managed","schemaVersion":1,"compatibility":[
    {"fromRelease":"inn-r1","fromSchema":1,"action":"direct"}
  ]}
}
```

- `id` 在同一作品后续发行中保持不变。独立衍生作品另用新 id。客户端按规范化来源地址与 id 分组，本机导入用包内容标识来源。不同来源即使 id 相同也不会自动合并。手工导入的不同 ZIP 可能各自成组。
- `version` 为玩家看到的版本号，`release.id` 每次正式发行必须唯一。可用 `previous` 写前一发行 id，`notes` 写最多 5000 字纯文本。作品 id、标题、版本及发行 id 各为 1 至 110 字的非空文本。原生作者应使用简短、无首尾空白的标识符。版本号不作大小排序。相同版本号替换内容、来源回退到旧版均可识别。
- `files` 每项有相对路径 `path`、字节数 `size`、小写 64 位十六进制 `sha256` 和 `phase`。按 start、next、later 顺序取用，缺省 start，HTML 入口必须在 start。入口依赖建议一并放 start。清单不索引自己。用正斜杠，禁止绝对路径、上级目录及 URL 查询串。发行 ZIP 连清单在内控制在 4096 个文件、256 MiB 之内。避免多个层级同名的入口目录。
- 可选 `author`、`license`、`network` 为各不超过 300 字的说明，不产生运行权限。自定义资料放在 `extensions` 对象，用自有命名空间，原样随包往返。0.1 的扩展声明合计不超过 120000 个 JS 字符。未知协议版本会报错。不要把密钥、真实玩家进度或私人对话随包分发。
- 可选 `cover`、`story`、`rules` 必须指向包内文件。故事目录用 `chapters` 和 `episodes` 数组，每条为标题、图片路径和若干正文段落组成的字符串数组。当前播放器按两章对应一集跳转。可参考[故事目录](../web/qinglan/story.json)。

## 3. 更新与存档

手动检查以同一地址为准。正常清单只需先读索引，按摘要复用已校验资源。普通 HTML 重新抓取可发现的静态依赖，ZIP 直链重新读取整包。网络失败和校验失败不可替代原版。新版本先保留为独立记录，玩家选择是否开始、复制进度或另开一局。比较依据是规范化清单与文件摘要，不需要作者公开 Git 仓库。元数据变化也可能产生一个新版本。

按游戏选择每日检查，默认关闭。播放器启动或回到前台时，距离上次检查满 24 小时才查询。原生站点查看清单，网页和 ZIP 仅检查入口的 ETag 或 Last-Modified，脚本单独变化可能漏报。无自动安装、切版或迁移。旧版仍有未下载资源时，作者替换旧文件可能导致无法补齐。推荐使用带版本目录的资源路径并保留旧资源，最后再切换清单。

|save.mode|约定|
|---|---|
|none|作品不提供可沿用的存档，版本比较不提供复制。|
|local|使用播放器代理的 localStorage 常用方法。游戏负责解释键值。|
|managed|通过 OpenGame.ready 读取状态，用 OpenGame.save 写回可序列化状态。声明式迁移和导演事件需要这种方式。|

除 none 外，`schemaVersion` 必须为正整数。状态和本地存储序列化合计限制 120000 个 JS 字符。使用普通对象保存具名字段。下面是游戏启动并存一次档的示例。

```js
async function play() {
  const host = window.OpenGame
  const state = host
    ? (await host.ready).state ?? { coins: 0 }
    : JSON.parse(localStorage.getItem('inn') || '{"coins":0}')
  state.coins += state.banquet ? 5 : 1
  state.banquet = false
  if (host) await host.save(state)
  else localStorage.setItem('inn', JSON.stringify(state))
}
```

### 兼容规则写在目标发行中

```json
{
  "mode": "managed",
  "schemaVersion": 2,
  "compatibility": [
    {"fromRelease":"inn-r1","fromSchema":1,"action":"restart"},
    {"fromRelease":"inn-r2","fromSchema":1,"action":"migrate",
     "rename":{"coins":"gold"},"defaults":{"room":1},"required":["gold","room"]}
  ]
}
```

- 一条规则按 `fromSchema` 和 `fromRelease` 精确匹配，可用 `fromVersion` 替代发行 id，二者只写一个。优先用唯一发行 id。最多 128 条，不依次串联多次升级。不得复用发行 id 或令版本号指向不同存档结构。
- direct 表示按原样复制。migrate 先重命名互不重叠的顶层字段，再为缺少的字段填入默认值。required 检查目标字段存在。缺少源字段、覆盖已有字段、验证失败均停止。restart 要求重新开局，优先于其他匹配。没有唯一匹配时提示未知，可选择试读副本。
- 客户端不覆盖已有进度。只复制当前局的数据，检查点、项目对话与二创版本分别保留。跨来源不按声明自动继承。个人二创、存储模式变化和复用发行 id 的更新按未知处理。请自行验证目标游戏能读档，尤其是待触发事件。仅使用声明式数据，禁止附带需要宿主执行的迁移脚本。

## 4. 两套循环如何携带上下文

以下为可选片段。示例使用上一节迁移后的 gold。文档路径均为清单内的 UTF-8 文本文件，每个不超过 1 MiB。

```json
{
  "creation": {
    "guide": "creation.md",
    "skills": ["skills/balance.md"],
    "assets": "assets.md",
    "checks": "checks.md"
  },
  "world": {"index": "world.md"},
  "modifiers": [{"key":"gold","label":"铜钱","min":0,"max":1000000}],
  "director": {
    "guide": "director.md",
    "events": [{"id":"banquet","label":"预约下一场酒席",
      "when":{"room":1},"key":"banquet","value":true}]
  }
}
```

**游戏二创**使用 creation.guide 解释入口、模块和不能破坏的存档字段。skills 最多 32 个，可写玩法设计或移动端调试步骤。assets 记录资源路径、用途和许可。checks 列出验收操作。world.index 解释共同的世界观。宿主自己的 [OpenGame Skill](../skills/opengame-standard/SKILL.md) 约束工具，作品提供的 Skill 只作参考资料。

**游玩辅助**使用 director.guide 解释触发条件、后果和取消方式。开放至多 20 个整数修改项和 24 个导演事件。when 所有条件必须与当前状态严格相等，省略表示无需前置条件。目标字段已经等于目标值时不可重复安排。应用前再次检查场景，记录检查点，再写一个顶层字段。游戏负责读取和消费标记、呈现后续剧情。角色抉择仍交给玩家。

字段名和事件 id 以英文字母开头，可含数字和下划线，最多 41 字符，排除 constructor 和 prototype。事件 id 不重复。条件、默认值和事件值支持布尔值、安全整数和最多 256 字的非空文本。每个映射最多 64 项。

## 5. 作者自测

1. 分别用浏览器和播放器启动，导出 ZIP 重导，试一次断网重开。移动端核对窄屏、旋转、触控与恢复。
2. 在固定 URL 发布两版，第二版只改脚本。确认可发现改变、保留旧版、再次检查不会重复收录。故意给出错误摘要时原版仍可玩。
3. 为每种支持的旧档验证复制或转换，再用缺字段的档测试失败保护。确认旧档、二创和旧版待办都可找回。
4. 从当前版本生成试玩副本，先试改再放弃。测试事件何时出现、何时消费、何时可回退。检查导出包没有私有上下文。
