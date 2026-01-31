<p align="center">
  <a href="https://opencode.ai">
    <picture>
      <source srcset="packages/console/app/src/asset/logo-ornate-dark.svg" media="(prefers-color-scheme: dark)">
      <source srcset="packages/console/app/src/asset/logo-ornate-light.svg" media="(prefers-color-scheme: light)">
      <img src="packages/console/app/src/asset/logo-ornate-light.svg" alt="OpenCode logo">
    </picture>
  </a>
</p>
<p align="center">EasyCode - Customized AI coding assistant with liquid glass theme</p>
<p align="center">
  <a href="https://opencode.ai/discord"><img alt="Discord" src="https://img.shields.io/discord/1391832426048651334?style=flat-square&label=discord" /></a>
  <a href="https://www.npmjs.com/package/opencode-ai"><img alt="npm" src="https://img.shields.io/npm/v/opencode-ai?style=flat-square" /></a>
  <a href="https://github.com/anomalyco/opencode/actions/workflows/publish.yml"><img alt="Build status" src="https://img.shields.io/github/actions/workflow/status/anomalyco/opencode/publish.yml?style=flat-square&branch=dev" /></a>
</p>

<p align="center">
  <a href="README.md">English</a> |
  <a href="README.zh.md">简体中文</a> |
  <a href="README.zht.md">繁體中文</a> |
  <a href="README.ko.md">한국어</a> |
  <a href="README.de.md">Deutsch</a> |
  <a href="README.es.md">Español</a> |
  <a href="README.fr.md">Français</a> |
  <a href="README.it.md">Italiano</a> |
  <a href="README.da.md">Dansk</a> |
  <a href="README.ja.md">日本語</a> |
  <a href="README.pl.md">Polski</a> |
  <a href="README.ru.md">Русский</a> |
  <a href="README.ar.md">العربية</a> |
  <a href="README.no.md">Norsk</a> |
  <a href="README.br.md">Português (Brasil)</a> |
  <a href="README.th.md">ไทย</a>
</p>

[![OpenCode Terminal UI](packages/web/src/assets/lander/screenshot.png)](https://opencode.ai)

---

### Development Installation

EasyCode is a customized version of OpenCode. To run it locally:

```bash
# Clone the repository
git clone https://github.com/your-username/easycode.git
cd easycode

# Install dependencies
bun install

# Run development server
bun run dev

# For detailed platform-specific instructions, see [Development Guide](./DEVELOPMENT.md)
```

> [!TIP]
> Remove versions older than 0.1.x before installing.

### Desktop App

EasyCode can be packaged as a desktop application for all major platforms. For building instructions, see [Development Guide](./DEVELOPMENT.md).

| Platform              | Build Output                   |
| --------------------- | ------------------------------ |
| macOS (Apple Silicon) | `EasyCode_1.0.0_aarch64.dmg`   |
| macOS (Intel)         | `EasyCode_1.0.0_x64.dmg`       |
| Windows               | `easycode_1.0.0_x64-setup.exe` |
| Linux                 | `.deb`, `.rpm`, or AppImage    |

#### Installation Directory

The install script respects the following priority order for the installation path:

1. `$OPENCODE_INSTALL_DIR` - Custom installation directory
2. `$XDG_BIN_DIR` - XDG Base Directory Specification compliant path
3. `$HOME/bin` - Standard user binary directory (if exists or can be created)
4. `$HOME/.opencode/bin` - Default fallback

```bash
# Examples
OPENCODE_INSTALL_DIR=/usr/local/bin curl -fsSL https://opencode.ai/install | bash
XDG_BIN_DIR=$HOME/.local/bin curl -fsSL https://opencode.ai/install | bash
```

### Features

EasyCode includes all the powerful features of OpenCode with a customized UI:

- **Liquid Glass Theme**: Dark theme with glass morphism effects
- **White Logo**: Clean, visible branding
- **Multi-platform Support**: Windows, macOS, Linux
- **AI Coding Assistant**: Built-in agents for development and analysis
- **Desktop & Web**: Available as both desktop app and web interface

### Documentation

- [Development Guide](./DEVELOPMENT.md) - Running and building on all platforms
- [OpenCode Documentation](https://opencode.ai/docs) - Original OpenCode documentation (most features apply)

### Development & Building

For detailed instructions on running and building EasyCode on different platforms, see our [Development Guide](./DEVELOPMENT.md).

### Contributing

If you're interested in contributing to EasyCode, please read our [contributing docs](./CONTRIBUTING.md) before submitting a pull request.

### About EasyCode

EasyCode is a customized version of OpenCode with:

- Custom liquid glass dark theme
- White EasyCode branding
- Platform-specific optimizations
- Enhanced visual design

This project is based on the open source OpenCode project but includes significant UI/UX customizations.

### Quick Start

1. **Clone and install**:

   ```bash
   git clone https://github.com/your-username/easycode.git
   cd easycode
   bun install
   ```

2. **Run development server**:

   ```bash
   # Start backend
   bun run dev

   # In another terminal, start frontend
   cd packages/app && bun dev -- --port 4444
   ```

3. **Build for production**:

   ```bash
   # Web version
   cd packages/app && bun run build

   # Desktop version
   cd packages/desktop && bun run tauri build
   ```

For complete instructions, see [Development Guide](./DEVELOPMENT.md).

---

**Based on** [OpenCode](https://github.com/anomalyco/opencode) - The open source AI coding agent
