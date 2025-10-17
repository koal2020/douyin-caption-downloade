# 抖音视频文案下载网站 - 快速部署需求文档

## 1. 项目概述
- **项目名称**：抖音视频文案下载网站
- **技术栈**：Next.js 14, React
- **核心功能**：视频链接输入、文案提取、结果展示和复制
- **API依赖**：n8n工作流服务

## 2. 前置条件
- GitHub账号（用于代码托管）
- Vercel账号（用于部署）
- 已部署的n8n服务（可从公网访问）

## 3. 代码准备（精简版）

### 3.1 关键代码修改
- **API调用地址修改**：将`localhost:5678`的n8n服务调用改为通过环境变量配置
- **保留核心功能**：确保以下功能正常工作
  - 视频链接输入验证
  - 文案提取API调用
  - 结果展示界面
  - 文案复制功能
  - 基础错误处理

### 3.2 环境变量配置
创建`.env`文件（生产环境需在Vercel中配置）：
```
# API基础URL配置
API_BASE_URL=https://your-deployed-n8n-server.workflows
```

## 4. 部署平台选择

### 4.1 推荐平台
- **首选**：Vercel（无需服务器配置，一键部署）
- **备选**：Netlify、Cloudflare Pages

## 5. 部署流程（精简3步）

### 5.1 代码托管
1. 在GitHub创建新仓库
2. 将本地代码推送到GitHub仓库

```bash
# 示例Git命令
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-username/douyin-caption-downloader.git
git push -u origin main
```

### 5.2 导入部署
1. 登录Vercel控制台
2. 点击"New Project"
3. 选择并导入GitHub仓库

### 5.3 环境变量配置
1. 在Vercel项目设置中找到"Environment Variables"
2. 添加环境变量`API_BASE_URL`
3. 输入已部署的n8n服务地址

## 6. 验证部署
1. 部署完成后，访问Vercel提供的URL
2. 测试视频链接输入和文案提取功能
3. 验证API调用是否成功

## 7. 可省略的步骤（简化部署）
- 性能优化（图片优化、代码分割）
- 监控系统（日志和分析工具）
- 详细使用文档
- 自定义CDN配置
- 高级安全措施（初期保留基础输入验证即可）

## 8. 常见问题排查
- **API调用失败**：检查n8n服务是否可从公网访问，环境变量配置是否正确
- **部署构建失败**：检查package.json中的构建命令，确保依赖安装正确
- **功能异常**：确认代码中的API调用路径与环境变量匹配

## 9. 部署时间估计
- **最快部署路径**：约15-30分钟
- **预计步骤数**：3-4步核心操作

---

*注：本文档基于优化后的快速部署方案，专注于最小可行产品(MVP)的快速上线。后续可根据需求逐步完善其他功能。*