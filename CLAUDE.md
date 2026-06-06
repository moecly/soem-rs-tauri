# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

SOEM EtherCAT 主站桌面应用，基于 Tauri v2 + React 19 + TypeScript + Rust。用于 EtherCAT 网络扫描、从站配置管理、实时数据监控和状态监控。项目名称 `soem-rs-tauri`，包标识符 `com.moecly.soem-rs-tauri`。

## 常用命令（justfile）

使用 `just` 管理，运行 `just` 查看所有命令：

- `just dev` — Tauri 开发模式（前端 + Rust 后端）
- `just build` — 生产构建
- `just check` — Rust cargo check
- `just clippy` — Rust clippy 检查
- `just fmt` — Rust 格式化
- `just test` — Rust 测试
- `just typecheck` — 前端 TypeScript 类型检查
- `just check-all` — 前端 + 后端全量检查
- `just dev-web` — 仅前端开发服务器
- `just build-web` — 仅前端构建

## 架构

### 前端 (`src/`)

React 19 + TypeScript + Vite 7，使用 Ant Design v6 暗色主题（深蓝紫配色）。

**目录结构：**
- `src/types/ethercat.ts` — 所有 EtherCAT 数据类型定义（ALState、SlaveDevice、PdoEntry、SdoEntry、NetworkTopology 等）
- `src/mock/` — 模拟数据（6 个 Beckhoff 从站 + 拓扑 + 实时数据生成器），当前驱动前端 UI
- `src/contexts/EtherCATContext.tsx` — 数据提供层，所有页面通过 `useEtherCAT()` 消费数据
- `src/pages/` — 五个页面：DashboardPage、TopologyPage、SlaveListPage、SlaveDetailPage、MonitorPage
- `src/components/` — 按功能分组：layout、dashboard、topology、slaves、detail、monitor
- `src/components/GlassCard.tsx` — 统一的毛玻璃风格卡片组件
- `src/hooks/` — usePolling、useMockRealtimeData
- `src/utils/` — 颜色映射、格式化工具

**UI 框架：** Ant Design v6 + @ant-design/icons + recharts（图表）+ react-router-dom v7（路由）

**布局：** 左侧可折叠导航栏（240px/60px）+ 右侧内容区，暗色主题，统一 GlassCard 风格。

### 后端 (`src-tauri/`)

- Rust 库名 `soem_rs_tauri_lib`，crate 类型包含 `staticlib`/`cdylib`/`rlib`
- 入口 `src-tauri/src/main.rs` → 调用 `lib.rs` 中的 `run()`
- `lib.rs` 中通过 `tauri::generate_handler!` 宏注册 Tauri commands
- Tauri 权限配置在 `src-tauri/capabilities/default.json`

### 前后端通信

- 前端通过 `invoke("command_name", { args })` 调用 Rust 中 `#[tauri::command]` 标注的函数
- 新增 Tauri command 需要：1) 在 `lib.rs` 中定义函数并加 `#[tauri::command]`，2) 添加到 `generate_handler![]` 宏中
- Rust 结构体需 `#[derive(Serialize, Deserialize)]`，字段名对应 `src/types/ethercat.ts` 中的接口

### 对接真实后端（当前状态 → 未来）

当前前端由 mock 数据驱动。对接 Rust 后端时只需改两层：

1. **Rust 端**：在 `lib.rs` 中定义 Tauri commands（scan_network、get_slaves、get_topology、read_pdo、write_sdo 等），接入 SOEM 库
2. **`src/contexts/EtherCATContext.tsx`**：将 mock 数据导入替换为 `invoke()` 调用
3. **`src/hooks/useMockRealtimeData.ts`**：将模拟数据生成器替换为 invoke 轮询
4. **其他 30+ 组件不需要任何改动**

## 配置

- Tauri 配置：`src-tauri/tauri.conf.json`（窗口 1280×800、CSP、打包等）
- Vite 配置：`vite.config.ts`（固定端口 1420，忽略 `src-tauri` 目录变更）
- TypeScript 配置：`tsconfig.json`（strict 模式，target ES2020）
- 包管理器：pnpm

## 注意事项

- `src-tauri/src/main.rs` 中的 `windows_subsystem` 属性不要删除，用于抑制 Windows release 构建时的控制台窗口
- Rust 库名使用下划线形式 `soem_rs_tauri_lib`（Cargo.toml 的 `[lib].name`），是因为 Windows 上 crate 名不能与 bin 名冲突
- 构建时 antd 会导致 chunk 超过 500KB 的警告，属正常现象
