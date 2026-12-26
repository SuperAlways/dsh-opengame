# OpenGame 作者倡议 · An invitation to HTML game creators

**把作品交到玩家手里，也把继续创作的机会留给他们。**

一个人从视频里发现游戏，复制链接，今天就能玩。几个月后，作者换了剧情，他依然能打开旧版，继续旧存档。想给自己的故事多写一条支线时，他能找到可以修改的源文件和作者留下的说明。我们希望这样的体验可以跨越不同的播放器和创作工具。

我们邀请作者从自己做得到的部分开始。

1. **让链接通向作品。** 提供能直接运行的 HTML 或可下载的 ZIP。清楚说明必须联网的能力，给可离线内容列出资源清单。
2. **让每次发行有据可查。** 保持稳定的作品标识，每次发布新的发行标识，说明玩家能感受到的改变。尽可能保留旧资源。
3. **把旧进度当作玩家的投入。** 写明哪些存档能沿用，哪些要转换，哪些只能重来。未经验证就说明未知。让玩家保留原件。
4. **给二创留下能读懂的工程。** 在授权范围内提供明文源文件、世界观、资源索引和修改后的自测步骤，分别说明代码和素材的许可。
5. **让游戏自己说明能导演什么。** 把可改数值、事件条件、后果与游戏规则一起交付。由玩家决定要不要采用。不要把玩家的个人记录打包进作品。

[用两个本机样例接入协议 0.1](protocol.zh-CN.md) · [在 GitHub 反馈兼容问题](https://github.com/SuperAlways/dsh-opengame/issues)

## For creators and player developers

Ship a playable HTML entry or ZIP and document any network dependencies. Give each work a stable ID and each release a distinct ID. State how older saves can be copied, migrated or restarted. Keep original saves intact. Include readable source, asset licenses, world notes and practical checks where sharing is permitted. Declare which in-game events the player can arrange. Leave the choice with the player.

Run `node tools/create.mjs ../inn inn`, then `node tools/pack.mjs ../inn ../inn.zip` and `node tools/check.mjs ../inn.zip` from the repository root. The generated example includes an editable manifest, source, creator notes and a one-shot story event. The protocol is a community proposal implemented by OpenGame. Using it requires no account or central store. Game authors retain control over their own licensing.
