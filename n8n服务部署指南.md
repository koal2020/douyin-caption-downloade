# n8n服务部署指南

## 1. n8n简介
n8n是一个开源的工作流自动化平台，可以连接各种应用和服务，用于构建自动化工作流。在抖音文案提取项目中，n8n用于处理视频链接并提取文案。

## 2. 部署方案选择

### 2.1 推荐部署方式（最简单）
**使用Docker部署** - 最快速、最简单的方式，适合大多数用户

### 2.2 其他部署选项
- Vercel Serverless Functions（高级用户）
- 云服务器直接部署（AWS、阿里云、腾讯云等）
- n8n Cloud（官方托管服务，付费）

## 3. Docker部署详细步骤

### 3.1 前置条件
- 已安装Docker Desktop（Windows/Mac）或Docker Engine（Linux）
- 有公网可访问的服务器或使用ngrok等工具进行内网穿透

### 3.2 部署命令

#### Windows（PowerShell）
```powershell
# 创建n8n容器并映射端口8080
# 设置数据库存储位置为本地的n8n-data文件夹
docker run -it --rm \
  --name n8n \
  -p 8080:5678 \
  -e N8N_BASIC_AUTH_ACTIVE=true \
  -e N8N_BASIC_AUTH_USER=your_username \
  -e N8N_BASIC_AUTH_PASSWORD=your_secure_password \
  -v ${PWD}\n8n-data:/home/node/.n8n \
  n8nio/n8n
```

#### Mac/Linux
```bash
docker run -it --rm \
  --name n8n \
  -p 8080:5678 \
  -e N8N_BASIC_AUTH_ACTIVE=true \
  -e N8N_BASIC_AUTH_USER=your_username \
  -e N8N_BASIC_AUTH_PASSWORD=your_secure_password \
  -v ~/.n8n:/home/node/.n8n \
  n8nio/n8n
```

### 3.3 访问n8n界面
部署成功后，可以通过以下地址访问n8n界面：
```
http://localhost:8080
```

## 4. 创建抖音文案提取工作流

### 4.1 导入工作流
1. 登录n8n界面
2. 点击右上角的"Import Workflow"
3. 导入你的抖音文案提取工作流JSON文件

### 4.2 配置Webhook
1. 在工作流中找到Webhook节点
2. 确保配置为"POST"方法
3. 复制生成的Webhook URL
4. 这个URL将用于你的前端API调用

### 4.3 测试工作流
1. 点击工作流界面右上角的"Execute Workflow"
2. 使用Postman或curl测试Webhook
3. 确保工作流能正确提取抖音视频文案

## 5. 公网访问配置

### 5.1 云服务器部署（推荐）
1. 在云服务器上安装Docker
2. 使用上述Docker命令部署n8n
3. 配置安全组，开放8080端口
4. 可以通过服务器公网IP:8080访问n8n

### 5.2 内网穿透方案（测试用）
使用ngrok进行临时公网访问：

```bash
# 下载并安装ngrok后执行
ngrok http 8080
```
获取生成的公网URL，例如：`https://xxxx-xx-xx-xx-xx.ngrok-free.app`

注意：ngrok免费版有会话限制，生产环境建议使用云服务器部署。

## 6. 更新环境变量

### 6.1 本地开发环境
修改项目根目录下的`.env`文件：
```
API_BASE_URL=https://你的n8n服务公网地址/webhook/你的webhook-id
```

### 6.2 Vercel部署环境
在Vercel项目设置中配置环境变量：
1. 进入Vercel项目控制台
2. 点击"Settings" -> "Environment Variables"
3. 添加`API_BASE_URL`变量和对应的值

## 7. 生产环境优化（可选）

### 7.1 使用PostgreSQL数据库
```bash
docker run -d \
  --name postgres \
  -e POSTGRES_USER=n8n \
  -e POSTGRES_PASSWORD=n8n \
  -e POSTGRES_DB=n8n \
  -v postgres-data:/var/lib/postgresql/data \
  postgres:11

docker run -it --rm \
  --name n8n \
  -p 8080:5678 \
  -e DB_TYPE=postgresdb \
  -e DB_POSTGRESDB_HOST=postgres \
  -e DB_POSTGRESDB_PORT=5432 \
  -e DB_POSTGRESDB_DATABASE=n8n \
  -e DB_POSTGRESDB_USER=n8n \
  -e DB_POSTGRESDB_PASSWORD=n8n \
  --link postgres \
  -v ~/.n8n:/home/node/.n8n \
  n8nio/n8n
```

### 7.2 设置域名和SSL
- 使用Nginx作为反向代理
- 配置SSL证书（推荐使用Let's Encrypt）

## 8. 常见问题排查

### 8.1 无法访问n8n界面
- 检查Docker容器是否正常运行：`docker ps`
- 检查端口映射是否正确
- 检查防火墙设置

### 8.2 Webhook调用失败
- 确保n8n服务可从公网访问
- 检查Webhook URL是否正确
- 检查工作流是否已激活

### 8.3 抖音链接提取失败
- 检查n8n工作流中的抖音API节点配置
- 确保工作流逻辑正确
- 查看n8n执行历史日志

---

*注：本指南提供了基本的n8n部署方法。根据你的具体环境和需求，可能需要进行适当调整。生产环境部署时，请务必考虑安全性和可靠性因素。*