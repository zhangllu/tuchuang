# Claude Code 配置文件

## 项目信息
- **项目名称**: 简易图床网站
- **项目类型**: Node.js + Express 图床应用
- **开发语言**: 中文

## 开发环境配置

### 设备信息
- **设备类型**: 搭载 Apple 芯片的 Mac 电脑 (M1/M2/M3)
- **操作系统**: macOS

### Node.js 管理
- **包管理器**: bun（主要）/ npm（备用）
- **Node.js 版本**: 通过 bun 安装管理
- **包管理命令**:
  - 安装依赖: `bun install` 或 `npm install`
  - 启动服务: `bun start` 或 `npm start`
  - 开发模式: `bun dev` 或 `npm run dev`

### Python 环境
- **Python 版本管理**: uv
- **虚拟环境**: 通过 uv 配置和管理
- **使用说明**: 如需 Python 相关工具，使用 uv 进行包管理

### Git 代码托管
- **主平台**: cnb.cool
- **备用平台**: GitHub
- **默认分支**: main
- **提交语言**: 中文

## 项目结构

```
imagebed/
├── server.js          # Express 后端服务器
├── public/            # 前端静态文件
│   └── index.html     # 主页面
├── uploads/           # 图片存储目录（上传文件存放处）
├── package.json       # 项目依赖配置
├── .gitignore         # Git 忽略文件
└── README.md          # 项目说明文档
```

## 核心功能

1. **图片上传**
   - 支持拖拽上传
   - 支持点击选择文件
   - 支持格式：JPG, PNG, GIF, WEBP
   - 文件大小限制：10MB

2. **Markdown 链接生成**
   - 自动生成 Markdown 格式图片链接
   - 一键复制到剪贴板

3. **图片管理**
   - 图片库展示
   - 删除不需要的图片

## 本地开发

### 启动服务
```bash
# 安装依赖
bun install
# 或
npm install

# 启动开发服务器
bun dev
# 或
npm run dev
```

### 访问应用
- 本地地址: http://localhost:3000
- API 端点: http://localhost:3000/api

## 部署指南

推荐部署平台：
1. **Railway.app** - 自动化部署，支持 Node.js
2. **Render.com** - 免费额度，自动 HTTPS
3. **自建服务器** - 完全控制

详细部署说明请参考 [DEPLOY.md](./DEPLOY.md)

## 版本管理

本项目采用 **语义化版本号（Semantic Versioning）** 进行版本管理。

### 版本号格式
```
vMAJOR.MINOR.PATCH
```

- **MAJOR**: 主版本号 - 不兼容的 API 变更
- **MINOR**: 次版本号 - 向下兼容的功能性新增
- **PATCH**: 修订版本号 - 向下兼容的问题修正

### 当前版本
**v0.0.1** - 初始版本（2025-11-30）

### 版本更新规则

1. **PATCH 版本更新** (v0.0.1 → v0.0.2)
   - 修复 Bug
   - 性能优化
   - 小幅改进
   - **触发条件**: 微小的修改、bug 修复、文档更新

2. **MINOR 版本更新** (v0.0.1 → v0.1.0)
   - 新增功能
   - 向下兼容的变更
   - **触发条件**: 新增功能、UI 改进、新增 API 端点等重大改动

3. **MAJOR 版本更新** (v0.1.0 → v1.0.0)
   - 不兼容的 API 变更
   - 架构重构
   - **触发条件**: 重大架构变更、破坏性更新

### 版本标签操作

#### 创建新版本标签
```bash
# PATCH 版本更新
git tag -a v0.0.2 -m "v0.0.2: 修复上传失败问题"

# MINOR 版本更新
git tag -a v0.1.0 -m "v0.1.0: 新增图片压缩功能"

# MAJOR 版本更新
git tag -a v1.0.0 -m "v1.0.0: 架构重构，支持云存储"
```

#### 推送标签到远程仓库
```bash
# 推送单个标签
git push origin v0.0.2

# 推送所有标签
git push origin --tags
```

#### 查看版本历史
```bash
# 查看所有标签
git tag

# 查看标签详情
git show v0.0.1

# 查看版本历史
git log --oneline --decorate
```

### 版本发布流程

1. **代码修改完成**
   ```bash
   git add .
   git commit -m "提交信息"
   ```

2. **决定版本号**
   - 根据修改类型选择版本号类型

3. **创建标签**
   ```bash
   git tag -a vX.Y.Z -m "版本说明"
   ```

4. **推送代码和标签**
   ```bash
   git push origin main
   git push origin vX.Y.Z
   ```

5. **更新 CLAUDE.md**
   - 记录版本更新信息
   - 更新 "当前版本" 字段
   - 更新版本更新历史

### 版本更新策略

- **小改动** → PATCH 版本 (0.0.1 位递增)
- **新功能** → MINOR 版本 (0.1 位递增)
- **大变更** → MAJOR 版本 (1.0 位递增)

**示例**：
- v0.0.1 → v0.0.2 (Bug 修复)
- v0.0.2 → v0.1.0 (新增图片库功能)
- v0.1.0 → v0.1.1 (修复图片库 Bug)
- v0.1.1 → v0.2.0 (新增云存储支持)
- v0.2.0 → v1.0.0 (架构重构)

---

## 注意事项

1. **文件存储**: 当前使用本地文件系统，重启后 uploads 文件夹会清空
2. **生产环境**: 建议使用云存储（如 AWS S3、阿里云 OSS）
3. **安全性**: 部署到公网前请检查安全设置
4. **备份**: 定期备份重要图片
5. **版本管理**: 每次重大更新必须创建对应 tag

## 常用命令

```bash
# 提交代码到 Git
git add .
git commit -m "提交信息"
git push origin main

# 检查项目状态
git status
git log --oneline

# 安装新依赖
bun add package-name
npm install package-name

# 删除依赖
bun remove package-name
npm uninstall package-name
```

## 技术栈

- **后端**: Node.js + Express
- **文件上传**: Multer
- **前端**: HTML + CSS + JavaScript
- **存储**: 本地文件系统
- **部署**: Railway.app / Render.com

## 联系方式

如有问题或建议，请通过 GitHub Issues 或直接联系开发团队。

---

*最后更新: 2025-11-30 | 当前版本: v0.0.1*