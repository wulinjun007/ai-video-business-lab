# AI 短剧工作流：GitHub 检索记录

检索日期：2026-12-13（Asia/Shanghai）。统一样题：15 秒无口播竖屏视频，便利店顾客忘带钱包，店员协助找回；输出 3 个镜头、中文短字幕和 9:16 MP4，时长合计 15 秒，不含真实品牌，保留分镜和生成参数。

GitHub API 实查查询 `ai short drama video generator`、`ai video generator workflow` 等，按 stars 降序；继续查时 API 返回 403 限流。另检索 `AI 短剧 漫剧 本地 AI workflow GitHub`、`AI short drama creator workflow` 并查看仓库原始 README。以下 20 个为 [Awesome AI Drama 一站式平台列表](https://github.com/DU8866-nice/awesome-ai-drama) 的 2026-12-09 星标快照前 20，按该目录星标降序，后续逐一读取了官方 README；这是候选发现与人气参考，不是全站穷尽结果，也不是综合质量排名。

用户要求的 40% 业务适配 / 30% 本地远程协同 / 20% 追踪恢复 / 10% 维护许可综合打分需要分别检查证据与统一样题运行；目前没有完成，缺失不得记为满分、也不把未知硬记为 0 冒充结论。全部能力和图解为各项目文档可见的声明，均未验证实际模型切换、Agent 交接、故障恢复和成本。Stars 不等于质量。

| 人气顺序 | 官方项目及版本线索 | 目录星标快照 | 可借鉴工作步骤（机制示意） |
|---|---|---:|---|
| 1 | [Toonflow-app](https://github.com/HBAI-Ltd/Toonflow-app/blob/master/README.md) · 4c38a988cf15 | 24.0k | 无限画布 → 角色与分镜 → 本地部署 / 多模型 |
| 2 | [huobao-drama](https://github.com/chatfire-AI/huobao-drama/blob/main/README.md) · c624e5b91ea1 | 18.3k | 创意 → 剧本解析 → 分镜视频 → 剪辑合成 |
| 3 | [Jellyfish](https://github.com/Forget-C/Jellyfish/blob/main/README.md) · HEAD 未取得 | 7.6k | 项目 → 分镜与一致性管理 → 镜头导出 |
| 4 | [ArcReel](https://github.com/ArcReel/ArcReel/blob/main/README.md) · 429caaf6f434 | 7.4k | 剧本 → 角色场景资产 → Agent 审核与生成 → 剪映草稿 |
| 5 | [printfilm](https://github.com/yi1108/printfilm/blob/main/README.md) · 08ca2b663aac | 7.1k | 需求 → 分镜 → 分阶段生成 → 缺失素材补齐 |
| 6 | [dramaclaw](https://github.com/dramaclaw/dramaclaw/blob/main/README.md) · HEAD 未取得 | 6.7k | 文本 → Agent 确认 → 制片流水线 → 片段 |
| 7 | [moyin-creator](https://github.com/MemeCalculate/moyin-creator/blob/main/README.md) · HEAD 未取得 | 4.9k | 剧本解析 → 角色参考图 → 分镜 → 批量生成 |
| 8 | [LocalMiniDrama](https://github.com/xuanyustudio/LocalMiniDrama/blob/main/README.md) · 534a7b64e131 | 2.6k | 故事 → 分镜 → 视频 |
| 9 | [BigBanana-AI-Director](https://github.com/shuyu-labs/BigBanana-AI-Director/blob/main/README.md) · HEAD 未取得 | 2.5k | 剧本 → 资产 → 首尾关键帧 → 视频 |
| 10 | [open-ai-canvas](https://github.com/ddcat-ai/open-ai-canvas/blob/main/README.md) · HEAD 未取得 | 2.2k | 小说 → 拆集 → 人物 → 分镜 → 视频 / 时间线 |
| 11 | [ai_story](https://github.com/xhongc/ai_story/blob/main/README.md) · c6fce27af32f | 2.2k | 故事 → 素材 → 视频拼接 |
| 12 | [AIComicBuilder](https://github.com/LingyiChen-AI/AIComicBuilder/blob/main/README.md) · e01e7dd50113 | 2.0k | 剧本 → 角色 → 分镜 → 动态漫画 |
| 13 | [aid-studio](https://github.com/shijue-aid/aid-studio/blob/main/README.md) · e09ee1cdafd3 | 2.0k | 剧本 → 角色场景 → 分镜 → 成片预览 |
| 14 | [ai-fusion-video](https://github.com/Stonewuu/ai-fusion-video/blob/main/README.md) · d8815facab5b | 1.9k | 输入 → Agent 视频任务 → 成片 |
| 15 | [LingGuo-Drama](https://github.com/LingGuoAI/LingGuo-Drama/blob/main/README.md) · HEAD 未取得 | 1.7k | 文本 → 任务 → FFmpeg 合成 |
| 16 | [lumenx](https://github.com/alibaba/lumenx/blob/main/README.md) · HEAD 未取得 | 1.5k | 小说 → 剧本分析 → 角色 → 分镜 → 视频 |
| 17 | [reveric](https://github.com/looplj/reveric/blob/master/README.md) · c17963815109 | 1.1k | 小说剧本 → 智能体 → 画布 / 导演台 → 编辑 |
| 18 | [novanova-studio](https://github.com/Swayingleaves/novanova-studio/blob/master/README.md) · 121bdcde0419 | 1.1k | 创意 → AgentScope 画布 → 异步任务 → 恢复 |
| 19 | [StoryGen-Atelier](https://github.com/0xsline/StoryGen-Atelier/blob/main/README.md) · HEAD 未取得 | 1.0k | 分镜 → Gemini 关键帧 → Veo 片段 → ffmpeg |
| 20 | [TypeTale](https://github.com/TypeTale/TypeTale/blob/main/README.md) · HEAD 未取得 | 928 | 故事 → 角色 → 模型素材 → 视频 |

版本说明：带哈希者是本次 git ls-remote HEAD 查询所得前 12 位；README 来自对应活动分支且没有固定到哈希，故哈希只能作为检索线索，不能作为逐文件锁定证明；其余 HEAD 查询失败。上述目录说明及星标是其 2026-12-09 快照，可能已变。

## 每项机制示意与复制入口

以下箭头仅重绘文档所述阶段；不代表均有自动分工、自动选模或恢复。各项目的可执行启动命令以对应 README 为准，不能仅凭克隆声称试跑完成。

### 1. Toonflow-app
`无限画布 → 角色与分镜 → 本地部署 / 多模型`
官方材料：[Toonflow-app README](https://github.com/HBAI-Ltd/Toonflow-app/blob/master/README.md)。
复制入口：`git clone https://github.com/HBAI-Ltd/Toonflow-app.git`；输入统一样题，按 README 启动并完成项目与模型配置，检查能否产出分镜、保留记录；尚未实跑，完成视频/失败恢复是否通过未知。

### 2. huobao-drama
`创意 → 剧本解析 → 分镜视频 → 剪辑合成`
官方材料：[huobao-drama README](https://github.com/chatfire-AI/huobao-drama/blob/main/README.md)。
复制入口：`git clone https://github.com/chatfire-AI/huobao-drama.git`；输入统一样题，按 README 启动并完成项目与模型配置，检查能否产出分镜、保留记录；尚未实跑，完成视频/失败恢复是否通过未知。

### 3. Jellyfish
`项目 → 分镜与一致性管理 → 镜头导出`
官方材料：[Jellyfish README](https://github.com/Forget-C/Jellyfish/blob/main/README.md)。
复制入口：`git clone https://github.com/Forget-C/Jellyfish.git`；输入统一样题，按 README 启动并完成项目与模型配置，检查能否产出分镜、保留记录；尚未实跑，完成视频/失败恢复是否通过未知。

### 4. ArcReel
`剧本 → 角色场景资产 → Agent 审核与生成 → 剪映草稿`
官方材料：[ArcReel README](https://github.com/ArcReel/ArcReel/blob/main/README.md)。
复制入口：`git clone https://github.com/ArcReel/ArcReel.git`；输入统一样题，按 README 启动并完成项目与模型配置，检查能否产出分镜、保留记录；尚未实跑，完成视频/失败恢复是否通过未知。

### 5. printfilm
`需求 → 分镜 → 分阶段生成 → 缺失素材补齐`
官方材料：[printfilm README](https://github.com/yi1108/printfilm/blob/main/README.md)。
复制入口：`git clone https://github.com/yi1108/printfilm.git`；输入统一样题，按 README 启动并完成项目与模型配置，检查能否产出分镜、保留记录；尚未实跑，完成视频/失败恢复是否通过未知。

### 6. dramaclaw
`文本 → Agent 确认 → 制片流水线 → 片段`
官方材料：[dramaclaw README](https://github.com/dramaclaw/dramaclaw/blob/main/README.md)。
复制入口：`git clone https://github.com/dramaclaw/dramaclaw.git`；输入统一样题，按 README 启动并完成项目与模型配置，检查能否产出分镜、保留记录；尚未实跑，完成视频/失败恢复是否通过未知。

### 7. moyin-creator
`剧本解析 → 角色参考图 → 分镜 → 批量生成`
官方材料：[moyin-creator README](https://github.com/MemeCalculate/moyin-creator/blob/main/README.md)。
复制入口：`git clone https://github.com/MemeCalculate/moyin-creator.git`；输入统一样题，按 README 启动并完成项目与模型配置，检查能否产出分镜、保留记录；尚未实跑，完成视频/失败恢复是否通过未知。

### 8. LocalMiniDrama
`故事 → 分镜 → 视频`
官方材料：[LocalMiniDrama README](https://github.com/xuanyustudio/LocalMiniDrama/blob/main/README.md)。
复制入口：`git clone https://github.com/xuanyustudio/LocalMiniDrama.git`；输入统一样题，按 README 启动并完成项目与模型配置，检查能否产出分镜、保留记录；尚未实跑，完成视频/失败恢复是否通过未知。

### 9. BigBanana-AI-Director
`剧本 → 资产 → 首尾关键帧 → 视频`
官方材料：[BigBanana-AI-Director README](https://github.com/shuyu-labs/BigBanana-AI-Director/blob/main/README.md)。
复制入口：`git clone https://github.com/shuyu-labs/BigBanana-AI-Director.git`；输入统一样题，按 README 启动并完成项目与模型配置，检查能否产出分镜、保留记录；尚未实跑，完成视频/失败恢复是否通过未知。

### 10. open-ai-canvas
`小说 → 拆集 → 人物 → 分镜 → 视频 / 时间线`
官方材料：[open-ai-canvas README](https://github.com/ddcat-ai/open-ai-canvas/blob/main/README.md)。
复制入口：`git clone https://github.com/ddcat-ai/open-ai-canvas.git`；输入统一样题，按 README 启动并完成项目与模型配置，检查能否产出分镜、保留记录；尚未实跑，完成视频/失败恢复是否通过未知。

### 11. ai_story
`故事 → 素材 → 视频拼接`
官方材料：[ai_story README](https://github.com/xhongc/ai_story/blob/main/README.md)。
复制入口：`git clone https://github.com/xhongc/ai_story.git`；输入统一样题，按 README 启动并完成项目与模型配置，检查能否产出分镜、保留记录；尚未实跑，完成视频/失败恢复是否通过未知。

### 12. AIComicBuilder
`剧本 → 角色 → 分镜 → 动态漫画`
官方材料：[AIComicBuilder README](https://github.com/LingyiChen-AI/AIComicBuilder/blob/main/README.md)。
复制入口：`git clone https://github.com/LingyiChen-AI/AIComicBuilder.git`；输入统一样题，按 README 启动并完成项目与模型配置，检查能否产出分镜、保留记录；尚未实跑，完成视频/失败恢复是否通过未知。

### 13. aid-studio
`剧本 → 角色场景 → 分镜 → 成片预览`
官方材料：[aid-studio README](https://github.com/shijue-aid/aid-studio/blob/main/README.md)。
复制入口：`git clone https://github.com/shijue-aid/aid-studio.git`；输入统一样题，按 README 启动并完成项目与模型配置，检查能否产出分镜、保留记录；尚未实跑，完成视频/失败恢复是否通过未知。

### 14. ai-fusion-video
`输入 → Agent 视频任务 → 成片`
官方材料：[ai-fusion-video README](https://github.com/Stonewuu/ai-fusion-video/blob/main/README.md)。
复制入口：`git clone https://github.com/Stonewuu/ai-fusion-video.git`；输入统一样题，按 README 启动并完成项目与模型配置，检查能否产出分镜、保留记录；尚未实跑，完成视频/失败恢复是否通过未知。

### 15. LingGuo-Drama
`文本 → 任务 → FFmpeg 合成`
官方材料：[LingGuo-Drama README](https://github.com/LingGuoAI/LingGuo-Drama/blob/main/README.md)。
复制入口：`git clone https://github.com/LingGuoAI/LingGuo-Drama.git`；输入统一样题，按 README 启动并完成项目与模型配置，检查能否产出分镜、保留记录；尚未实跑，完成视频/失败恢复是否通过未知。

### 16. lumenx
`小说 → 剧本分析 → 角色 → 分镜 → 视频`
官方材料：[lumenx README](https://github.com/alibaba/lumenx/blob/main/README.md)。
复制入口：`git clone https://github.com/alibaba/lumenx.git`；输入统一样题，按 README 启动并完成项目与模型配置，检查能否产出分镜、保留记录；尚未实跑，完成视频/失败恢复是否通过未知。

### 17. reveric
`小说剧本 → 智能体 → 画布 / 导演台 → 编辑`
官方材料：[reveric README](https://github.com/looplj/reveric/blob/master/README.md)。
复制入口：`git clone https://github.com/looplj/reveric.git`；输入统一样题，按 README 启动并完成项目与模型配置，检查能否产出分镜、保留记录；尚未实跑，完成视频/失败恢复是否通过未知。

### 18. novanova-studio
`创意 → AgentScope 画布 → 异步任务 → 恢复`
官方材料：[novanova-studio README](https://github.com/Swayingleaves/novanova-studio/blob/master/README.md)。
复制入口：`git clone https://github.com/Swayingleaves/novanova-studio.git`；输入统一样题，按 README 启动并完成项目与模型配置，检查能否产出分镜、保留记录；尚未实跑，完成视频/失败恢复是否通过未知。

### 19. StoryGen-Atelier
`分镜 → Gemini 关键帧 → Veo 片段 → ffmpeg`
官方材料：[StoryGen-Atelier README](https://github.com/0xsline/StoryGen-Atelier/blob/main/README.md)。
复制入口：`git clone https://github.com/0xsline/StoryGen-Atelier.git`；输入统一样题，按 README 启动并完成项目与模型配置，检查能否产出分镜、保留记录；尚未实跑，完成视频/失败恢复是否通过未知。

### 20. TypeTale
`故事 → 角色 → 模型素材 → 视频`
官方材料：[TypeTale README](https://github.com/TypeTale/TypeTale/blob/main/README.md)。
复制入口：`git clone https://github.com/TypeTale/TypeTale.git`；输入统一样题，按 README 启动并完成项目与模型配置，检查能否产出分镜、保留记录；尚未实跑，完成视频/失败恢复是否通过未知。

## 优先验证线索

- [AI Short Drama Studio](https://github.com/xugualong-a11y/ai-short-drama-studio)：README 声称 Planner、Reviewer、Reviser 三类 Agent、人工审核与 SQLite 资产版本和失败保留；其本地运行硬件、模型、密钥与实际恢复仍须验证。
- [AI Drama Canvas](https://github.com/BB20260410/ai-drama-canvas)：README 声称本地项目文件、Codex 接续和可恢复队列，标示 Apache-2.0；本地部署不代表连接远程推理时素材不离开本机。
- [火宝短剧](https://github.com/chatfire-AI/huobao-drama#-许可证--license)：README 声明 CC BY-NC-SA 4.0 且未经作者书面许可禁止商用；不应直接用于付费服务。
- [DramaClaw](https://github.com/dramaclaw/dramaclaw)：README 声明 Elastic License 2.0 及托管 SaaS 限制，需审查许可证全文。
- [Moyin Creator](https://github.com/MemeCalculate/moyin-creator)：README 声明 AGPL-3.0 与其他商业授权，具体义务依真实使用形式核查。

## 本机环境与试跑限制

本机 Node v22.12.0、Docker CLI 29.5.3、FFmpeg、Ollama 均存在；Docker daemon 当次检查未连接。Ollama 列出 qwen3:4b 等本地模型。以上只证明工具可检测，不证明任何项目可正常运行；未启用服务，不读取或暴露 API 凭证。本机单模型基线：`ollama run qwen3:4b` 输入统一 15 秒无口播样题，90.01 秒超时，未取得可用结果；另一次不同的 30 秒食品安全样题获得三镜头草稿，但建议使用具体机构标志而未提供授权依据，未通过交付审核；两次样题不同，不能作为项目间对照，也不等同于前三名项目试跑。

## 验收及恢复建议

记录每镜 input_hash、shot_id、prompt_version、model_id、remote_job_id、输出路径、成本与状态。对超时先查询现有任务 ID，确认失败后重试，避免未明状态直接重复调用；人工退回保留历史版本并仅重跑受影响镜头。实际供应商是否支持幂等键和远程查询需逐项核验。

正常：样题 → 分镜 → 人工确认 → 资产 → 合成 → 导出。  
超时：生成请求 → 超时 → 查远端 job ID → 取回已有结果 / 明确失败后重试 → 合成。  
退回：审核 → 标记问题镜头 → 保留历史 → 只重做该镜 → 重新审核 → 合成。


## 2026-12-13 续查

20 项已固定提交并补充样题、截图链接与复现入口。详见[固定版本与试跑续查](workflow-final.html)和[部署、推理与恢复证据矩阵](evidence-matrix.html)。完整四维排名和项目实际联调仍未完成。
