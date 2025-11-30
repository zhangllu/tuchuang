# 🚀 部署指南

## 📦 已部署到 GitHub

✅ **GitHub 部署状态**: 已成功部署
- **仓库地址**: https://github.com/zhangllu/tuchuang
- **分支**: main
- **部署时间**: 2025-11-30 20:02:35
- **标签**: v0.0.1

### 推送命令：
```bash
git remote add github https://github.com/zhangllu/tuchuang.git
git push -u github main
git push github --tags
```

---

## 📦 已部署到 cnb.cool

✅ **cnb.cool 部署状态**: 已成功部署
- **仓库地址**: https://cnb.cool/luyu1008/tuchuang001
- **分支**: main
- **部署时间**: 2025-11-30 19:41:06

### 推送命令：
```bash
git remote add origin https://cnb:b2KN6b2nDSzT15fehdeQEPDO6FE@cnb.cool/luyu1008/tuchuang001.git
git push -u origin main
```

---

## 方案一：Railway.app 部署（推荐⭐⭐⭐⭐⭐）

### 优点：
- ✅ 免费额度足够个人使用
- ✅ 支持 Node.js 后端
- ✅ 自动 HTTPS
- ✅ 一键部署
- ✅ 每次更新自动部署

### 部署步骤：

1. **注册 Railway 账号**
   - 访问：https://railway.app
   - 用 GitHub 账号登录

2. **创建新项目**
   - 点击 "New Project"
   - 选择 "Deploy from GitHub repo"
   - 选择你的仓库

3. **配置部署**
   - Railway 会自动检测到 `server.js`
   - 无需额外配置

4. **获取访问地址**
   - 部署完成后，Railway 会提供一个 URL
   - 例如：`https://your-app.railway.app`

5. **修改本地配置（可选）**
   - 代码中已使用动态 URL，无需修改

### 成本：
- 免费：每月 500 小时运行时间，1GB 内存
- 超出后按使用量付费（很便宜）

---

## 方案二：Render.com 部署（推荐⭐⭐⭐）

### 优点：
- ✅ 完全免费
- ✅ 自动部署

### 部署步骤：
1. 访问：https://render.com
2. 连接 GitHub 仓库
3. 创建 Web Service
4. 设置启动命令：`npm start`
5. 部署完成后获取 URL

---

## 方案三：自建服务器（推荐⭐⭐）

如果你有自己的服务器：

```bash
# 1. 克隆仓库
git clone <你的仓库地址>
cd imagebed

# 2. 安装依赖
npm install

# 3. 使用 PM2 管理进程
npm install -g pm2
pm2 start server.js --name "imagebed"

# 4. 配置 Nginx 反向代理
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## ⚠️ 注意事项

### Railway 部署步骤详解：

1. **推送代码到 GitHub**
   ```bash
   git remote add origin <你的GitHub仓库地址>
   git push -u origin main
   ```

2. **在 Railway 中部署**
   - 连接你的 GitHub 仓库
   - Railway 会自动部署

3. **修改访问权限**
   - Railway 默认提供公网访问
   - 图片链接将自动使用 Railway 的域名

4. **获取新的图片链接**
   - 部署后，使用新的 URL 测试上传
   - 例如：`https://abc123.railway.app/uploads/xxx.jpg`

### 文件存储说明：
- Railway 重启后，uploads 文件夹会丢失
- 如果需要持久化存储，建议使用云存储（后面会讲）

### 升级到云存储（推荐）：
如果想要永久保存图片，可以集成：
- AWS S3
- 阿里云 OSS
- 腾讯云 COS
- Cloudinary

---

## 🔧 部署后测试

1. 访问你的部署地址，例如：`https://abc123.railway.app`
2. 上传一张测试图片
3. 复制 Markdown 链接
4. 在其他网站使用链接，确认图片能正常显示

---

## 🆘 遇到问题？

### Q: 部署后图片上传失败？
A: 检查 Railway 日志，确认服务器启动成功

### Q: 图片链接无效？
A: 确保使用部署后的完整 URL（不是 localhost）

### Q: 如何自定义域名？
A: Railway Pro 版本支持自定义域名

---

## 📝 完整部署命令

```bash
# 1. 创建 GitHub 仓库后
git remote add origin https://github.com/你的用户名/imagebed.git
git push -u origin main

# 2. 在 Railway.app 中
# - 点击 "New Project"
# - 选择 "Deploy from GitHub repo"
# - 选择 imagebed 仓库
# - 等待部署完成

# 3. 获取访问地址
# 例如：https://imagebed-production-xxx.up.railway.app

# 4. 测试
curl https://你的地址/uploads/test-image.jpg
```