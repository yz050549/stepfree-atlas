# AWS Amplify Your Ideas — 学习笔记 (2026-12-16 调研)
## 官方规则 (builder.aws.com, rules 页 2026-12-09 更新)
- 周期: 2026-12-07 17:00 PT – 2027-01-15 23:59 PT; 18+ 且有 builder.aws.com profile; Amazon/AWS 员工及家属禁入。
- 排除居住地: Afghanistan, Argentina, Australia, Brazil, Brunei, Croatia, Hong Kong, Indonesia, Italy, Kuwait, Malta, Philippines, Portugal, Qatar, Thailand, Uruguay, Vietnam, Saudi Arabia, Singapore, Russia, Cuba, Iran, North Korea, Belarus, Crimea/DNR/LNR, UAE。**中国大陆不在名单** (香港在) — 资格初判通过, 决赛阶段会核验居住地/年龄/雇佣, 不得虚报。
- 5 类别各冠亚军: Workplace Efficiency / Daily Life Enhancement / Commercial Potential / Social Good / Personal Expression; 冠军 $15,000 现金+$5,000 AWS credits, 亚军 $5,000+$5,000, 共 $100,000 现金; 另有 showcase/re:Invent 2027 demo/swag/证书。
- 提交 8 件: ①Agent Toolkit 中 Amplify skill 已安装并使用的证明 ②Amplify 免费层部署 ③评审期公开可达 live URL (ship gate pass/fail, 不 live 直接出局) ④公开 GitHub repo+README (OSI 许可证) ⑤<3 分钟 demo 视频 ⑥Builder Center ≥500 词文章 (概述/为何重要/aha/技巧或社区资源/学到什么/运行成本) ⑦一个类别 tag ⑧未发表过的原创作品。
- 评审三闸: Gate1 AI+人工 → Top100; Gate2 AWS 专家 → 50 finalists; finalist 一周按反馈修改; Gate3 → 10 winners; 2027-02 下旬公布。
- 评分各 25%: 技术创新与原创 / 工艺与执行 (响应式 UI、错误处理、repo 组织、README 可复现) / 实用与影响 (具体用户、问题清晰、证明更快更好) / 创意与叙事 (文章+视频, 开头讲问题、展示运行、诚实 aha)。
## 新 Amplify (Gen 3, 2026-11-30 re:Invent 发布)
- 一体化: hosting + 托管 Postgres + sign-in (Better Auth) + PostgREST 兼容 Data API; 一份 amplify.jsonc + SQL migrations (含 RLS), 无 CloudFormation/CDK/IAM JSON。
- **Basic $0/月无期限, 社交账号注册免绑卡** (官方 What's New); 25 apps/2 backends/1GB DB 每 backend/100GB 流量/100 万请求/5 vCPU-hrs; 超额暂停不扣费。Pro $20 / Pro Plus $45。注意: 旧 AWS Free Tier 账号 (2025-07-15 后 $200 credits/6 个月) 是另一套, 可能要支付方式验证 — 报名走新 Amplify 社交注册路径, 若页面要求绑卡立即停。
- 9 个 Region: us-east-1/2, us-west-2, eu-west-1/2, eu-north-1, ap-south-1, ap-southeast-2, ap-northeast-1 (东京最近)。中国区不在列, 选东京。
- CLI 在 AWS CLI v2 内: 需 ≥2.43.0, 命令 `aws amplifygen3` (local init / deploy [--env production] / local run / db query); Node ≥22.12, npm ≥10。静态站 output_directory 指向输出目录; SSR 走框架 adapter 写 .amplify。
- Skill 安装: `aws agent-toolkit add-skill --skill-name aws-amplify` 或 `npx skills add aws/agent-toolkit-for-aws --skill aws-amplify`; 本机已 clone 官方仓库核实 skills/core-skills/aws-amplify (version 3)。Gen2 (ampx/define*) 与 Gen3 不可混用。
- 后端要点: 表在 public schema; migration 必须同时 grant+启用 RLS+policy ((select auth.uid())); publishable key 可进浏览器, 绕 RLS 的 key 只能服务端; 首次 CLI deploy 才建 backend, Git push 不建。
## 往届/社区经验
- 2022 Amplify x Hashnode: 按创意/产品思维/UIUX/代码质量/文章完整度评 — 文章与叙事一直是硬通货, 与本届 25% storytelling 一致。
- 社区实测: 首次 fullstack deploy 约 43 秒; 本地 backend 需 Docker/Finch; CLI 太旧会报 invalid choice 先升级。
- 避坑: 官方示例 (会议总结/meal planner/本地预订/辅导匹配/作品集) 必是红海, 选题须换具体人群+可量化结果; live URL 评审期必须活着 (Basic 超额暂停也要预留余量); 视频/文章合计权重等于代码。
## 选题决策
Social Good + 无障碍核查 (StepFree Atlas): 具体用户 (轮椅/推车/低感官需求者)、可量化 (step-free 覆盖率、recheck 队列)、算法透明可现场验证、数据模型正好展示 Postgres+RLS+auth、零外部 API 依赖保证 live 稳定。详见 PLAN.md。
