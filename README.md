# 碎片管理 - 超碎片化信息管理PWA

## 项目介绍
这是一个超碎片化信息管理工具，使用PWA技术构建，支持离线使用和添加到主屏幕。

## 核心功能
- 碎片信息收纳与管理
- 搜索和标签筛选
- AI辅助提炼
- 本地存储
- 响应式设计

## 部署指南

### 方法一：手动上传到GitHub（推荐）

1. **访问GitHub仓库**
   - 打开：https://github.com/Scarlett-Wu111/fragment-manager

2. **上传文件**
   - 点击仓库页面的 "Add file" → "Upload files"
   - 拖拽或选择以下文件上传：
     - index.html
     - style.css
     - script.js
     - manifest.json
     - service-worker.js

3. **提交更改**
   - 在页面底部填写提交信息（如 "Initial commit"）
   - 点击 "Commit changes"

4. **启用GitHub Pages**
   - 进入仓库 "Settings" → "Pages"
   - 在 "Source" 部分：
     - Branch: 选择 "main"
     - Folder: 选择 "/ (root)"
   - 点击 "Save"
   - 等待几分钟，GitHub会生成访问URL

5. **访问应用**
   - 访问生成的URL（如 https://scarlett-wu111.github.io/fragment-manager）

### 方法二：使用GitHub Desktop（更简单）

1. **下载并安装** [GitHub Desktop](https://desktop.github.com/)
2. **克隆仓库**：File → Clone repository → 选择你的 fragment-manager 仓库
3. **复制文件**：将项目文件复制到克隆的仓库文件夹中
4. **提交更改**：在GitHub Desktop中填写提交信息并点击 "Commit to main"
5. **推送更改**：点击 "Push origin"
6. **启用GitHub Pages**：按照方法一中的步骤4操作

## 本地开发

1. **启动本地服务器**
   - 使用Python：`python -m http.server 8000`
   - 或使用其他静态服务器

2. **访问应用**
   - 打开浏览器，访问：http://localhost:8000

## PWA安装指南

### Android（Chrome）
1. 访问部署后的应用
2. 点击地址栏右侧的 "安装" 图标
3. 按照提示完成安装

### iOS（Safari）
1. 访问部署后的应用
2. 点击分享按钮
3. 选择 "添加到主屏幕"
4. 按照提示完成安装

## 技术栈
- HTML5
- CSS3
- JavaScript
- PWA (Progressive Web App)

## 项目结构
```
├── index.html          # 主页面
├── style.css           # 样式文件
├── script.js           # 功能逻辑
├── manifest.json       # PWA配置
├── service-worker.js   # 离线缓存
└── README.md           # 项目说明
```