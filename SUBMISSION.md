# Submission kit — StepFree Atlas (#social-good)
## Article draft (Builder Center, ≥500 words — paste & personalise)
### The wheelchair icon lied to me, so I built StepFree Atlas
Every map app shows a little wheelchair symbol, and every wheelchair user knows what it really means: somebody, at some point, claimed this place was accessible. It does not say whether the lift still works, whether the ramp is blocked by delivery bikes, or whether the "accessible toilet" became a storage closet last spring. For people who plan their day around entrances, that missing context is not a minor data quality issue. It is the difference between going out and staying home.
StepFree Atlas is my answer: a community audit tool where every place carries a transparent, explainable score. I built it for the Social Good category of the AWS Amplify Your Ideas hackathon, and it runs live on the Amplify free Basic plan.
The core idea is that accessibility information decays. A perfect audit from two years ago is worth less than a good audit from last week. So the score has three visible parts: feature points for step-free entry, an accessible toilet, a lift, wide doors, quiet low-sensory hours and trained staff help; a freshness factor that decays as an audit ages; and a community confidence factor built from confirmations and disputes, smoothed so a single vote cannot swing a venue. Every card shows all three numbers. There is no black box to trust, only arithmetic to check.
My "aha" moment came from thinking about trips instead of places. Nobody visits one venue; they visit a library, then a pharmacy, then a cafe. If one stop has two steps at the door, the whole afternoon fails, no matter how excellent the other stops are. So the trip planner uses weakest-link logic: readiness is the minimum score across stops, and every blocker is named in plain language — no step-free entrance here, no accessible toilet there, this audit is stale and needs a recheck. That single design decision turned a directory into a planning tool.
Audits also lose trust automatically. Anything older than ninety days, or disputed as often as it is confirmed, drops into a public recheck queue. That queue is the heartbeat of the product: it tells the community exactly where a ten-minute visit creates the most value, and it gives neighbourhood groups a measurable goal — watch the recheck queue shrink and the step-free coverage rise.
Building on the new AWS Amplify shaped the architecture in a good way. The front end is a dependency-free static app that Amplify hosts directly, and the data model is plain SQL migrations for the managed Postgres backend: venues, audits and votes, each with row-level security so anyone can read, signed-in users can audit, and people can only vote as themselves. The Amplify skill in the AWS Agent Toolkit kept me honest about Gen 3 conventions — one amplify.jsonc, migrations instead of hand-built infrastructure, and the publishable key in the browser while anything that bypasses row-level security stays server-side.
A tip that helped me: write the scoring logic as a pure module shared by the browser and the test suite. Seven unit tests pin down the decay, the smoothing and the weakest-link rule, so the demo, the article and the code can never quietly disagree.
What would I do differently? I would recruit ten real auditors before writing the trip planner, because the recheck queue only matters if a community feels ownership of it. I would also add photo evidence to audits and an offline mode for people checking entrances with poor signal.
Running costs are simple: the app fits inside the Amplify Basic plan, so it costs zero dollars per month, and resources pause at the allowance instead of producing a surprise bill. For a social-good tool that small community groups might adopt, "free, and it can never accidentally charge you" is a feature, not a footnote.
Accessibility data should behave like the places it describes: open, current, and honest about its limits. That is what StepFree Atlas tries to ship.
## Demo video script (<3:00)
0:00 Hook: "This icon says accessible. It was audited 170 days ago and disputed five times." (Rooftop Garden Cafe card)
0:20 Problem: planning a day out around entrances; stale data = staying home.
0:40 Filter must-have step-free + accessible toilet; explain 70/15/15 score on one card.
1:10 Confirm/dispute a venue live; score and confidence move.
1:30 Build a 3-stop trip; weakest stop blocks it; swap the stop; trip ready; print checklist.
2:00 Recheck queue: mark re-audited; stats update.
2:20 Add a new audit in 15 seconds.
2:40 Close: Amplify Basic $0/month, Postgres+RLS migrations in repo, #social-good.
## Browser-only steps (need live browser + user)
1. builder.aws.com 注册 profile (姓名/邮箱从简历填; 验证码用户本人) → hackathon 页 Register。
2. Amplify 社交账号注册 Basic (官方称免绑卡; 若页面索要银行卡立即停下回报) → 选 ap-northeast-1 (Tokyo)。
3. GitHub 建公开 repo stepfree-atlas, push 本目录 (勿含 .agent-skills/), MIT LICENSE 已备。
4. 本机/云端跑 aws agent-toolkit add-skill --skill-name aws-amplify 并截图存证; aws amplifygen3 deploy → preview 验证 → --env production; 记录 live URL。
5. 录视频上传 (YouTube/Vimeo 公开链接), Builder Center 发文章 (上稿) + 打 #social-good, 提交表单填: live URL / repo URL / 视频 URL / 文章链接 / 类别 tag / skill 证明。
