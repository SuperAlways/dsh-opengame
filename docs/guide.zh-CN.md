# OpenGame 使用与构建指南

用手机或电脑收下 HTML 游戏，在本机继续玩。可在独立副本上二创，或使用游戏开放的数值修改器与剧情事件。普通游玩无需账号、模型或连接另一台电脑。

[打开 OpenGame](https://superalways.github.io/html-playground/opengame/) · [直接玩《青岚剑录》](https://superalways.github.io/html-playground/opengame/qinglan/) · [单文件离线版](https://superalways.github.io/html-playground/opengame/qinglan-offline.html)

## 启动

- 手机或电脑可以直接打开上面的网页。在支持安装的浏览器里选择“安装”或“添加到主屏幕”。首次启动需联网。等游戏显示“已下载完全”并让浏览器完成离线缓存后，再断网重开。
- Windows 安装 Node.js 22.19 或更新版本后，在解压后的目录双击 `OpenGame.cmd`。它启动本机服务，并尝试用 Edge 或 Chrome 的应用窗口打开播放器。保留终端窗口，结束时按 Ctrl+C。
- 其他平台可在仓库根目录运行 `node server.mjs`，打开 [本机播放器](http://127.0.0.1:45321/)。服务只监听本机。播放器无须安装 npm 包。也能把 `web/` 原样部署到独立 HTTPS 站点。
- 在线版和本机版使用不同的存储空间。播放器以网站来源和浏览器配置区分设备，使用 IndexedDB 保存游戏文件、版本、存档和项目对话。同一来源只允许一个活动窗口。请在清除站点数据或更换设备前分别导出游戏 ZIP 和存档。浏览器可能回收站点数据，可在设置申请持久存储。

### Windows 便携版

在 [Releases](https://github.com/SuperAlways/dsh-opengame/releases) 下载 Windows x64 压缩包，解压整个目录并打开 `OpenGame.exe`。保留 web 目录、DLL 和许可文件。播放器使用 Microsoft Edge WebView2 Runtime，并将数据存放在当前用户的本机配置目录中。随包附带播放器及《青岚剑录》，无需启动服务器。要接入本机模型，请使用仓库根目录的 Node 启动方式。

![Windows 独立客户端](images/windows-home.png)

### 手机上怎么选

[下载测试版](https://github.com/SuperAlways/dsh-opengame/releases) 后按平台选择。想直接用手机体验，也可以在浏览器[打开播放器](https://superalways.github.io/html-playground/opengame/)。

| 设备 | 文件与使用方式 |
| --- | --- |
| Android ARM64 | `OpenGame-arm64.apk` 使用测试签名，供侧载试用。请保持系统 WebView 为较新版本。安装签名不同的包之前先导出游戏和存档。 |
| iPhone | `OpenGame-ios-unsigned.ipa` 供开发者签名，无法直接点开安装。也可以在 Mac 上从源码构建，用 Xcode 配置自己的开发团队并运行。 |
| OpenHarmony | `OpenGame-ohos-unsigned.hap` 使用 ArkWeb 和公开 SDK API 26。需要兼容系统和相应签名。请先确认设备与签名要求，不能把它当作通用的华为手机安装包。 |

手机和 Windows 便携版自带《青岚剑录》。普通游玩、手动二创、辅助与剧情事件在本地运行。独立客户端不包含模型服务，使用 DSH 智能试改请按下文启动本机服务。各端的游戏与存档不会自动同步。

| iOS 模拟器 · 首次启动 | Android 模拟器 · 断网重开 |
| :---: | :---: |
| <img src="images/ios-start.png" width="310" alt="iOS 首次启动"> | <img src="images/android-reopen.png" width="310" alt="Android 断网重开"> |

### 从源码构建客户端

在仓库根目录执行。生成目录选择仓库外尚未创建的位置。

| 目标 | 环境与命令 |
| --- | --- |
| Windows x64 | Windows、PowerShell、.NET Framework 4.8。执行 `./windows/build.ps1 -Output D:/Builds/OpenGame`。可传入 `-SdkArchive` 指定脚本所列版本的本地 WebView2 NuGet 包。 |
| Android ARM64 | 安装 Flutter、Android SDK、JDK 21。执行 `node mobile/prepare.mjs ../client-android android`，进入该目录，运行 `flutter build apk --release --target-platform android-arm64`。 |
| iOS | 在安装 Flutter、Xcode 的 macOS 上执行 `node mobile/prepare.mjs ../client-ios ios`，进入该目录，运行 `flutter build ios --release --no-codesign`。安装到设备需要签名。 |
| OpenHarmony API 26 | Linux、Node.js 22、Java 17、curl、Python 3、unzip。执行 `bash ohos/build.sh ../OpenGame-ohos-unsigned.hap`。脚本下载并核验公开 SDK 和 Hvigor，在临时目录生成工程，输出未签名 ArkWeb 应用。 |
| OH Flutter 工程 | 使用 OH Flutter 工具链及对应 SDK，将 FLUTTER_BIN 指向支持 ohos 的 flutter，放在 PATH 首位。执行 `node mobile/prepare.mjs ../client-ohos ohos` 生成工程。构建和设备签名由鸿蒙工具链处理。 |

Flutter 使用设备内的回环地址提供文件，ArkWeb 从随包资源读取。可用系统文件选择器导入单个 HTML 或 ZIP。OpenHarmony 版使用浏览器的下载接口，导出取决于设备 WebView 支持。

## 玩与改

1. 在首页点“开始试玩”，或从“导入游戏”粘贴作者的 HTTPS 链接、选择本机 HTML、文件夹或 ZIP。未提供清单时尝试保存可识别的静态文件，无法读取的网页可保留网址。导入前确认作品来源可信且你有权使用。
2. 《青岚剑录》里先练剑四次，或上山试剑后在“辅助”中临时调整攻击力。按 J 触发场景首项，Esc 退出。三月可在“剧情导演”里安排或取消四月邀约。进入下月，亲自选择是否表白。
3. 在“游戏二创”里给山门增加一条过关路线，或用工程文件编辑器修改一个文本文件。试玩后保留为独立版本，或放弃副本。项目、最近对话与修改记录保存在本机。手动编辑不自动验证任意脚本。
4. 在“游戏库”中打开某一版，保存检查点、读档、从头开始或导出。回退前自动留档，每个版本保留最近 32 个检查点。恢复备份要求版本标识相同，或新版备份里记录的完整清单摘要匹配。ZIP 作为新的本地来源导入，和链接版分开存档。移出游戏库会保留存档，可在设置清理未引用文件。
5. “小说”和“影视”读取作者随包提供的内容。《青岚剑录》附带六个短章节和三集图文分镜，支持对应跳转及阅读位置记忆。

### 版本与更新

打开游戏详情，选择「检查更新」。普通网页重新读取入口、目录内可识别的脚本、样式、相对模块、字面量 fetch 等静态引用，至多 512 个文件。ZIP 直链读取整包。动态拼接、外部依赖和需要登录的网页可能无法完整缓存。清单地址只需先读取清单。旧资源未下载完时先尝试补齐并导出备份。

发现变化后可查看作者说明、文件增删和文本差异。每类最多列出 100 项，文本比较显示有变化的中间区域，每边最多 60 行，每行 320 字。保留新版不会切换正在玩的版本。打开「全部版本」，从来源版选择目标版的「比较与存档」。没有明确兼容声明时先在隔离副本中核对。退出试读后选择采用或放弃，关闭也会丢弃试读进度。游戏卡片记住每款作品上次选择的版本。存档不能替代工程文件，请同时备份。每日检查按作品选择，仅在启动或回到前台且满 24 小时后检查。普通入口只看响应标记，可能漏掉单个资源变化。

「新建游戏」提供两种原生模板。「游戏二创」可为普通游戏生成原生副本，保持原作。项目内的「协议与发布」在本机生成版本，需要自己导出、解压和托管。对照[作者倡议](open-game.md)和[协议示例](protocol.zh-CN.md)核对存档规则与上下文。

### 在二创中适配手机

1. 打开游戏二创，选「手机适配」。文字、菜单与卡片通常选「内容重排」，画布战斗先试「画布适配」。
2. 选择目标边长，生成手机副本。入口的视口声明和样式会写入副本，原版和原档保持不变。
3. 点「手机试屏」。在同一场景比较原版与副本，切换四种尺寸。可直接点击窗口中的按钮，检查可见控件中小于 40 像素、中心被挡及横向溢出的情况。试屏使用临时进度。
4. 回到副本后正式试玩，确认结果再保留。画布内的按钮、复杂脚本坐标和设备手势仍需手动验证。

![横屏试屏与控件检查](images/screen-test.png)

## 发布自己的 HTML 作品

将可公开的作品单独放在一个文件夹。目录中不要放密钥、私有材料或多余文件。在仓库根目录运行以下命令，输出 ZIP 须在作品目录外，且文件名尚未占用。

```sh
node tools/pack.mjs ./web/qinglan ../qinglan.zip
```

将 ZIP 解压到静态 HTTPS 站点，供玩家粘贴入口或清单链接。跨站导入要让清单和所有文件允许 CORS 读取，使用直达地址，避免重定向。打包器会跳过隐藏文件、符号链接和 node_modules，重新计算文件大小与 SHA-256。清单中已有的文件阶段会保留，未指定的文件归入启动阶段。请保持服务器返回的文件字节与清单一致，含换行符。

参考 [示例清单](../web/qinglan/opengame.json) 和 [游戏入口](../web/qinglan/game.js)。作者可以预先在目录根放入 `opengame.json`，设置 id、title、version、entry、cover、story 与文件阶段。默认入口为 `index.html`。每包至多 4096 个文件、解压后合计 256 MiB。文件路径使用相对路径和正斜杠。

| 字段 | 作用 |
| --- | --- |
| files[].phase | start 启动，next 下一场景，later 后续资源。暂停停止后台队列，游戏主动请求仍可读取。 |
| files[].sha256、size | 文件通过长度和校验后写入本机。内容相同的资源跨版本复用。 |
| story | 指向含 chapters、episodes 的 JSON。每条包含标题、配图路径及若干段文字，见 [故事目录](../web/qinglan/story.json)。 |
| modifiers | 可选数组。每项含 key、label、min、max，控制存档顶层整数。新建游戏中的星星数量使用该接口。 |

播放器用受限 iframe 运行作品。支持独立 HTML、常见静态相对引用、部分相对 ES 模块、包内 fetch 和 localStorage 常用方法。联网后端、任意动态资源路径、循环模块、外部脚本、原生存储和依赖特定浏览器权限的游戏不保证兼容。“已下载完全”只核对清单内容。隔离窗口无法判断作品是否可信，请勿在游戏中输入敏感信息。

接入存档时，通过 `await window.OpenGame.ready` 取得 state 和 version，调用 `await window.OpenGame.save(state)` 保存可 JSON 序列化的状态。状态和模拟 localStorage 合计上限为 120000 个 JSON 字符。剧情导演与山门支线使用附带作品的专用规则。修改示例后运行 `node tools/sample.mjs` 刷新清单，也可附加一个输出文件名生成单文件 HTML。

## DSH 与 DSH Go

- [DSH](https://github.com/deepseek-ai/DeepSeek-Harness) 接入仅在本机服务显式启用。在兼容且已安装依赖、完成构建的 DSH 源码目录准备好官方模型授权。设置 `OPENGAME_DSH_SRC` 为该目录的绝对路径，设置 `OPENGAME_DSH_ENABLED=1`，再运行 `node server.mjs`。可用 `OPENGAME_DSH_MODEL` 指定模型。不要把密钥写入网页或游戏包。
- 本机接入使用 DSH 的 AgentLoop、工具注册、官方模型适配器及 agent-loop-testkit 的独立宿主。点“交给 DSH 检索并试改”才会发送当前愿望及相关游戏规则或人物进度，可能产生模型费用。每次请求独立运行。「手机适配」使用 [opengame-mobile](../skills/opengame-mobile/SKILL.md) 并仅发送玩家愿望及布局特征。二创可检索《青岚剑录》规则并试加支线，辅助可读取当前进度、提出一项数值或邀约调整。采用由玩家确认。静态网页没有本机模型服务。启用模型后可选新建提案、单文件试改、导演建议和差异解读。主动发送时模型会收到界面列出的文件或片段。请先核对源码、作者资料与差异中是否含有私密内容。工程试改只发送选中的一份文本和最多 8 份资料节选，导演只发送可用事件标识、名称及设定节选。两者都受[创作指导](../skills/opengame-standard/SKILL.md)约束。
- [plugin/](../plugin/) 是 DSH 与 DSH Go 的插件包。按宿主支持的本地插件方式加载此目录，DSH 命令 `/opengame` 可附一条 HTTPS 游戏链接。在 DSH Go 的抽屉打开播放器，或将一条游戏链接放入输入框，点“导入游戏链接”。播放器打开后由玩家确认读取。插件使用系统浏览器，不上传本机文件。

## 测试与许可

`node tests/bundle.mjs <安装包路径>` 可检查本次构建的启动文件、播放器资源、随包游戏大小与 SHA-256。请在对应版本的源码目录运行。对外发布的文件可用下载页中的 `SHA256SUMS.txt` 复核整个包。

`npm test` 运行核心测试。若已设置 DSH 源码目录，使用 `node --experimental-transform-types --test tests/*.test.mjs` 执行含脚本模型的 AgentLoop 测试，不请求付费服务。浏览器测试使用 Playwright，可先执行 `npm install` 和 `npx playwright install chromium`，再运行 `npm run test:ui` 、`npm run test:imports`、`npm run test:versions` 和 `npm run test:mobile`。可通过 CHROME_PATH 指定 Chrome 可执行文件。

本仓库自有内容采用 [MIT](../LICENSE)。ZIP 读写使用 [fflate](../web/vendor/fflate.LICENSE)。DSH 和 DSH Go 是独立项目，遵循各自许可证。
