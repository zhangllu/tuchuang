const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// 确保uploads目录存在
if (!fs.existsSync('./uploads')) {
  fs.mkdirSync('./uploads');
}

// 配置multer用于图片上传
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 限制10MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('只允许上传 JPEG, JPG, PNG, GIF, WEBP 格式的图片！'));
    }
  }
});

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// 主页路由
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 上传图片API
app.post('/api/upload', upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: '没有上传文件' });
    }

    const imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
    const markdownLink = `![image](${imageUrl})`;

    res.json({
      success: true,
      url: imageUrl,
      markdown: markdownLink,
      filename: req.file.filename
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 获取上传的图片列表
app.get('/api/images', (req, res) => {
  fs.readdir('./uploads', (err, files) => {
    if (err) {
      return res.status(500).json({ error: '无法读取图片' });
    }

    const images = files.map(filename => ({
      filename,
      url: `${req.protocol}://${req.get('host')}/uploads/${filename}`,
      markdown: `![image](${req.protocol}://${req.get('host')}/uploads/${filename})`
    }));

    res.json(images);
  });
});

// 删除图片
app.delete('/api/images/:filename', (req, res) => {
  const filename = req.params.filename;
  const filepath = path.join('./uploads', filename);

  fs.unlink(filepath, (err) => {
    if (err) {
      return res.status(404).json({ error: '文件不存在' });
    }
    res.json({ success: true, message: '图片已删除' });
  });
});

app.listen(PORT, () => {
  console.log(`图床服务器运行在 http://localhost:${PORT}`);
});