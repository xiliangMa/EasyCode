# EasyCode 开发与打包指南

## 项目概述

EasyCode 是一个基于 OpenCode 的 AI 编程助手，具有定制化的液态玻璃主题和白色 Logo。本项目使用 Bun + TypeScript + SolidJS + Tauri 技术栈。

## 系统要求

### 所有平台

- **Node.js**: 18.0.0 或更高版本
- **Bun**: 1.0.0 或更高版本（推荐使用 Bun）
- **Git**: 版本控制
- **Rust**: 1.70.0 或更高版本（用于桌面版打包）

### Windows 额外要求

- **Visual Studio Build Tools**: 包含 C++ 构建工具
- **Windows 10/11 SDK**
- **Rust MSVC 工具链**: `rustup default stable-msvc`

### macOS 额外要求

- **Xcode Command Line Tools**: `xcode-select --install`
- **Homebrew**（推荐）

### Linux 额外要求

- **开发工具**: `build-essential`, `curl`, `wget`, `file`
- **WebKit2GTK**: `libwebkit2gtk-4.0-dev`
- **其他依赖**:

  ```bash
  # Ubuntu/Debian
  sudo apt-get install libwebkit2gtk-4.0-dev \
      build-essential \
      curl \
      wget \
      file \
      libssl-dev \
      libgtk-3-dev \
      libayatana-appindicator3-dev \
      librsvg2-dev

  # Fedora
  sudo dnf install webkit2gtk4.0-devel \
      openssl-devel \
      curl \
      wget \
      file \
      libappindicator-gtk3-devel \
      librsvg2-devel

  # Arch Linux
  sudo pacman -S webkit2gtk-4.0 \
      base-devel \
      curl \
      wget \
      file \
      openssl \
      appmenu-gtk-module \
      gtk3 \
      libappindicator-gtk3 \
      librsvg
  ```

## 环境设置

### 1. 克隆项目

```bash
git clone https://github.com/your-username/easycode.git
cd easycode
```

### 2. 安装 Bun

```bash
# macOS/Linux
curl -fsSL https://bun.sh/install | bash

# Windows (PowerShell)
powershell -c "irm bun.sh/install.ps1 | iex"
```

### 3. 安装 Rust

```bash
# 所有平台
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Windows 额外步骤
rustup default stable-msvc
```

### 4. 安装项目依赖

```bash
# 安装根目录依赖
bun install

# 安装所有工作区依赖
bun install --frozen-lockfile
```

## 运行项目

### 开发模式（Web 版）

#### 方法 1：完整开发环境

```bash
# 启动后端服务器（端口 4096）
cd packages/opencode
bun run --conditions=browser ./src/index.ts serve --port 4096

# 在新终端中启动前端应用（端口 4444）
cd packages/app
bun dev -- --port 4444

# 访问 http://localhost:4444
```

#### 方法 2：快速启动

```bash
# 使用根目录脚本（启动后端）
bun run dev

# 在新终端中启动前端
cd packages/app && bun dev -- --port 4444
```

#### 方法 3：生产模式预览

```bash
# 构建前端
cd packages/app
bun run build

# 预览构建结果
bun run preview -- --port 4444
```

### 桌面版开发

#### Tauri 开发模式

```bash
# 进入桌面包目录
cd packages/desktop

# 安装 Tauri CLI（如果未安装）
cargo install tauri-cli

# 开发模式运行
bun run tauri dev

# 或直接使用 cargo
cargo tauri dev
```

#### 构建桌面版

```bash
# 开发构建
cd packages/desktop
bun run tauri build --debug

# 生产构建
bun run tauri build
```

## 平台特定说明

### Windows 开发

```bash
# 1. 安装 Visual Studio Build Tools
# 从 https://visualstudio.microsoft.com/downloads/ 下载
# 选择 "Desktop development with C++"

# 2. 设置 Rust 工具链
rustup default stable-msvc
rustup target add x86_64-pc-windows-msvc

# 3. 设置环境变量（如果需要）
set RUSTFLAGS=-C target-feature=+crt-static
```

### macOS 开发

```bash
# 1. 安装 Xcode Command Line Tools
xcode-select --install

# 2. 设置 Rust 目标
rustup target add x86_64-apple-darwin
rustup target add aarch64-apple-darwin

# 3. 安装 codesign 证书（用于签名）
# 从 Apple Developer 获取开发者证书
```

### Linux 开发

```bash
# 1. 安装系统依赖（见上文）
# 2. 设置 Rust 目标
rustup target add x86_64-unknown-linux-gnu

# 3. 对于 AppImage 构建
sudo apt-get install libfuse2  # Ubuntu/Debian
```

## 打包为多平台桌面应用

### 1. 配置打包设置

编辑 `packages/desktop/tauri.conf.json` 文件：

```json
{
  "build": {
    "beforeDevCommand": "bun run build",
    "beforeBuildCommand": "bun run build",
    "devPath": "http://localhost:4444",
    "distDir": "../app/dist"
  },
  "package": {
    "productName": "EasyCode",
    "version": "1.0.0"
  },
  "tauri": {
    "bundle": {
      "active": true,
      "targets": "all",  # 打包所有平台
      "identifier": "com.easycode.app",
      "icon": [
        "icons/32x32.png",
        "icons/128x128.png",
        "icons/128x128@2x.png",
        "icons/icon.icns",
        "icons/icon.ico"
      ]
    }
  }
}
```

### 2. 构建所有平台

#### 方法 A：使用 Tauri CLI（推荐）

```bash
cd packages/desktop

# 构建当前平台
bun run tauri build

# 构建特定平台
bun run tauri build --target x86_64-pc-windows-msvc
bun run tauri build --target x86_64-apple-darwin
bun run tauri build --target aarch64-apple-darwin
bun run tauri build --target x86_64-unknown-linux-gnu

# 构建所有支持的平台
bun run tauri build --target all
```

#### 方法 B：使用 GitHub Actions（自动化）

创建 `.github/workflows/release.yml`：

```yaml
name: Release
on:
  push:
    tags:
      - "v*"
jobs:
  create-release:
    runs-on: ubuntu-latest
    outputs:
      release_id: ${{ steps.create-release.outputs.result }}
    steps:
      - uses: actions/create-release@v1
        id: create-release
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        with:
          tag_name: ${{ github.ref }}
          release_name: Release ${{ github.ref }}
          draft: true
          prerelease: false

  build-tauri:
    needs: create-release
    strategy:
      fail-fast: false
      matrix:
        platform: [macos-latest, ubuntu-latest, windows-latest]
    runs-on: ${{ matrix.platform }}
    steps:
      - uses: actions/checkout@v4
      - name: setup node
        uses: actions/setup-node@v4
        with:
          node-version: 18
      - name: install Rust
        uses: dtolnay/rust-toolchain@stable
      - name: install dependencies (ubuntu only)
        if: matrix.platform == 'ubuntu-latest'
        run: |
          sudo apt-get update
          sudo apt-get install -y libwebkit2gtk-4.0-dev libssl-dev
      - name: install frontend dependencies
        run: bun install
      - name: build app
        uses: tauri-apps/tauri-action@v0
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
        with:
          releaseId: ${{ needs.create-release.outputs.release_id }}
```

### 3. 输出文件说明

构建完成后，在 `packages/desktop/target/release` 目录下：

#### Windows

- `easycode_1.0.0_x64-setup.exe` - Windows 安装程序
- `easycode_1.0.0_x64-portable.exe` - 便携版

#### macOS

- `EasyCode.app` - macOS 应用程序包
- `EasyCode_1.0.0_x64.dmg` - 磁盘映像（Intel）
- `EasyCode_1.0.0_aarch64.dmg` - 磁盘映像（Apple Silicon）

#### Linux

- `easycode_1.0.0_amd64.deb` - Debian/Ubuntu 包
- `easycode_1.0.0_x86_64.rpm` - Fedora/RHEL 包
- `easycode_1.0.0_amd64.AppImage` - 通用 AppImage

## 测试

### 单元测试

```bash
# 运行所有测试
bun test

# 运行特定包的测试
cd packages/opencode && bun test
cd packages/app && bun test
```

### 类型检查

```bash
# 检查所有包的类型
bun run typecheck

# 检查特定包
cd packages/ui && bun run typecheck
```

### 代码质量

```bash
# 代码格式化
bun run format

# 代码检查
bun run lint
```

## 常见问题

### Q: Bun 安装失败

**A**: 尝试使用 npm 替代：

```bash
npm install
# 或使用 yarn/pnpm
```

### Q: Rust 编译错误

**A**: 确保 Rust 工具链正确：

```bash
rustup update
rustup component add rust-src
cargo clean
```

### Q: Tauri 构建失败（Windows）

**A**: 确保安装了正确的工具链：

1. 安装 Visual Studio Build Tools
2. 设置 Rust 为 MSVC 工具链：`rustup default stable-msvc`
3. 重启终端

### Q: 图标不显示

**A**: 确保图标文件存在：

```bash
# 生成图标
cd packages/desktop
bun run tauri icon path/to/icon.png
```

### Q: 打包文件过大

**A**: 优化构建配置：

```json
{
  "tauri": {
    "bundle": {
      "resources": [],
      "externalBin": [],
      "deb": {
        "depends": []
      }
    }
  }
}
```

## 开发脚本参考

### 根目录脚本

```bash
# 开发服务器
bun run dev

# 类型检查
bun run typecheck

# 清理构建
bun run clean

# 格式化代码
bun run format
```

### 应用包脚本

```bash
cd packages/app

# 开发服务器
bun dev -- --port 4444

# 生产构建
bun run build

# 预览
bun run preview
```

### 桌面包脚本

```bash
cd packages/desktop

# 开发模式
bun run tauri dev

# 构建
bun run tauri build

# iOS 构建（需要 macOS）
bun run tauri build --target aarch64-apple-ios
```

## 贡献指南

1. Fork 项目
2. 创建功能分支：`git checkout -b feature/amazing-feature`
3. 提交更改：`git commit -m 'Add amazing feature'`
4. 推送到分支：`git push origin feature/amazing-feature`
5. 创建 Pull Request

## 许可证

MIT License - 详见 LICENSE 文件

## 支持

- 问题报告：[GitHub Issues](https://github.com/your-username/easycode/issues)
- 讨论：[GitHub Discussions](https://github.com/your-username/easycode/discussions)
- 文档：[项目 Wiki](https://github.com/your-username/easycode/wiki)

---

**注意**: EasyCode 是基于 OpenCode 的定制版本，保留了 OpenCode 的核心功能，但具有独特的 UI 主题和品牌标识。
