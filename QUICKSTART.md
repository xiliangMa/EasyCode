# EasyCode 快速开始指南

## 一分钟启动

### Windows

```powershell
# 1. 安装 Bun
powershell -c "irm bun.sh/install.ps1 | iex"

# 2. 克隆项目
git clone https://github.com/your-username/easycode.git
cd easycode

# 3. 安装依赖
bun install

# 4. 启动开发服务器
bun run dev
# 在新终端中运行
cd packages/app && bun dev -- --port 4444
```

### macOS

```bash
# 1. 安装 Bun
curl -fsSL https://bun.sh/install | bash

# 2. 克隆项目
git clone https://github.com/your-username/easycode.git
cd easycode

# 3. 安装依赖
bun install

# 4. 启动开发服务器
bun run dev
# 在新终端中运行
cd packages/app && bun dev -- --port 4444
```

### Linux

```bash
# 1. 安装 Bun
curl -fsSL https://bun.sh/install | bash

# 2. 安装系统依赖 (Ubuntu/Debian)
sudo apt-get update
sudo apt-get install -y libwebkit2gtk-4.0-dev build-essential curl wget file

# 3. 克隆项目
git clone https://github.com/your-username/easycode.git
cd easycode

# 4. 安装依赖
bun install

# 5. 启动开发服务器
bun run dev
# 在新终端中运行
cd packages/app && bun dev -- --port 4444
```

## 访问应用

1. **Web 版**: 打开浏览器访问 `http://localhost:4444`
2. **桌面版**:
   ```bash
   cd packages/desktop
   bun run tauri dev
   ```

## 打包应用

### 打包当前平台

```bash
cd packages/desktop
bun run tauri build
```

### 打包所有平台

```bash
cd packages/desktop
# Windows
bun run tauri build --target x86_64-pc-windows-msvc

# macOS (Intel)
bun run tauri build --target x86_64-apple-darwin

# macOS (Apple Silicon)
bun run tauri build --target aarch64-apple-darwin

# Linux
bun run tauri build --target x86_64-unknown-linux-gnu
```

## 输出文件位置

构建完成后，文件在 `packages/desktop/target/release/` 目录：

- **Windows**: `easycode_1.0.0_x64-setup.exe`
- **macOS**: `EasyCode_1.0.0_x64.dmg` 或 `EasyCode.app`
- **Linux**: `easycode_1.0.0_amd64.deb`

## 故障排除

### 常见问题

1. **Bun 安装失败**

   ```bash
   # 使用 npm 替代
   npm install
   ```

2. **Rust 错误**

   ```bash
   # 更新 Rust
   rustup update
   cargo clean
   ```

3. **构建失败**
   ```bash
   # 清理并重试
   bun run clean
   bun install
   ```

### 获取帮助

- 详细文档: [DEVELOPMENT.md](./DEVELOPMENT.md)
- 问题报告: GitHub Issues
- 讨论: GitHub Discussions

---

**提示**: 首次运行可能需要下载依赖，请耐心等待。构建桌面版需要安装 Rust 和平台特定的构建工具。
