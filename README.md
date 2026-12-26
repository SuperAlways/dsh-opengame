**简体中文** · [繁體中文](README.zh-TW.md) · [English](README.en.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt-BR.md) · [Русский](README.ru.md)

<p align="center"><img src="web/art/icon.png" width="86" alt="OpenGame"></p>
<h1 align="center">OpenGame</h1>

<h2 align="center">玩你想玩的游戏，创造你想要的世界。</h2>
<p align="center"><strong>Play Your Games. Create Your Worlds.</strong></p>

[立即体验](https://superalways.github.io/html-playground/opengame/)　·　[下载客户端](https://github.com/SuperAlways/dsh-opengame/releases)　·　[单文件离线试玩](https://superalways.github.io/html-playground/opengame/qinglan-offline.html)　·　[使用与构建指南](docs/guide.zh-CN.md)　·　[源码 ZIP](https://github.com/SuperAlways/dsh-opengame/archive/refs/heads/main.zip)

OpenGame 是一个开源 HTML 游戏平台，接入了 [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) 和 [DSH Go](https://github.com/ccch1mneyyy/dsh-go)。把喜欢的游戏收进自己的游戏库，随时接着玩。想改点什么，就从眼前这一幕开始。

![OpenGame 电脑游戏库，原版和二创版同时保留](docs/images/library.png)

## 如果游戏听得懂你的想法

你刷到一款武侠游戏，复制作者的链接，打开 OpenGame。山门前，一头石虎拦住了去路。它只给你三次出剑的机会。

> “这一场先让我厉害一点。”

打开**游玩辅助**，把本场攻击调到 40。打完这一场，攻击力就会恢复。想换个故事走向，也可以在三月约沈青禾共赴四月灯会。见面之后，要不要表白仍由你决定。

> “我不想伤害它，能不能给我一条和平过关的路？”

打开**游戏二创**，给山门增加「收剑取灯」。在独立副本里试玩，满意再保留。下次打开游戏库，原来的战斗路线和你创造的新版本都还在。

| 继续游戏 | 游戏二创 | 游玩辅助 |
| :---: | :---: | :---: |
| ![继续游戏](docs/images/phone.png) | ![游戏二创](docs/images/remix.png) | ![游玩辅助](docs/images/assist.png) |

*以上为实际运行界面。手机画面来自 Chrome 触屏模拟。另可查看 [iOS 和 Android 系统模拟器截图](docs/guide.zh-CN.md#手机上怎么选)。*

## 用三种方式过同一座山门

点开 [《青岚剑录》](https://superalways.github.io/html-playground/opengame/) 的「开始试玩」，无需注册或配置模型。

| 想怎么过关 | 试试看 |
| --- | --- |
| 自己挑战 | 在渡口练剑四次，再上山试剑，三剑破关。 |
| 临时帮一把 | 上山后打开「辅助」，调整攻击力，或随时恢复原值。 |
| 创造另一条路 | 打开「游戏二创」，生成试玩副本，选择「收剑取灯」。 |

同一部作品还带有六个小说短章和三集图文分镜。阅读时可以跳到对应分镜，也可以直接回去继续游戏。

## 带着自己的游戏库出发

- **从链接到离线**　导入本地 HTML、ZIP、文件夹或作者链接。带资源清单的作品先准备启动文件，其余内容分批下载。可以暂停、续传，也可以等「已下载完全」后断网游玩。普通网页尝试保存可读取的静态文件，无法抓取时可保留网址。可在详情手动检查更新、比较文件，按游戏开启每日检查。
- **保留每次选择**　按项目找回创作对话。原版和副本各有自己的存档，读档前自动保存当前进度。重要作品可导出 ZIP，并单独备份存档。
- **让手机更好玩**　「游戏二创 → 手机适配」可调整视口、画布布局和按钮大小。「手机试屏」可以对比原版和副本，在四种屏幕上试点控件，检查遮挡和横向溢出。
- **按需使用 AI**　本机启用 DSH 后，可以描述新路线、提出游玩辅助请求，或让 [opengame-mobile](skills/opengame-mobile/SKILL.md) 根据布局特征建议适配方案。模型提出建议，玩家决定是否采用。普通游玩和手动编辑无需模型。

## 给创作者

[OpenGame 作者倡议](docs/open-game.md)　·　[原生游戏协议 0.1 与示例](docs/protocol.zh-CN.md)　·　[DSH 创作指导](skills/opengame-standard/SKILL.md)

「新建游戏」可以生成星光收集或客栈经营工程，附带世界观、二创资料、导演事件和存档约定。「协议与发布」用来填写新版说明、声明旧档可否沿用并生成本地新版本。玩家选择是否保留两版、复制进度或重新开始。

<p><img src="docs/images/create.png" width="28%" alt="新建原生游戏"> <img src="docs/images/native-update.png" width="28%" alt="更新与存档策略"> <img src="docs/images/director.png" width="28%" alt="作者开放的剧情事件"></p>

*以上为 Chrome 触屏模拟。*

用 HTML、JavaScript 和 CSS 制作游戏，保留可读、可改的源文件。可参考[基础清单](web/qinglan/opengame.json) 声明入口、版本、资源、故事目录和开放的数值。用 [存档接口](web/qinglan/game.js) 让玩家接着昨天的进度继续玩。剧情导演需要游戏本身提供事件和规则。

```sh
node server.mjs
```

安装 Node.js 22.19 或更新版本后，在仓库根目录执行上面的命令，打开 [本机播放器](http://127.0.0.1:45321/)。详见[使用与构建指南](docs/guide.zh-CN.md)。

## 致谢与许可

感谢 [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) 提供 AgentLoop 与工具调用能力，感谢 [DSH Go](https://github.com/ccch1mneyyy/dsh-go) 提供移动端插件接口。OpenGame 是独立的社区项目。

自有代码采用 [MIT](LICENSE) 许可。[fflate](web/vendor/fflate.LICENSE) 和导入的游戏作品遵循各自的许可与授权。请只修改和分享你有权使用的作品。
