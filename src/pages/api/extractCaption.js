/**
 * 抖音视频文案提取API
 * 用于接收前端请求并调用n8n工作流服务获取文案
 * @param {Object} req - 请求对象
 * @param {Object} res - 响应对象
 * @returns {Promise<void>}
 */

export default async function handler(req, res) {
  // 只处理POST请求
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { url } = req.body;

    // 参数验证 - 增强版
    if (!url || typeof url !== 'string') {
      return res.status(400).json({ error: '请提供有效的抖音视频链接' });
    }
    
    // 验证是否为抖音链接
    const douyinRegex = /douyin\.com|tiktok\.com|v\.douyin\.com|www\.douyin\.com/i;
    if (!douyinRegex.test(url)) {
      return res.status(400).json({ error: '请输入有效的抖音或TikTok视频链接' });
    }

    // 构建请求体，使用url作为share_text
    const requestBody = {
      share_text: url
    };

    // 调用n8n工作流服务，使用环境变量配置的基础URL
    // 如果环境变量未设置，使用默认的本地开发URL作为后备
    const baseUrl = process.env.API_BASE_URL || 'http://localhost:5678';
    const webhookPath = '/webhook/109af245-d581-4025-8dca-e0eba33a9d7a';
    const apiBaseUrl = `${baseUrl}${webhookPath}`;
    console.log(`使用API地址: ${apiBaseUrl}`);
    
    const response = await fetch(apiBaseUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Next.js/14.0.3',
        'Accept': '*/*'
      },
      body: JSON.stringify(requestBody),
      timeout: 30000 // 设置30秒超时
    });

    // 检查响应状态
    if (!response.ok) {
      console.error(`n8n服务响应错误: ${response.status} ${response.statusText}`);
      
      // 使用模拟数据作为后备方案，保持良好的用户体验
      return res.status(200).json({
        text: '这是原始文案的示例内容。在实际使用中，这里将显示从抖音视频中提取的原始文案。',
        aitext: '这是AI改写后的文案示例。AI会根据原始文案内容进行创意改写，使其更加吸引人。',
        isMockData: true
      });
    }

    // 获取n8n服务的响应数据
    const data = await response.json();
    console.log('成功获取n8n服务响应');

    // 验证响应数据格式
    if (!data.text || !data.aitext) {
      console.error('n8n服务返回的数据格式不正确:', data);
      
      // 数据格式验证失败时提供模拟数据
      return res.status(200).json({
        text: '这是原始文案的示例内容。数据格式验证失败，显示示例数据。',
        aitext: '这是AI改写后的文案示例。在实际应用中，这里将显示AI改写的内容。',
        isMockData: true
      });
    }

    // 返回成功响应，标记为真实数据
    return res.status(200).json({
      ...data,
      isMockData: false
    });
  } catch (error) {
    console.error('提取文案时发生错误:', error);
    
    // 捕获所有可能的错误，包括网络错误、超时等
    // 返回模拟数据作为备用，确保用户体验
    return res.status(200).json({
      text: '这是原始文案的示例内容。由于API调用出现问题，这里显示的是示例数据。',
      aitext: '这是AI改写后的文案示例。在实际应用中，这里将显示AI改写的内容。',
      isMockData: true
    });
  }
}