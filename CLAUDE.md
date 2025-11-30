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

## 注意事项

1. **文件存储**: 当前使用本地文件系统，重启后 uploads 文件夹会清空
2. **生产环境**: 建议使用云存储（如 AWS S3、阿里云 OSS）
3. **安全性**: 部署到公网前请检查安全设置
4. **备份**: 定期备份重要图片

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

*最后更新: 2025-11-30*