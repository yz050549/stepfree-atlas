# PLAN — StepFree Atlas (#social-good)
## 问题/用户
地图上的♿图标只说"声称无障碍", 不说何时核查、是否被多人证伪。轮椅用户、推婴儿车家长、低感官需求者到门口才发现台阶/电梯停运。StepFree Atlas 用社区审计+透明评分回答"Can I actually get in?"
## 核心机制 (差异化)
1. 透明评分: 特征分 70% + 新鲜度 15% + 社区置信 (confirm/dispute, Laplace 平滑) 15%, 每卡展示三数。
2. 自动失信: 审计 >90 天或 dispute≥confirm → needs-recheck 队列, 分数随时间衰减。
3. Trip readiness 弱者决定: 多站行程取最低分并列 blocker (无 step-free/无无障碍厕所/审计过期)。
## 已交付 (本地完整版)
搜索/类型/必备特征筛选、卡片确认/争议、recheck 队列一键复审、行程拼装+打印清单、新增审计表单校验、localStorage 持久化、JSON 导出/重置、统计头、评分说明。12 个虚构样本场所明确标注 fictional。
## Amplify 落地
public/ 静态托管 (Basic $0); amplify.jsonc 已备; migrations/ 已写 venues/audits/votes + RLS; 启用 backend 后前端数据层切 Data API + sign-in (publishable key)。运行成本: Basic 内 $0/月, 超额暂停不扣费。
## 时间线 (截止 2027-01-15 23:59 PT)
1. 用户本人: Builder Center profile + Amplify 社交注册 (免绑卡; 若要绑卡停) + GitHub 公开 repo。
2. 部署 preview → 验证 live → production; 截图 skill 安装证明。
3. 录 <3min 视频 (脚本见 SUBMISSION.md), 发 ≥500 词文章 (草稿已备), 打 #social-good tag 提交。
4. 评审期保持 live; 若进 finalist, 一周内按反馈迭代。
## 风险
资格核验 (居住地如实填)、Basic 额度暂停、样本数据须与真实审计区分标注、视频/文章英文交付。
