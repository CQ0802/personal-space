# Eddie Chen 的个人主页

基于 **Next.js（App Router）+ TypeScript + Tailwind CSS** 的单页滚动网站：极简、留白、内容主导，展示个人定位、内容方向、作品区（可为占位）、联系方式。支持 **英文 / 中文** 静态文案切换（`localStorage` 记忆选择）。

设计气质参考极简个人站结构（编号章节、大标题、长叙事），**内容与视觉均为重新设计**，不搬运任何第三方站点的素材与版式。

---

## 技术栈

| 技术 | 说明 |
|------|------|
| Next.js 15 | App Router、静态预渲染 |
| TypeScript | 全站类型 |
| Tailwind CSS 3 | 布局与动效类名 |
| next/font | **Inter** + **Noto Sans SC** 搭配 |
| React Context | 轻量 i18n（无后台、无 CMS） |

---

## 本地运行

需 **Node.js 18+** 与 **npm**。

```bash
cd portfolio
npm install
npm run dev
```

浏览器访问 <http://localhost:3000>。生产构建：

```bash
npm run build
npm start
```

---

## 文件与职责

```
portfolio/
├── README.md
├── .env.example                 # 可选：站点根 URL（Open Graph）
├── package.json
├── next.config.ts
├── tsconfig.json
├── tailwind.config.ts           # 色板、字体、入场动画
├── postcss.config.mjs
├── .eslintrc.json
├── public/
│   └── images/works/            # 作品封面占位（恢复作品网格时可使用）
└── src/
    ├── app/
    │   ├── layout.tsx           # 字体、metadata、Providers
    │   ├── page.tsx             # 单页模块顺序
    │   └── globals.css          # 平滑滚动、全局底色
    ├── contexts/
    │   └── LocaleContext.tsx    # en/zh 状态与持久化
    ├── data/
    │   ├── site-meta.ts         # Next metadata（SEO 默认英文）
    │   ├── content.ts           # ★ 全站中英文案、导航、邮箱/GitHub 链接等
    │   └── works.ts             # 代表作品数据结构（当前站点为 Coming soon，数组可为空）
    └── components/
        ├── Providers.tsx
        ├── Navbar.tsx           # 顶栏导航 + 语言切换；移动端横向滚动二级导航
        ├── Hero.tsx
        ├── About.tsx
        ├── ContentPillars.tsx
        ├── Works.tsx            # 当前仅展示 Coming soon / 即将推出
        ├── Contact.tsx
        ├── Footer.tsx
        └── Reveal.tsx           # 滚动进入视口时的轻微上浮显隐
```

---

## 页面结构（自上而下）

| 顺序 | 区块 | 锚点 id | 说明 |
|------|------|---------|------|
| 1 | Hero | `home` | 姓名、身份、slogan、CTA、邮箱与 GitHub 入口 |
| 2 | About | `about` | — 01 — 长段落叙事 |
| 3 | Content Pillars | `content` | — 02 — 3 张内容支柱卡片 |
| 4 | Works | `works` | — 03 — 文案「Coming soon」/「即将推出」 |
| 5 | Contact | `contact` | — 04 — 邮箱、GitHub |
| 6 | Footer | — | 极简一行 |

顶栏导航：**Home · About · Content · Works · Contact**。

---

## 文案与数据修改指南

### 1. 姓名与 SEO

- **页面主标题姓名**：`src/data/content.ts` 中的 `creatorName`（当前 **Eddie Chen**）。
- **浏览器标题 / OG**：`src/data/site-meta.ts`。

### 2. 中英切换文案

- 全站在 **`src/data/content.ts`** 的 `contentByLocale.en` / `zh`。
- 持久化键：`creator-site-locale`（见 `LocaleContext.tsx`）。

### 3. 邮箱与 GitHub

- **`src/data/content.ts`** 底部 **`socialUrls`**：
  - `email`：`mailto:1577280590@qq.com`（可按需修改）。
  - `github`：请改为你的主页，例如 `https://github.com/你的用户名`（当前为占位 `https://github.com/`）。

Hero 与 Contact 均使用上述字段。

### 4. 代表作品

- 当前 Works 区块仅展示 **`comingSoon` / `comingSoon`（中：`即将推出`）**，不读取卡片数据。
- 将来若要恢复网格，可在 **`src/data/works.ts`** 填入条目并改回 `Works.tsx` 的展示逻辑。

---

## 样式与设计令牌（Tailwind）

见 **`tailwind.config.ts`**：`canvas`、`ink`、`subtle`、`line`、`accent`。

---

## 环境变量（可选）

| 变量 | 说明 |
|------|------|
| `NEXT_PUBLIC_SITE_URL` | 生产站点根 URL（`https`），用于 `metadataBase` |

---

## 部署到 Vercel

Framework：**Next.js**。Root Directory 指向本项目根目录即可。

---

## 当前默认信息摘要

- **姓名**：Eddie Chen  
- **中文身份标签**：AI探索者和影像算法设计  
- **英文身份标签**：AI Explorer · Imaging Algorithm Design  
- **内容支柱（中）**：AI工作流、影像算法、个人生活  
- **联系**：`1577280590@qq.com` + GitHub（请将 `socialUrls.github` 换成个人主页）  

---

## 许可证

你可自由修改用于个人展示；占位链接仅供演示。
