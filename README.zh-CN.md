# 学会提问 · Asking the Right Questions

**先停一下，再判断。**

一本《学会提问》（原书第 12 版）的双语批判性思考练习集：把全书 13 章变成 35 个短练习。它不要求你背诵术语，而是反复练习一件更实用的事：一条信息究竟支持到什么程度的结论？

- **数据驱动**：每个练习 = 一份 JSON（结构与判定）+ 一份双语文本包。贡献者只需修改内容，不必碰引擎代码。
- **中英双语**：全站 EN/ZH 切换，语义锚点匹配（找“原文片段”而非字符偏移），翻译不易错位。
- **本地优先**：无需注册，进度只保存在当前设备，可随时清除。
- **提示友好**：提示是学习支架，不扣分；练习记录只保留同一题的最好成绩。
- **纯前端零后端**：可部署到任意静态托管（GitHub Pages 等）。

🌐 **在线试玩**：<https://miststride.github.io/ask-the-right-questions/>

## ✨ 特性

- **先试一题，再决定是否继续**：首访引导可以跳过；练习前先看清场景、目标和可用帮助。
- **练习判断动作，而不是背术语**：5 个方法覆盖 13 章，分别帮助你看清结构、检查证据、校准范围、检查数据和暂停第一反应。
- **允许灰度和复盘**：选项不只分“对/错”，近失误会解释它为什么有道理、还缺哪一步。
- **内容与交互分离**：练习 = 逻辑 JSON（结构判定）+ i18n 文本包（EN/ZH），贡献者不必碰引擎代码。
- **练习主题覆盖**：本地记录展示结构、证据、假设、推理、数据和暂停六类练习，不把它包装成能力诊断。
- **把内容标准写进代码**：Zod、语义锚点和跨引擎“灰度质量”审计会在每次生产构建前自动运行。

## 为什么做这个项目

信息越来越容易获得，可靠的判断却不会自动发生。新闻、图表、销售话术和职场方案都可能引用真实事实，同时推出一个过强的结论。《学会提问》提供了一套可以重复使用的方法：找到结论，检查理由与信源，寻找替代原因，再追问遗漏了什么。

真正困难的不是读懂这份清单，而是在具体情境里用出来。这个项目把每一种方法变成交互，让玩家先作出判断，再理解“一个有用的问题”和“一个足以改变结论的问题”之间的差距。

## 🧩 五套思维引擎

| 方法 | 练习什么 | 你会做什么 | 覆盖章节 |
|---|---|---|---|
| **论证结构** | 找到主张、理由、假设和遗漏 | 在一段话里按目标找出各部分 | 2 / 3 / 5 / 11 |
| **证据检查** | 检查信源、推理和替代原因 | 用几条互补问题逐步检查说法 | 6 / 7 / 8 / 9 |
| **范围检查** | 说清模糊词和结论力度 | 把滑块放在证据真正支持的范围 | 4 / 12 |
| **数据检查** | 找出图表里的统计误导 | 追查坐标、分母、样本和比较方式 | 10 |
| **暂停与复核** | 留意情绪和确认偏误 | 先暂停，再选能检查事实的回应 | 1 / 13 |

## 🛠 技术栈

React 19 · TypeScript · Vite · Tailwind CSS 4 · Zustand · Framer Motion · React Router · Zod

## 🚀 本地开发

```bash
npm install
npm run dev        # http://localhost:5173
npm run lint       # 静态检查
npm test           # Vitest 单测 + 关卡契约测试
npm run audit:content # 单独运行“灰度题目”质量门禁
npm run build      # 校验后生产构建 → docs/（Pages 用）
npm run test:e2e   # 构建 + 首访引导与五引擎 Playwright 烟测
npm run preview    # 按 GitHub Pages 路径本地预览
```

> 说明：项目使用 **hash 路由**（`/#/level/...`），在任何静态托管上都能直接刷新/直达子页面，无需服务器端 fallback 配置。

## 🌐 部署到 GitHub Pages

仓库已配置 `base: '/<仓库名>/'`，以下两种方式任选。

### 方式 A — Deploy from a branch（推荐，本项目已把构建产物提交进 `docs/`）

本项目把构建产物输出到 **`docs/`**（见 `vite.config.ts` 的 `build.outDir`），所以分支部署开箱即用：

1. 仓库 → **Settings → Pages → Build and deployment → Source**，选择 **Deploy from a branch**
2. 分支选 **`main`**，文件夹选 **`/docs`**，点 **Save**
3. 之后每次 push 到 `main` 自动更新，等 1-2 分钟访问：`https://<用户名>.github.io/<仓库名>/`
   （例如 `https://miststride.github.io/ask-the-right-questions/`）

> 改代码后记得重建并提交产物：`npm run build && git add docs && git commit && git push`。
> 文件夹选 `/(root)` 会发布源码 → 白屏；**必须选 `/docs`**。

### CI — 质量门禁

仓库内置 `.github/workflows/deploy.yml` 作为**质量门禁**：每次 push 或向 `main` 提交 PR，
都会依次执行 lint、Vitest、带关卡校验的生产构建，以及针对 Pages 路径预览的五引擎 Playwright 烟测。
部署不依赖它，方式 A 才是线上生效机制。

### 白屏排查

空白页几乎都是**资源路径**问题：

1. **Source 必须服务构建产物**（Deploy from a branch: main / **folder 选 /docs**），用 branch 模式发源码（/root）必白屏
2. `vite.config.ts` 的 `base` 必须等于仓库名（如 `'/ask-the-right-questions/'`）；改过仓库名必须同步改
3. 必须用 **hash 路由**（本项目已启用），BrowserRouter 在静态托管上子路由会 404
4. 改完重新 push，等 Pages 自动更新（1-2 分钟），**Ctrl+Shift+R 硬刷新**排除浏览器缓存

## 📁 项目结构

```
src/
├── engines/        # 5 套游戏引擎（每套：组件 + 判定 hook + UI 文案）
│   ├── xray/       # 引擎A 论证透视镜
│   ├── courtroom/  # 引擎B 逻辑法庭
│   ├── scale/      # 引擎C 天平校准站
│   ├── defusal/    # 引擎D 数据拆弹
│   └── tamer/      # 引擎E 心智驯兽场
├── content/levels/ # 全部关卡内容（JSON + i18n）——贡献者只改这里
├── schema/         # Zod 关卡校验（写错 JSON 在 dev/build 期直接报错）
├── store/          # Zustand：进度（localStorage）+ 设置 + UI
├── pages/          # 首页 / 章节页 / 关卡页 / 雷达页
└── components/     # 共享组件（反馈弹层、提示面板、结算弹窗、雷达图）
```

## 🤝 贡献一个关卡

**推荐方式 —— 脚手架 CLI：**

```bash
npm run new-level                      # 交互式
npm run new-level -- xray 4            # 引擎 + 章节，其余默认
```

它会按所选引擎生成一份**结构合法**的模板（`level-<N>.json` + `.i18n.json`），
你只需要填入文案（中英双语），`npm run build` 通过即可。

**或者复制现有关卡：**
1. 复制 `src/content/levels/<章节>/` 下的一个关卡目录
2. 编辑 `level-01.json`（结构与判定）和 `level-01.i18n.json`（EN/ZH 文案）
3. 运行 `npm run build` —— Zod + 锚点校验，写错会给出清晰报错
4. 发起 Pull Request。就这么简单，不需要懂引擎代码

完整指南、Issue 模板与工程规范见 **[CONTRIBUTING.md](CONTRIBUTING.md)**。

非黑即白题目的编辑标准见 **[design/CONTENT-QUALITY-RUBRIC.md](design/CONTENT-QUALITY-RUBRIC.md)**；人因设计取舍见 **[design/HUMAN-FACTORS.md](design/HUMAN-FACTORS.md)**；各引擎设计文档也位于 `design/`。

## 📄 License

MIT
