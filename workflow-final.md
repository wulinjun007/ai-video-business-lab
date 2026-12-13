# AI 短剧工作台：固定版本与试跑续查

检索日期：2026-12-13。20 个项目为已有候选池，来自第三方 2026-12-09 Star 快照，不是按用户四项权重完成的业务排名，更不能说是全球前 20。GitHub 搜索返回过限流，无法证明穷尽。此前 4 个项目的分项证据见 scoring.md；下方逐项的状态是固定版本 README 文档可见，不代表本机实测通过。

**统一样题**：15 秒竖屏无口播；便利店顾客忘带钱包，店员帮助找回；无真实品牌。输入为上述说明；交付物为 3 镜头分镜、简短中文字幕、9:16 MP4、每镜提示与资产记录；验收为时长共 15 秒、故事完整、无口播、无真实品牌、保留各镜和参数。

**本机单模型基线**：两个模型接受同一故事和验收目标，但提示词并非逐字相同；不宜作为严格模型对照。qwen3:4b 使用 `--think=false`，120.03 秒超时无可用输出；deepseek-r1:1.5b 42.17 秒返回三个 3 秒镜头，总计 9 秒，且故事没有完成找回，不通过。后者仅生成文字，无任何真实视频；两者均未证明项目工作台运行、远程调用、交接、恢复或成本。人工可将 3 个镜头修为 5+5+5 秒并补回钱包的动作，但那只是修改建议，未实际复测。

**运行环境**：Docker 客户端可用，但 `docker info` 不能连接 `~/.colima/plane/docker.sock`，`docker compose` 不是已安装命令。Jellyfish 与 Toonflow 的文档提供 Compose 方式，当前此路受阻；Toonflow 另有 macOS 安装包，火宝短剧提供本地 Node 安装，但尚未安装、试运行或配置远程模型。不能把本地命令存在等同于项目实跑，也没有用现有凭证支付或调用远程模型。

**评分说明**：用户的 40/30/20/10 分项要求尚未完整核实；没有把未知当 0、没有虚构总分，也没有将快照人气排名说成业务排序。以下每项附固定提交的官方 README；截图链接是 URL 的 HTTP HEAD 检查可达，尚未逐张视觉审看，不能视为功能或版本运行证明。

| 项目 | 已锁定版本 | 机制示意 | 截图线索 / 状态 |
|---|---|---|---|
| [Toonflow-app](https://github.com/HBAI-Ltd/Toonflow-app/blob/4c38a988cf15864603b322baa1cf23be2e4f1bad/README.md) | `4c38a988cf15` | 无限画布 → 角色与分镜 → 本地部署 / 多模型 | [仓库内图片](https://raw.githubusercontent.com/HBAI-Ltd/Toonflow-app/4c38a988cf15864603b322baa1cf23be2e4f1bad/docs/images/screenshots/trumanMapTimeline.webp)（HTTP 200；未视检） |
| [huobao-drama](https://github.com/chatfire-AI/huobao-drama/blob/c624e5b91ea1645ad6fd8737e7167dec4c99d60e/README.md) | `c624e5b91ea1` | 创意 → 剧本解析 → 分镜视频 → 剪辑合成 | [仓库内图片](https://raw.githubusercontent.com/chatfire-AI/huobao-drama/c624e5b91ea1645ad6fd8737e7167dec4c99d60e/docs/screenshots/02-create-drama.png)（HTTP 200；未视检） |
| [Jellyfish](https://github.com/Forget-C/Jellyfish/blob/2873f60479e904df7880c81349d8023701bfe3d6/README.md) | `2873f60479e9` | 项目 → 分镜与一致性管理 → 镜头导出 | [仓库内图片](https://raw.githubusercontent.com/Forget-C/Jellyfish/2873f60479e904df7880c81349d8023701bfe3d6/docs/img/canvas-walkthrough.gif)（HTTP 200；未视检） |
| [ArcReel](https://github.com/ArcReel/ArcReel/blob/429caaf6f4344ca5b02b0a6505ba01d434cb9790/README.md) | `429caaf6f434` | 剧本 → 角色场景资产 → Agent 审核与生成 → 剪映草稿 | [仓库内图片](https://raw.githubusercontent.com/ArcReel/ArcReel/429caaf6f4344ca5b02b0a6505ba01d434cb9790/docs/assets/screenshots/hero.webp)（HTTP 200；未视检） |
| [printfilm](https://github.com/yi1108/printfilm/blob/08ca2b663aac3b85fd3239b9f03595de2e42ff36/README.md) | `08ca2b663aac` | 需求 → 分镜 → 分阶段生成 → 缺失素材补齐 | [仓库内图片](https://raw.githubusercontent.com/yi1108/printfilm/08ca2b663aac3b85fd3239b9f03595de2e42ff36/docs/images/image-20260910-studio.png)（HTTP 200；未视检） |
| [dramaclaw](https://github.com/dramaclaw/dramaclaw/blob/f7327fcaab0a8db7e23ed01742d6196ff6d7c342/README.md) | `f7327fcaab0a` | 文本 → Agent 确认 → 制片流水线 → 片段 | [仓库内图片](https://raw.githubusercontent.com/dramaclaw/dramaclaw/f7327fcaab0a8db7e23ed01742d6196ff6d7c342/assets/readme/previz-canvas-node.gif)（HTTP 200；未视检） |
| [moyin-creator](https://github.com/MemeCalculate/moyin-creator/blob/09126b4731b913a080cd8af54ec52ecd670fd2d1/README.md) | `09126b4731b9` | 剧本解析 → 角色参考图 → 分镜 → 批量生成 | 未确认可访问的仓库内图片 |
| [LocalMiniDrama](https://github.com/xuanyustudio/LocalMiniDrama/blob/534a7b64e1310db0230bdda846893776afadc931/README.md) | `534a7b64e131` | 故事 → 分镜 → 视频 | [仓库内图片](https://raw.githubusercontent.com/xuanyustudio/LocalMiniDrama/534a7b64e1310db0230bdda846893776afadc931/%E9%A1%B9%E7%9B%AE%E6%88%AA%E5%9B%BE/%E7%94%BB%E5%B8%83%E6%A8%A1%E5%BC%8F.png)（HTTP 200；未视检） |
| [BigBanana-AI-Director](https://github.com/shuyu-labs/BigBanana-AI-Director/blob/6770a5f204be250b3ceff7028755f1dc576ed181/README.md) | `6770a5f204be` | 剧本 → 资产 → 首尾关键帧 → 视频 | [仓库内图片](https://raw.githubusercontent.com/shuyu-labs/BigBanana-AI-Director/6770a5f204be250b3ceff7028755f1dc576ed181/images/%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86.png)（HTTP 200；未视检） |
| [open-ai-canvas](https://github.com/ddcat-ai/open-ai-canvas/blob/1d30d601eecaa2645fd9bdd430836d72417353e6/README.md) | `1d30d601eeca` | 小说 → 拆集 → 人物 → 分镜 → 视频 / 时间线 | [仓库内图片](https://raw.githubusercontent.com/ddcat-ai/open-ai-canvas/1d30d601eecaa2645fd9bdd430836d72417353e6/assets/screenshots/storyboard.jpg)（HTTP 200；未视检） |
| [ai_story](https://github.com/xhongc/ai_story/blob/c6fce27af32f4b433dddc5872ceff0002211e0fa/README.md) | `c6fce27af32f` | 故事 → 素材 → 视频拼接 | [仓库内图片](https://raw.githubusercontent.com/xhongc/ai_story/c6fce27af32f4b433dddc5872ceff0002211e0fa/docs/images/sota.jpg)（HTTP 200；未视检） |
| [AIComicBuilder](https://github.com/LingyiChen-AI/AIComicBuilder/blob/e01e7dd501131922fb5051ec36926271d394b4d3/README.md) | `e01e7dd50113` | 剧本 → 角色 → 分镜 → 动态漫画 | [仓库内图片](https://raw.githubusercontent.com/LingyiChen-AI/AIComicBuilder/e01e7dd501131922fb5051ec36926271d394b4d3/images/demo/%E5%88%86%E9%9B%86%E7%AE%A1%E7%90%86.png)（HTTP 200；未视检） |
| [aid-studio](https://github.com/shijue-aid/aid-studio/blob/e09ee1cdafd36521953c9ca39423f7a15f6dc200/README.md) | `e09ee1cdafd3` | 剧本 → 角色场景 → 分镜 → 成片预览 | [仓库内图片](https://raw.githubusercontent.com/shijue-aid/aid-studio/e09ee1cdafd36521953c9ca39423f7a15f6dc200/references/product/workflow-stages.jpg)（HTTP 200；未视检） |
| [ai-fusion-video](https://github.com/Stonewuu/ai-fusion-video/blob/d8815facab5b1ea6fd784b800b5682497f3f2853/README.md) | `d8815facab5b` | 输入 → Agent 视频任务 → 成片 | 未确认可访问的仓库内图片 |
| [LingGuo-Drama](https://github.com/LingGuoAI/LingGuo-Drama/blob/8a6924adf8142678919b4d9a08b9d60c49dcfbed/README.md) | `8a6924adf814` | 文本 → 任务 → FFmpeg 合成 | 未确认可访问的仓库内图片 |
| [lumenx](https://github.com/alibaba/lumenx/blob/26ce27e051322896a9b1ebb5c93611b5fbf7f9ec/README.md) | `26ce27e05132` | 小说 → 剧本分析 → 角色 → 分镜 → 视频 | [仓库内图片](https://raw.githubusercontent.com/alibaba/lumenx/26ce27e051322896a9b1ebb5c93611b5fbf7f9ec/docs/images/studio-storyboard.jpg)（HTTP 200；未视检） |
| [reveric](https://github.com/looplj/reveric/blob/c17963815109642bfa5bfec40383fe3c13543b37/README.md) | `c17963815109` | 小说剧本 → 智能体 → 画布 / 导演台 → 编辑 | [仓库内图片](https://raw.githubusercontent.com/looplj/reveric/c17963815109642bfa5bfec40383fe3c13543b37/.github/images/canvas.png)（HTTP 200；未视检） |
| [novanova-studio](https://github.com/Swayingleaves/novanova-studio/blob/121bdcde0419ad38ed9830850e8086688a27f207/README.md) | `121bdcde0419` | 创意 → AgentScope 画布 → 异步任务 → 恢复 | [仓库内图片](https://raw.githubusercontent.com/Swayingleaves/novanova-studio/121bdcde0419ad38ed9830850e8086688a27f207/github_images/homepage2-compressed.webp)（HTTP 200；未视检） |
| [StoryGen-Atelier](https://github.com/0xsline/StoryGen-Atelier/blob/033e0c6ea2e54be23209cbaf29875b401e8a2010/README.md) | `033e0c6ea2e5` | 分镜 → Gemini 关键帧 → Veo 片段 → ffmpeg | [仓库内图片](https://raw.githubusercontent.com/0xsline/StoryGen-Atelier/033e0c6ea2e54be23209cbaf29875b401e8a2010/exampleImg/all.png)（HTTP 200；未视检） |
| [TypeTale](https://github.com/TypeTale/TypeTale/blob/7b8a8da2e381b82c02fa4975390298f1486260ad/README.md) | `7b8a8da2e381` | 故事 → 角色 → 模型素材 → 视频 | 未确认可访问的仓库内图片 |

## 逐项复现入口

下面的命令只取得固定代码，不等于完成安装或试跑。先检查对应 README 的依赖、许可证和外部调用条款，按官方安装要求启动并配置模型；统一输入上面的样题，核对分镜、时长、成片、模型位置和日志。没有远程凭证或环境时标为未验证；执行项目的安装脚本前应先了解其作用与资源需求。

### Toonflow-app

机制示意：`无限画布 → 角色与分镜 → 本地部署 / 多模型`。 [固定版本 README](https://github.com/HBAI-Ltd/Toonflow-app/blob/4c38a988cf15864603b322baa1cf23be2e4f1bad/README.md)。

```bash
git clone https://github.com/HBAI-Ltd/Toonflow-app.git
cd Toonflow-app
git checkout 4c38a988cf15864603b322baa1cf23be2e4f1bad
```

动作：根据该版本 README 启动，输入统一样题。通过条件：3 镜头共 15 秒，导出 9:16 MP4，保留镜头、模型参数及日志；本次未验证。

### huobao-drama

机制示意：`创意 → 剧本解析 → 分镜视频 → 剪辑合成`。 [固定版本 README](https://github.com/chatfire-AI/huobao-drama/blob/c624e5b91ea1645ad6fd8737e7167dec4c99d60e/README.md)。

```bash
git clone https://github.com/chatfire-AI/huobao-drama.git
cd huobao-drama
git checkout c624e5b91ea1645ad6fd8737e7167dec4c99d60e
```

动作：根据该版本 README 启动，输入统一样题。通过条件：3 镜头共 15 秒，导出 9:16 MP4，保留镜头、模型参数及日志；本次未验证。

### Jellyfish

机制示意：`项目 → 分镜与一致性管理 → 镜头导出`。 [固定版本 README](https://github.com/Forget-C/Jellyfish/blob/2873f60479e904df7880c81349d8023701bfe3d6/README.md)。

```bash
git clone https://github.com/Forget-C/Jellyfish.git
cd Jellyfish
git checkout 2873f60479e904df7880c81349d8023701bfe3d6
```

动作：根据该版本 README 启动，输入统一样题。通过条件：3 镜头共 15 秒，导出 9:16 MP4，保留镜头、模型参数及日志；本次未验证。

### ArcReel

机制示意：`剧本 → 角色场景资产 → Agent 审核与生成 → 剪映草稿`。 [固定版本 README](https://github.com/ArcReel/ArcReel/blob/429caaf6f4344ca5b02b0a6505ba01d434cb9790/README.md)。

```bash
git clone https://github.com/ArcReel/ArcReel.git
cd ArcReel
git checkout 429caaf6f4344ca5b02b0a6505ba01d434cb9790
```

动作：根据该版本 README 启动，输入统一样题。通过条件：3 镜头共 15 秒，导出 9:16 MP4，保留镜头、模型参数及日志；本次未验证。

### printfilm

机制示意：`需求 → 分镜 → 分阶段生成 → 缺失素材补齐`。 [固定版本 README](https://github.com/yi1108/printfilm/blob/08ca2b663aac3b85fd3239b9f03595de2e42ff36/README.md)。

```bash
git clone https://github.com/yi1108/printfilm.git
cd printfilm
git checkout 08ca2b663aac3b85fd3239b9f03595de2e42ff36
```

动作：根据该版本 README 启动，输入统一样题。通过条件：3 镜头共 15 秒，导出 9:16 MP4，保留镜头、模型参数及日志；本次未验证。

### dramaclaw

机制示意：`文本 → Agent 确认 → 制片流水线 → 片段`。 [固定版本 README](https://github.com/dramaclaw/dramaclaw/blob/f7327fcaab0a8db7e23ed01742d6196ff6d7c342/README.md)。

```bash
git clone https://github.com/dramaclaw/dramaclaw.git
cd dramaclaw
git checkout f7327fcaab0a8db7e23ed01742d6196ff6d7c342
```

动作：根据该版本 README 启动，输入统一样题。通过条件：3 镜头共 15 秒，导出 9:16 MP4，保留镜头、模型参数及日志；本次未验证。

### moyin-creator

机制示意：`剧本解析 → 角色参考图 → 分镜 → 批量生成`。 [固定版本 README](https://github.com/MemeCalculate/moyin-creator/blob/09126b4731b913a080cd8af54ec52ecd670fd2d1/README.md)。

```bash
git clone https://github.com/MemeCalculate/moyin-creator.git
cd moyin-creator
git checkout 09126b4731b913a080cd8af54ec52ecd670fd2d1
```

动作：根据该版本 README 启动，输入统一样题。通过条件：3 镜头共 15 秒，导出 9:16 MP4，保留镜头、模型参数及日志；本次未验证。

### LocalMiniDrama

机制示意：`故事 → 分镜 → 视频`。 [固定版本 README](https://github.com/xuanyustudio/LocalMiniDrama/blob/534a7b64e1310db0230bdda846893776afadc931/README.md)。

```bash
git clone https://github.com/xuanyustudio/LocalMiniDrama.git
cd LocalMiniDrama
git checkout 534a7b64e1310db0230bdda846893776afadc931
```

动作：根据该版本 README 启动，输入统一样题。通过条件：3 镜头共 15 秒，导出 9:16 MP4，保留镜头、模型参数及日志；本次未验证。

### BigBanana-AI-Director

机制示意：`剧本 → 资产 → 首尾关键帧 → 视频`。 [固定版本 README](https://github.com/shuyu-labs/BigBanana-AI-Director/blob/6770a5f204be250b3ceff7028755f1dc576ed181/README.md)。

```bash
git clone https://github.com/shuyu-labs/BigBanana-AI-Director.git
cd BigBanana-AI-Director
git checkout 6770a5f204be250b3ceff7028755f1dc576ed181
```

动作：根据该版本 README 启动，输入统一样题。通过条件：3 镜头共 15 秒，导出 9:16 MP4，保留镜头、模型参数及日志；本次未验证。

### open-ai-canvas

机制示意：`小说 → 拆集 → 人物 → 分镜 → 视频 / 时间线`。 [固定版本 README](https://github.com/ddcat-ai/open-ai-canvas/blob/1d30d601eecaa2645fd9bdd430836d72417353e6/README.md)。

```bash
git clone https://github.com/ddcat-ai/open-ai-canvas.git
cd open-ai-canvas
git checkout 1d30d601eecaa2645fd9bdd430836d72417353e6
```

动作：根据该版本 README 启动，输入统一样题。通过条件：3 镜头共 15 秒，导出 9:16 MP4，保留镜头、模型参数及日志；本次未验证。

### ai_story

机制示意：`故事 → 素材 → 视频拼接`。 [固定版本 README](https://github.com/xhongc/ai_story/blob/c6fce27af32f4b433dddc5872ceff0002211e0fa/README.md)。

```bash
git clone https://github.com/xhongc/ai_story.git
cd ai_story
git checkout c6fce27af32f4b433dddc5872ceff0002211e0fa
```

动作：根据该版本 README 启动，输入统一样题。通过条件：3 镜头共 15 秒，导出 9:16 MP4，保留镜头、模型参数及日志；本次未验证。

### AIComicBuilder

机制示意：`剧本 → 角色 → 分镜 → 动态漫画`。 [固定版本 README](https://github.com/LingyiChen-AI/AIComicBuilder/blob/e01e7dd501131922fb5051ec36926271d394b4d3/README.md)。

```bash
git clone https://github.com/LingyiChen-AI/AIComicBuilder.git
cd AIComicBuilder
git checkout e01e7dd501131922fb5051ec36926271d394b4d3
```

动作：根据该版本 README 启动，输入统一样题。通过条件：3 镜头共 15 秒，导出 9:16 MP4，保留镜头、模型参数及日志；本次未验证。

### aid-studio

机制示意：`剧本 → 角色场景 → 分镜 → 成片预览`。 [固定版本 README](https://github.com/shijue-aid/aid-studio/blob/e09ee1cdafd36521953c9ca39423f7a15f6dc200/README.md)。

```bash
git clone https://github.com/shijue-aid/aid-studio.git
cd aid-studio
git checkout e09ee1cdafd36521953c9ca39423f7a15f6dc200
```

动作：根据该版本 README 启动，输入统一样题。通过条件：3 镜头共 15 秒，导出 9:16 MP4，保留镜头、模型参数及日志；本次未验证。

### ai-fusion-video

机制示意：`输入 → Agent 视频任务 → 成片`。 [固定版本 README](https://github.com/Stonewuu/ai-fusion-video/blob/d8815facab5b1ea6fd784b800b5682497f3f2853/README.md)。

```bash
git clone https://github.com/Stonewuu/ai-fusion-video.git
cd ai-fusion-video
git checkout d8815facab5b1ea6fd784b800b5682497f3f2853
```

动作：根据该版本 README 启动，输入统一样题。通过条件：3 镜头共 15 秒，导出 9:16 MP4，保留镜头、模型参数及日志；本次未验证。

### LingGuo-Drama

机制示意：`文本 → 任务 → FFmpeg 合成`。 [固定版本 README](https://github.com/LingGuoAI/LingGuo-Drama/blob/8a6924adf8142678919b4d9a08b9d60c49dcfbed/README.md)。

```bash
git clone https://github.com/LingGuoAI/LingGuo-Drama.git
cd LingGuo-Drama
git checkout 8a6924adf8142678919b4d9a08b9d60c49dcfbed
```

动作：根据该版本 README 启动，输入统一样题。通过条件：3 镜头共 15 秒，导出 9:16 MP4，保留镜头、模型参数及日志；本次未验证。

### lumenx

机制示意：`小说 → 剧本分析 → 角色 → 分镜 → 视频`。 [固定版本 README](https://github.com/alibaba/lumenx/blob/26ce27e051322896a9b1ebb5c93611b5fbf7f9ec/README.md)。

```bash
git clone https://github.com/alibaba/lumenx.git
cd lumenx
git checkout 26ce27e051322896a9b1ebb5c93611b5fbf7f9ec
```

动作：根据该版本 README 启动，输入统一样题。通过条件：3 镜头共 15 秒，导出 9:16 MP4，保留镜头、模型参数及日志；本次未验证。

### reveric

机制示意：`小说剧本 → 智能体 → 画布 / 导演台 → 编辑`。 [固定版本 README](https://github.com/looplj/reveric/blob/c17963815109642bfa5bfec40383fe3c13543b37/README.md)。

```bash
git clone https://github.com/looplj/reveric.git
cd reveric
git checkout c17963815109642bfa5bfec40383fe3c13543b37
```

动作：根据该版本 README 启动，输入统一样题。通过条件：3 镜头共 15 秒，导出 9:16 MP4，保留镜头、模型参数及日志；本次未验证。

### novanova-studio

机制示意：`创意 → AgentScope 画布 → 异步任务 → 恢复`。 [固定版本 README](https://github.com/Swayingleaves/novanova-studio/blob/121bdcde0419ad38ed9830850e8086688a27f207/README.md)。

```bash
git clone https://github.com/Swayingleaves/novanova-studio.git
cd novanova-studio
git checkout 121bdcde0419ad38ed9830850e8086688a27f207
```

动作：根据该版本 README 启动，输入统一样题。通过条件：3 镜头共 15 秒，导出 9:16 MP4，保留镜头、模型参数及日志；本次未验证。

### StoryGen-Atelier

机制示意：`分镜 → Gemini 关键帧 → Veo 片段 → ffmpeg`。 [固定版本 README](https://github.com/0xsline/StoryGen-Atelier/blob/033e0c6ea2e54be23209cbaf29875b401e8a2010/README.md)。

```bash
git clone https://github.com/0xsline/StoryGen-Atelier.git
cd StoryGen-Atelier
git checkout 033e0c6ea2e54be23209cbaf29875b401e8a2010
```

动作：根据该版本 README 启动，输入统一样题。通过条件：3 镜头共 15 秒，导出 9:16 MP4，保留镜头、模型参数及日志；本次未验证。

### TypeTale

机制示意：`故事 → 角色 → 模型素材 → 视频`。 [固定版本 README](https://github.com/TypeTale/TypeTale/blob/7b8a8da2e381b82c02fa4975390298f1486260ad/README.md)。

```bash
git clone https://github.com/TypeTale/TypeTale.git
cd TypeTale
git checkout 7b8a8da2e381b82c02fa4975390298f1486260ad
```

动作：根据该版本 README 启动，输入统一样题。通过条件：3 镜头共 15 秒，导出 9:16 MP4，保留镜头、模型参数及日志；本次未验证。

## 建议优先验证的可移植机制

**任务与镜头级持久化加恢复**：每个镜头保存 input_hash、shot_id、版本、模型、远程任务 ID、状态、产物位置、计费与审核结果。遇到超时先查原远程任务状态，再决定取回、人工确认或重试；供应商不支持任务查询或幂等时，不能保证不会重复调用或收费。人工退回保留旧版本，只重做受影响镜头。这是建议机制，是否可在现有客户端实现还需验证。

正常：样题 → 分镜 → 人工确认 → 生成片段 → 合成与验收。  
超时：保存任务编号 → 查询远端 → 取回 / 明确失败后重试 → 合成。  
退回：定位镜头 → 保留旧版 → 重做受影响镜头 → 复审。
