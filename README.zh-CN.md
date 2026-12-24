# DSH Creative Studio

[English](README.md) | 中文

**面向 DeepSeek Harness 的 Skill-based Plugin。**

通过 Agentic 创意工作流，把人的想象推进为完整的交互式数字体验。

[![DSH plugin](https://img.shields.io/badge/DeepSeek%20Harness-plugin-14243D)](https://github.com/topics/dsh-plugin)
[![version](https://img.shields.io/badge/version-0.1.1-B5492F)](CHANGELOG.md)
[![license](https://img.shields.io/badge/license-MIT-5F7160)](LICENSE)

Agent · Creative Tools · Digital Art · MIT License

<p align="center">
  <img src="examples/autumn-wind/cover.jpg" alt="风阅秋日封面" width="31%">
  <img src="examples/eleven-tastes/cover.jpg" alt="龙游十一味首页" width="64%">
</p>

Creative Studio 是一个以 Skill 为核心、可安装到 DeepSeek Harness 的创意工作流。它不替你生成一个网站，而是让 Agent 学会怎样完成一件有明确想法的交互作品：找到命题、建立视觉世界、让交互与声音互为因果，最后在真实浏览器里证明它真的成立。

这套方法来自两件已经完成的作品：[《风阅秋日》](examples/autumn-wind/README.md)与[《龙游十一味》](examples/eleven-tastes/README.md)。这两件作品早于插件存在，是方法的来源和实践案例，不是插件自动生成的产物。

## 它是什么

- 一个原生 DSH Bundle：通过 `ctx.skills.register()` 注册 `creative-studio` 运行时技能。
- 一套六阶段的创作方法：阶段文档、执行参考、质量门禁与交付物。
- 一种让 Agent 使用现有文件、终端、浏览器与代码工具进行创作的方式，不引入新的 Agent 运行时。

它不是模型、图像生成器，也不是“一句话做完整个产品”的超级 Agent。它不会自动部署、创建远程仓库或发起网络请求；它帮助当前会话中的 Agent 用现有工具完成创作。

## 它改变什么

没有 Creative Studio 时，一个创意需求很容易变成页面生成任务：一个大标题、几张卡片、一段淡入动画，结束。

有 Creative Studio 时，Agent 需要：

1. 找到唯一而准确的创意命题，并用反目标保护它；
2. 给出具体到足以做取舍的视觉方向；
3. 让每个输入都产生物理或叙事上的后果；
4. 把声音当作世界的一部分，而不是装饰；
5. 在真实浏览器里验证，并如实报告；
6. 交付一份别人可以运行、理解与维护的作品。

## 六个阶段

| 阶段 | Agent 产出 | 核心问题 |
| --- | --- | --- |
| 01 Creative Planning | 命题、情绪曲线、核心交互、约束、反目标、完成标准 | 这件作品到底在讲什么？ |
| 02 Visual Direction | 视觉命题、设计 Token、材质规则、一个被实际检查过的 Style Frame，以及 `docs/experience-spec.md` 初版 | 它活在一个什么样的世界里？ |
| 03 Motion & Interaction | 场景地图、交互矩阵、动态语法、状态转换，并写入 experience spec | 用户做什么，世界如何回应？ |
| 04 Procedural Audio | 声音地图、Web Audio 架构、程序化环境音与事件音、静音与音量，并写入 experience spec | 当事情发生时，世界听起来怎样？ |
| 05 Experience Validation | 真实浏览器流程、响应式与可访问性检查、证据、`docs/validation-report.md` | 对真实用户来说，它真的能工作吗？ |
| 06 Creative Delivery | 最终构建、文档、署名与许可、诚实的交接 | 别人能否运行、理解并继续维护它？ |

每个阶段都有独立参考文档，位于 [`skills/creative-studio/references/`](skills/creative-studio/references/)。Agent 在进入该阶段时才读取对应文件。单独的 [`experience-spec.md`](skills/creative-studio/references/experience-spec.md) 模板从第 2 阶段开始创建，并在第 3、4 阶段持续更新。

### 六个工作原则

- **一个命题，不断变形。**
- **一个场景是一方舞台，不是一张页面。**
- **交互必须改变世界。**
- **声音是世界存在的证据。**
- **一致性是系统，差异是创作。**
- **在浏览器里完成，而不是在计划里完成。**

完整说明见 [`SKILL.md`](skills/creative-studio/SKILL.md) 和[案例阅读](examples/README.md)。

## 安装

**环境：** DeepSeek Harness `0.3.0-rc.2` 或其他兼容的 `0.3.x` 版本。本项目是纯 JavaScript，没有构建步骤，也没有运行时依赖。

### 从 GitHub 安装（CLI profile）

```sh
dsh plugin --profile web add github:Hamlinliao/dsh-creative-studio
```

使用你实际运行的、由 CLI 管理的 profile。`desktop` profile 由桌面端独占管理，独立 CLI 会拒绝该 profile。

### 在桌面端安装

Desktop profile 只能由 Electron 应用管理，因此 `dsh plugin --profile desktop ...` 被拒绝是预期行为。在 DeepSeek Harness 桌面端：

1. 打开 **Plugins → Add plugin**。
2. 输入 `github:Hamlinliao/dsh-creative-studio` 并确认安装。
3. 如果 **Creative studio** Bundle 尚未启用，启用它。

插件管理器会安装 GitHub 上的包，并为 Desktop profile 激活 Bundle。

包内没有 install script，因此不需要在 `allowBuilds` 中放行。CLI profile 安装后需重启对应 profile（或重新打开它），再新建会话。

### 用 Release 压缩包安装

如果网络无法完成 GitHub 的 Git 连接检查，可以安装 Release 中附带的构建包：

```sh
dsh plugin --profile web add https://github.com/Hamlinliao/dsh-creative-studio/releases/download/v0.1.1/hamlinliao-dsh-creative-studio-0.1.1.tgz
```

桌面端 **Add plugin** 输入框也接受同一个 Release URL。

### 卸载

```sh
dsh plugin --profile web remove @hamlinliao/dsh-creative-studio
```

桌面端请在 **Plugins** 页面移除该 Bundle。

### 本地安装

```sh
dsh plugin --profile web add /absolute/path/to/dsh-creative-studio
```

也可以在桌面端的 **Plugins** 页面安装本地目录。

### 只使用 Skill

插件提供一键安装。Skill 本身是 Markdown，也可以直接复制到项目的 `.dsh/skills/` 下：

```sh
mkdir -p .dsh/skills
cp -R /path/to/dsh-creative-studio/skills/creative-studio .dsh/skills/creative-studio
```

该目录使用标准的 `SKILL.md` + frontmatter 组织，其他支持该约定的 Agent 运行时也可能直接读取。

## 使用

安装后可以直接调用：

```text
/creative-studio
```

也可以直接描述作品，Agent 会在需求匹配时加载该技能：

```text
把这个想法做成一件完成的交互作品：
一个关于北方小城冬日光线的小型致敬，
安静、有触感，在触摸时会活过来。
```

适合：

- 交互艺术、叙事型微网站；
- 诗意的数据故事、小型影像散文；
- 有明确视觉世界的展览或品牌互动作品；
- 声音驱动的网页玩具、祭坛或仪式；
- 以交互本身作为核心的创意作品集项目。

不适合：

- 常规 CRUD 应用；
- 没有交互想法的普通营销站；
- 希望 Agent 自动发布到生产环境或替客户发明品牌。

## 一次完整会话应留下什么

对于一件有规模的作品：

```text
your-project/
├── docs/
│   ├── creative-brief.md        # 命题、弧线、反目标、完成标准
│   ├── experience-spec.md       # 视觉、交互、声音、验收标准
│   └── validation-report.md     # 跑了什么、通过什么、还剩什么
├── src/ ...                     # 可运行的体验
├── README.md                    # 运行方式、控制、署名、限制
└── ...
```

小作品可以使用精简版 Brief，但仍要写清命题和完成标准。

## 案例

以下是对真实作品的回顾性分析，不是插件生成的演示。

### 风阅秋日 / A Day in the Autumn Wind

<img src="examples/autumn-wind/landscape.jpg" alt="风阅秋日画面" width="62%">

五段杭州秋日影像组成的 9:16 动态艺术绘本。滑动、页点或吹气翻页，不自动翻页。它展示了物理化交互、克制，以及让声音成为回应而不是效果。

[在线体验](https://wind-reads-autumn.surge.sh/) · [GitHub](https://github.com/Hamlinliao/A-Day-in-the-Autumn-Wind) · [案例回顾](examples/autumn-wind/README.md)

### 龙游十一味 / Longyou Eleven Tastes

<img src="examples/eleven-tastes/cover.jpg" alt="龙游十一味首页" width="100%">

十一款风味、一个视觉系统、十一套独立场景、三轨声音与一场终章。它展示了统一体系中的差异、对原创文化素材的尊重，以及视觉事件与声音之间的逐拍因果。

[在线体验](https://longyou-eleven-tastes.surge.sh/) · [GitHub](https://github.com/Hamlinliao/longyou-eleven-tastes) · [案例回顾](examples/eleven-tastes/README.md)

## 仓库结构

```text
dsh-creative-studio/
├── README.md
├── README.zh-CN.md
├── LICENSE
├── package.json
├── cordis.patch.yml
├── icon.svg
├── locale/
├── docs/
├── src/index.js
├── skills/creative-studio/
│   ├── SKILL.md
│   └── references/
├── examples/
├── tests/
```

插件本身很小。价值在技能里的判断、参考文档和它要求 Agent 完成的验证。

Host 入口使用纯 ESM JavaScript 而不是 TypeScript，这样 `dsh plugin add github:...` 可以直接获取并加载仓库，不需要构建步骤，也不需要 `prepare` 构建放行。运行时接口很小，并使用 JSDoc 记录。

## 兼容性与安全

- **DSH 兼容性**：`engines.dsh` 声明为 `^0.3.0-rc.2`；开发期间已在 0.3.0-rc.2 profile 中安装并加载。
- **运行时**：Host-only。只使用 Node 内置模块，通过 `ctx.skills.register()` 注册技能。没有浏览器端代码。
- **网络**：无。不下载远程 Skill、资源，也不发送遥测。
- **文件**：Skill 只读取包内的 `SKILL.md`；引用文档由 Agent 通过 `resourceBase` 按需读取。
- **启用条件**：依赖 Host 的 `skills` 服务，并以 `inject = ['skills']` 明确声明。
- **停用**：从 profile 移除 Bundle，或在 Plugins 中关闭该行，技能随之消失。
- **项目级覆盖**：项目中同名的 `creative-studio` Skill 可以按 DSH 的技能优先级覆盖运行时版本。

插件不会自行执行项目。它是给当前会话中 Agent 的工作方法。

## 本地验证

```sh
npm test
```

测试使用 Node 内置测试运行器，覆盖：

- 插件只注册一个 `creative-studio` 技能，元数据正确；
- 返回给模型的正文不含 YAML frontmatter，且包含六个阶段；
- `resourceBase` 指向包内的技能目录；
- `package.json`、bundle patch、locale 与 icon 存在且一致；
- 技能引用文档齐全。

此外，插件在 DeepSeek Harness 0.3.0-rc.2 上完成了安装验证：独立 profile 通过 `dsh plugin --profile web add github:Hamlinliao/dsh-creative-studio` 从 GitHub 安装并成功组合；桌面 profile 通过插件管理器加载同一插件。`creative-studio` 已出现在会话技能目录中并成功加载。

## 路线图

- **v0.2**：确定性的创意 Brief / Experience Spec 工具，项目级保存与校验。
- **v0.3**：可复用的程序化声音配方与交互检查工具。
- **v0.4**：用本工作流独立完成一个小作品，作为标准参考实现。
- **v1.0**：稳定接口、社区案例与跨 preset 的工作流分享文档。

路线图不承诺“无代码一键生成”。目标是让人的审美判断与 Agent 的执行能力更好地协作。

## 参与

欢迎 Issue 与 Pull Request。

- 规则应来自真实做过的作品。
- 提出新规则时，请说明它防止的失败。
- 除非任务确实需要，不要给插件运行时增加依赖。
- 每个改动都保留“已验证 / 未验证”的边界。

本地开发：

```sh
git clone https://github.com/Hamlinliao/dsh-creative-studio.git
cd dsh-creative-studio
npm test
dsh plugin --profile web add "$PWD"
```

## 许可

MIT，见 [LICENSE](LICENSE)。

两个案例作品及其截图由 Hamlin Liao 创作，并在各自源仓库中以 MIT 许可发布。作品使用的字体遵循各自许可。

## 致谢

DeepSeek Harness 提供了插件系统、技能格式与组合机制。

Creative Studio 的工作流来自：

- [《风阅秋日》/ A Day in the Autumn Wind](https://github.com/Hamlinliao/A-Day-in-the-Autumn-Wind)
- [《龙游十一味》/ Longyou Eleven Tastes](https://github.com/Hamlinliao/longyou-eleven-tastes)

它们的约束、失败和决定，是这个插件存在的原因。
