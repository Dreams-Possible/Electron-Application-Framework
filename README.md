# Electron-Application-Framework

基于 Electron、React、TypeScript、Vite 和 Electron Forge 的桌面应用工程。

## 安装与启动

先安装 Node.js（含 npm）和 Git，然后下载或克隆本项目。

在项目文件夹中打开终端，确认当前目录能看到 `package.json`，再执行以下命令。

### 首次安装

```sh
npm install
```

下载并安装项目依赖，包括 Electron。首次安装可能需要一些时间，等待命令完成后再启动。

### 启动应用

```sh
npm start
```

启动开发环境并打开应用窗口。后续再次运行项目，直接执行 `npm start` 即可，无需每次重新安装依赖。

开发期间保持终端运行；结束开发时可在该终端按 `Ctrl+C` 停止。更换电脑或项目依赖发生变化后，需要重新执行 `npm install`。

## 目录

- `src/app/`：主进程、预加载和页面入口，以及窗口、标题栏等应用外壳。
- `src/features/`：按功能聚合的模块；模块内部用 main、preload、renderer 文件区分环境。
- `src/shared/`：多个模块实际复用的能力。
- `configs/`：Forge、Vite、Oxlint 和 Oxfmt 配置；从项目根目录运行命令。
- `docs/`：架构约定。

详细职责与模块接入方式见 [应用架构设计](docs/应用架构设计.md)。
