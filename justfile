set dotenv-load

# 默认显示所有命令
default:
    @just --list

# 安装前端依赖
install:
    pnpm install

# 开发模式（Tauri dev，同时启动前端和 Rust 后端）
dev:
    pnpm tauri dev

# 仅启动前端开发服务器
dev-web:
    pnpm dev

# 构建生产版本
build:
    pnpm tauri build

# 仅构建前端
build-web:
    pnpm build

# Rust 检查
check:
    cd src-tauri && cargo check

# Rust clippy 检查
clippy:
    cd src-tauri && cargo clippy

# Rust 格式化
fmt:
    cd src-tauri && cargo fmt

# Rust 测试
test:
    cd src-tauri && RUST_LOG=debug cargo test -- --show-output

# Rust 运行
run:
    cd src-tauri && RUST_LOG=debug cargo run

# 运行例程
example-run name:
    cd src-tauri && RUST_LOG=debug cargo run --example {{ name }}

# 检查例程
example-check name:
    cd src-tauri && RUST_LOG=debug cargo check --example {{ name }}

# 检查例程
example-clippy name:
    cd src-tauri && RUST_LOG=debug cargo clippy --example {{ name }}

# 前端 TypeScript 类型检查
typecheck:
    npx tsc --noEmit

# 前端 + 后端全量检查
check-all: typecheck check clippy

# Rust 格式化（前端无额外格式化工具）
fmt-all: fmt
