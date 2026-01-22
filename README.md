# bun-react-tailwind-shadcn-template

To install dependencies:

```bash
bun install
```

To start a development server:

```bash
bun dev
```

To run for production:

```bash
bun start
```

This project was created using `bun init` in bun v1.3.6. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.


┌─────────────────────────────┐
│        渲染进程（UI）        │
│  React + 组件库 + 状态管理   │
└───────────▲─────────────────┘
            │ IPC（只传数据）
┌───────────┴─────────────────┐
│        Preload（安全层）      │
│   API 白名单 / 数据校验       │
└───────────▲─────────────────┘
            │ 纯方法调用
┌───────────┴─────────────────┐
│        主进程（核心）         │
│  采集 / 处理 / 存储 / 插件    │
└─────────────────────────────┘


整体目录结构

root/
├─ apps/
│  └─ desktop/                         # Electron 应用
│     ├─ electron/
│     │  └─ main.js                    # 主进程入口（加载 Vite 构建产物）
│     └─ src/                          # 渲染进程（Vite + React）
│        ├─ components/
│        │  └─ ui/                     # 通用 UI 组件（shadcn）
│        ├─ lib/
│        ├─ store/
│        ├─ App.tsx
│        ├─ APITester.tsx
│        ├─ frontend.tsx               # React 入口
│        ├─ index.html                 # 页面模板
│        ├─ index.css
│        ├─ logo.svg
│        ├─ vite.config.ts   
│        └─ react.svg
│
├─ src/
│  └─ index.ts                         # Bun 本地开发服务器（提供 /api 与静态页）
│
├─ packages/
│  ├─ core/                            # ⭐ 事实数据核心（预留）
│  │  ├─ collector/
│  │  ├─ processor/
│  │  ├─ schema/
│  │  └─ pipeline/
│  ├─ storage/                         # 本地存储（预留）
│  ├─ plugin/                          # 插件系统（预留）
│  └─ ui/                              # 自研组件库（预留）
│
├─ docs/                               # 文档目录（待补充）
├─ styles/
│  └─ globals.css
├─ apps/desktop/dist/                  # 前端构建产物（Vite）
├─ build.ts                            # Bun 打包脚本（可选）
├─ bunfig.toml
├─ bun.lock
└─ package.json
