# Vercel部署指南

本指南详细说明如何按照requirements.md中5.2节和5.3节的要求，将项目部署到Vercel平台。

## 1. 代码托管（完成部分步骤）

我们已经在本地完成了以下步骤：
- ✅ 初始化Git仓库 (`git init`)
- ✅ 创建并配置.gitignore文件
- ✅ 添加所有文件到Git跟踪 (`git add .`)
- ✅ 提交初始代码 (`git commit -m "Initial commit"`)

接下来需要您在GitHub上创建仓库并完成推送。

## 2. 在GitHub创建仓库并完成推送

### 步骤1：登录GitHub
1. 打开浏览器，访问 [GitHub官网](https://github.com)
2. 使用您的GitHub账号登录

### 步骤2：创建新仓库
1. 点击页面右上角的"+"图标，选择"New repository"
2. 在"Repository name"字段中输入仓库名称，例如：`douyin-caption-downloader`
3. 可选：添加仓库描述
4. 选择仓库可见性：Public或Private
5. **重要**：不要初始化仓库（不勾选任何初始化选项）
6. 点击"Create repository"按钮

### 步骤3：完成代码推送
1. 创建仓库后，在仓库页面复制GitHub提供的远程仓库URL
2. 在本地项目目录的命令行中执行以下命令（替换URL为您的仓库URL）：

```bash
# 添加远程仓库
git remote add origin https://github.com/your-username/douyin-caption-downloader.git

# 推送代码到GitHub
git push -u origin main
```

## 3. Vercel导入部署

### 步骤1：登录Vercel
1. 打开浏览器，访问 [Vercel官网](https://vercel.com)
2. 使用您的Vercel账号登录（可以使用GitHub账号快速登录）

### 步骤2：导入GitHub仓库
1. 登录后，点击仪表盘上的"New Project"按钮
2. 在"Import Git Repository"页面，选择"GitHub"
3. 如果尚未授权，按照提示授权Vercel访问您的GitHub账号
4. 在仓库列表中找到并选择您刚刚创建的`douyin-caption-downloader`仓库
5. 点击"Import"按钮

### 步骤3：配置项目设置
1. 在"Configure Project"页面，保留默认配置即可
2. 确认Framework Preset显示为"Next.js"
3. Build and Output Settings保持默认值
4. 滚动到"Environment Variables"部分

## 4. Vercel环境变量配置

### 步骤1：添加环境变量
1. 在"Environment Variables"部分，点击"Add"按钮
2. 添加以下环境变量：
   - **Name**: `API_BASE_URL`
   - **Value**: 输入您已部署的n8n服务地址，例如：`https://your-deployed-n8n-server.workflows`
   - **Scope**: 选择"Production"

### 步骤2：部署项目
1. 确认所有配置正确后，点击"Deploy"按钮
2. Vercel将开始构建和部署您的项目
3. 等待部署完成（通常需要1-2分钟）

## 5. 验证部署

### 步骤1：访问部署的网站
1. 部署完成后，Vercel会显示"Congratulations!"页面
2. 点击"Go to Dashboard"按钮
3. 在项目仪表盘上，找到并点击生成的URL（通常格式为：`https://douyin-caption-downloader.vercel.app`）

### 步骤2：测试功能
1. 在网站页面，输入一个抖音视频链接
2. 点击"提取文案"按钮
3. 验证文案提取功能是否正常工作
4. 测试文案复制功能

## 6. 部署注意事项

- **环境变量**：确保在Vercel中配置的`API_BASE_URL`指向正确的、可从公网访问的n8n服务地址
- **构建失败**：如果构建失败，请检查package.json中的依赖和构建命令
- **API调用失败**：确保n8n服务可从公网访问，并且环境变量配置正确
- **域名**：Vercel提供免费的域名，您也可以绑定自定义域名

## 7. 后续维护

- 代码更新后，推送至GitHub仓库，Vercel会自动重新部署
- 如需修改环境变量，可在Vercel项目设置中更新并重新部署
- 定期检查Vercel日志，排查可能的错误

---

*注：本指南基于requirements.md中5.2节和5.3节的部署要求。请根据您的实际情况调整GitHub用户名、仓库名称和n8n服务地址。*