# 20 个短剧工作台：固定版本的部署、模型和恢复证据

检索日：2026-12-13。每项的 GitHub 链接固定到本次取得的 HEAD README；下列全为“文档可见”，均未证明本机运行、自动本地/远程路由、智能体实际交接、供应商状态查询或安全幂等恢复。未知指当前资料未充分证明，并非不存在。模型调用和存储位置分别标注。

| 项目 / 固定版本 | 客户端或部署 | 模型及推理位置 | 数据、交接、恢复 | 可借鉴 / 限制 |
|---|---|---|---|---|
| [Toonflow-app](https://github.com/HBAI-Ltd/Toonflow-app/blob/4c38a988cf15864603b322baa1cf23be2e4f1bad/README.md) `4c38a988cf15` | macOS 客户端 / Docker | README 明列本地大模型、在线 API；自动按任务路由未证 | 项目和配置保存在本地客户端或容器数据卷；任务级恢复未证 | README 明列自由接入模型、本地部署与工作目录。 |
| [huobao-drama](https://github.com/chatfire-AI/huobao-drama/blob/c624e5b91ea1645ad6fd8737e7167dec4c99d60e/README.md) `c624e5b91ea1` | Node 前后端 / 客户端 | OpenAI 兼容、Gemini；本地模型实测未知 | SQLite + data 资源；Agent 角色可见；幂等恢复未知 | 内置 4 个 Mastra Agent；多角色存在不等于已证明交接。 |
| [Jellyfish](https://github.com/Forget-C/Jellyfish/blob/2873f60479e904df7880c81349d8023701bfe3d6/README.md) `2873f60479e9` | 本地 Docker Compose | 连接图像与视频模型；推理位置、自动路由未证 | 共享素材库；画布助手提议供人审核；故障恢复未知 | MCP 可从外部客户端读、编辑、运行画布。 |
| [ArcReel](https://github.com/ArcReel/ArcReel/blob/429caaf6f4344ca5b02b0a6505ba01d434cb9790/README.md) `429caaf6f434` | 本地 Compose / 浏览器 | 配置文本、图像、视频能力；本地推理未知 | Agent 编排与人工审改、阶段重新生成可见；存储及异常恢复未知 | 本地 Compose 默认暴露地址需自行理解 README 的访问说明。 |
| [printfilm](https://github.com/yi1108/printfilm/blob/08ca2b663aac3b85fd3239b9f03595de2e42ff36/README.md) `08ca2b663aac` | 本地 Compose / 浏览器 | 开源版默认远程 TokenFree API；本地推理未证 | PostgreSQL + Redis；可恢复项目与补齐缺失素材；防重复调用未知 | 无 Key 的 ARK_MOCK 仅能看界面，不能证明生成。 |
| [dramaclaw](https://github.com/dramaclaw/dramaclaw/blob/f7327fcaab0a8db7e23ed01742d6196ff6d7c342/README.md) `f7327fcaab0a` | 自托管 / 容器 | OpenAI 兼容网关；本地推理端点和远程实现需配置与实测 | SQLite + 挂载文件；Agent 规划并经确认执行；失败恢复未知 | README 有内置 Agent 与外部 MCP；请核对 Elastic License 2.0。 |
| [moyin-creator](https://github.com/MemeCalculate/moyin-creator/blob/09126b4731b913a080cd8af54ec52ecd670fd2d1/README.md) `09126b4731b9` | 浏览器或桌面应用，具体环境待核 | 多服务商 API；本地推理未证 | 多任务队列与自动重试为文档声明；数据持久化位置未证 | 自动重试不等于供应商任务幂等或免重复计费。 |
| [LocalMiniDrama](https://github.com/xuanyustudio/LocalMiniDrama/blob/534a7b64e1310db0230bdda846893776afadc931/README.md) `534a7b64e131` | 本地客户端 / Node 后端 | README 表格支持 Ollama 与远程接口；自动选模未证 | SQLite + 本地文件；步骤限次重试、日志与整组重跑为文档声明 | 调用远程模型仍可能发送输入；本地存储不等于所有推理离线。 |
| [BigBanana-AI-Director](https://github.com/shuyu-labs/BigBanana-AI-Director/blob/6770a5f204be250b3ceff7028755f1dc576ed181/README.md) `6770a5f204be` | Electron / 浏览器 / Docker | 默认远程 AntSK，可配置 OpenAI、Google；本地推理未证 | 项目主要存 IndexedDB；渲染进度和日志可见；失败恢复未知 | 输出/API 商业授权单独核查；本地存储不证明数据不出站。 |
| [open-ai-canvas](https://github.com/ddcat-ai/open-ai-canvas/blob/1d30d601eecaa2645fd9bdd430836d72417353e6/README.md) `1d30d601eeca` | 自部署工作台 | 可配置模型渠道，推理地点取决于渠道；本地推理未证 | Agent + 画布；异步队列、进度、日志、取消/重试为文档声明 | 任务重试不证明幂等与避免重复计费。 |
| [ai_story](https://github.com/xhongc/ai_story/blob/c6fce27af32f4b433dddc5872ceff0002211e0fa/README.md) `c6fce27af32f` | Docker / Web | OpenAI、Claude 等多模型；本地推理未证 | Redis 队列；脚本历史版本、图像进度与失败自动重试为文档声明 | 失败重试与持久化恢复、调用幂等为不同能力。 |
| [AIComicBuilder](https://github.com/LingyiChen-AI/AIComicBuilder/blob/e01e7dd501131922fb5051ec36926271d394b4d3/README.md) `e01e7dd50113` | 本地 Web 项目 | OpenAI、Gemini 等远程服务；本地推理未证 | SQLite 数据库在 ./data；未证任务级恢复 | 按项目配置模型不等于自动路由或多智能体。 |
| [aid-studio](https://github.com/shijue-aid/aid-studio/blob/e09ee1cdafd36521953c9ca39423f7a15f6dc200/README.md) `e09ee1cdafd3` | Linux 服务器 / Web 后台 | 配置供应商与模型能力；本地推理未证 | MySQL / Redis；后台有任务与 Agent 界面；恢复能力未证 | 3D 预演还需单独计算节点。 |
| [ai-fusion-video](https://github.com/Stonewuu/ai-fusion-video/blob/d8815facab5b1ea6fd784b800b5682497f3f2853/README.md) `d8815facab5b` | 自部署 Java / Web | Ollama、OpenAI 兼容及其他服务；按能力选模型，自动路由未证 | MySQL / Redis；媒体可本地或 S3；Agent 可调用工具及委派子智能体 | 对话显示进度；持久化与故障恢复的端到端效果未实测。 |
| [LingGuo-Drama](https://github.com/LingGuoAI/LingGuo-Drama/blob/8a6924adf8142678919b4d9a08b9d60c49dcfbed/README.md) `8a6924adf814` | Docker Compose / 本地后端 | AI 生成服务的具体推理位置待核 | MySQL、Redis + Asynq 异步任务；故障恢复和幂等未知 | 有队列不是证明能在进程中断后正确恢复。 |
| [lumenx](https://github.com/alibaba/lumenx/blob/26ce27e051322896a9b1ebb5c93611b5fbf7f9ec/README.md) `26ce27e05132` | 本地 Web / Studio | DashScope 等云 API；本地推理未证 | 配置保存在 ~/.lumen-x/config.json；业务数据和恢复待查 | 可选 OSS 媒体镜像；不要公开本机私有配置。 |
| [reveric](https://github.com/looplj/reveric/blob/c17963815109642bfa5bfec40383fe3c13543b37/README.md) `c17963815109` | 本地优先桌面工作台 | README 提供远程厂商、自建网关；本地模型与自动路由待证 | 作品本地 SQLite；Agent 可操作多个模块；恢复和幂等未知 | 项目对收费部署/二开有单独授权条件，需核对 LICENSE。 |
| [novanova-studio](https://github.com/Swayingleaves/novanova-studio/blob/121bdcde0419ad38ed9830850e8086688a27f207/README.md) `121bdcde0419` | 自部署 Web 前后端 | 模型渠道聚合，远程可见；本地推理与自动路由未证 | PostgreSQL + Redis Stream + SSE；任务锁、取消、失败恢复为文档声明 | 仅文档证据；供应商端是否有任务查询与幂等未知。 |
| [StoryGen-Atelier](https://github.com/0xsline/StoryGen-Atelier/blob/033e0c6ea2e54be23209cbaf29875b401e8a2010/README.md) `033e0c6ea2e5` | 本地 Node / Web | Gemini、可选 MiniMax API；本地推理未证 | SQLite 持久化视频与分镜日志；失败恢复未证 | 记录可导出，但日志存在不证明可断点续跑。 |
| [TypeTale](https://github.com/TypeTale/TypeTale/blob/7b8a8da2e381b82c02fa4975390298f1486260ad/README.md) `7b8a8da2e381` | 桌面端（系统兼容以官方版本为准） | 阿里云、OpenAI、Gemini 与自定义平台；本地推理与自动路由未证 | 文档描述个人知识库存图/视频和提示词、可视化工作流；任务恢复待证 | 更新日志不等同当前版本在本机可用。 |

## 统一样题实测与边界

- 统一样题：15 秒竖屏、无口播、便利店顾客忘带钱包而店员协助找回；3 镜头，每镜画面、短字幕、时长，合计 15 秒，不使用真实品牌。
- 2026-12-13 本机 qwen3:4b（`--think=false`）120.03 秒超时，无可用输出。
- 同一故事、不同措辞的提示词下，`deepseek-r1:1.5b` 42.17 秒得到 3 镜头，但总时长只有 9 秒，且“顾客没带钱包”与后续钱包出现的故事连续性有疑问，未通过验收。
- 上述属于 Ollama 单模型文字基线，不是任何工作台实测；本地环境 Docker daemon 未连接且 compose 插件缺失，未完成前三项目、本地远程联动、交接或故障注入测试。
- 不向外部平台发送任何账号凭证或真实客户资料；如需复现，一律先用脱敏样题，且先审阅项目安装脚本、许可与资源要求。

## 可执行的最小复验

1. 逐仓库固定到表列提交，核对 `LICENSE`、项目依赖及模型许可；勿因总分抵消非商用限制。
2. 先用同一模型、同一输入和验收表运行单模型基线，记录启动/等待/失败时间、版本、输出和人工修改。
3. 在项目配置本地模型后记录模型 ID 与任务输出，单独配置远程服务并确认发送哪些数据；手动选模与自动路由分开记录。
4. 在可控测试环境模拟超时和人工退回，记录原任务 ID、已保存文件、查询结果和重试次数；供应商不提供幂等键或状态查询时，不能声称免重复计费。
5. 对未找到证据的评分子项标未知并说明，不应由 Star 或营销描述补足。

## 官方项目内的界面截图入口

以下图片地址由该项目 README 引用并在本轮以 HTTP HEAD 返回 200；这只确认文件存在和响应类型，不代表我们已目视检查、界面由当前运行版本生成，或功能已通过实测。第三方图像的转载权限应以仓库的资源许可为准。

| 项目 | 固定版本截图入口 |
|---|---|
| Toonflow-app | [官方仓库截图文件](https://raw.githubusercontent.com/HBAI-Ltd/Toonflow-app/4c38a988cf15864603b322baa1cf23be2e4f1bad/docs/images/screenshots/trumanMapTimeline.webp) |
| huobao-drama | [官方仓库截图文件](https://raw.githubusercontent.com/chatfire-AI/huobao-drama/c624e5b91ea1645ad6fd8737e7167dec4c99d60e/docs/screenshots/02-create-drama.png) |
| Jellyfish | [官方仓库截图文件](https://raw.githubusercontent.com/Forget-C/Jellyfish/2873f60479e904df7880c81349d8023701bfe3d6/docs/img/canvas-walkthrough.gif) |
| ArcReel | [官方仓库截图文件](https://raw.githubusercontent.com/ArcReel/ArcReel/429caaf6f4344ca5b02b0a6505ba01d434cb9790/docs/assets/screenshots/hero.webp) |
| printfilm | [官方仓库截图文件](https://raw.githubusercontent.com/yi1108/printfilm/08ca2b663aac3b85fd3239b9f03595de2e42ff36/docs/images/image-20260910-studio.png) |
| dramaclaw | [官方仓库截图文件](https://raw.githubusercontent.com/dramaclaw/dramaclaw/f7327fcaab0a8db7e23ed01742d6196ff6d7c342/assets/readme/previz-canvas-node.gif) |
| moyin-creator | 本轮未取得可访问截图 |
| LocalMiniDrama | [官方仓库截图文件](https://raw.githubusercontent.com/xuanyustudio/LocalMiniDrama/534a7b64e1310db0230bdda846893776afadc931/%E9%A1%B9%E7%9B%AE%E6%88%AA%E5%9B%BE/%E7%94%BB%E5%B8%83%E6%A8%A1%E5%BC%8F.png) |
| BigBanana-AI-Director | [官方仓库截图文件](https://raw.githubusercontent.com/shuyu-labs/BigBanana-AI-Director/6770a5f204be250b3ceff7028755f1dc576ed181/images/%E9%A1%B9%E7%9B%AE%E7%AE%A1%E7%90%86.png) |
| open-ai-canvas | [官方仓库截图文件](https://raw.githubusercontent.com/ddcat-ai/open-ai-canvas/1d30d601eecaa2645fd9bdd430836d72417353e6/assets/screenshots/storyboard.jpg) |
| ai_story | [官方仓库截图文件](https://raw.githubusercontent.com/xhongc/ai_story/c6fce27af32f4b433dddc5872ceff0002211e0fa/docs/images/sota.jpg) |
| AIComicBuilder | [官方仓库截图文件](https://raw.githubusercontent.com/LingyiChen-AI/AIComicBuilder/e01e7dd501131922fb5051ec36926271d394b4d3/images/demo/%E5%88%86%E9%9B%86%E7%AE%A1%E7%90%86.png) |
| aid-studio | [官方仓库截图文件](https://raw.githubusercontent.com/shijue-aid/aid-studio/e09ee1cdafd36521953c9ca39423f7a15f6dc200/references/product/workflow-stages.jpg) |
| ai-fusion-video | 本轮未取得可访问截图 |
| LingGuo-Drama | 本轮未取得可访问截图 |
| lumenx | [官方仓库截图文件](https://raw.githubusercontent.com/alibaba/lumenx/26ce27e051322896a9b1ebb5c93611b5fbf7f9ec/docs/images/studio-storyboard.jpg) |
| reveric | [官方仓库截图文件](https://raw.githubusercontent.com/looplj/reveric/c17963815109642bfa5bfec40383fe3c13543b37/.github/images/canvas.png) |
| novanova-studio | [官方仓库截图文件](https://raw.githubusercontent.com/Swayingleaves/novanova-studio/121bdcde0419ad38ed9830850e8086688a27f207/github_images/homepage2-compressed.webp) |
| StoryGen-Atelier | [官方仓库截图文件](https://raw.githubusercontent.com/0xsline/StoryGen-Atelier/033e0c6ea2e54be23209cbaf29875b401e8a2010/exampleImg/all.png) |
| TypeTale | 本轮未取得可访问截图 |
