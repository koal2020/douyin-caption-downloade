import { useState } from 'react';
import Head from 'next/head';

/**
 * 主页组件
 * 提供抖音视频链接输入和文案提取功能
 * @returns {React.ReactNode}
 */
export default function Home() {
  // 状态管理
  const [url, setUrl] = useState(''); // 抖音视频链接
  const [result, setResult] = useState(null); // 提取结果
  const [loading, setLoading] = useState(false); // 加载状态
  const [error, setError] = useState(''); // 错误信息
  const [copiedText, setCopiedText] = useState(''); // 记录最近复制的文本ID

  /**
   * 处理表单提交
   * @param {Event} e - 表单提交事件
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      // 前端验证：确保输入不为空
      if (!url.trim()) {
        setError('请输入抖音视频链接');
        return;
      }
      
      // 前端验证：简单检查是否为抖音链接
      const douyinRegex = /douyin\.com|tiktok\.com|v\.douyin\.com|www\.douyin\.com/i;
      if (!douyinRegex.test(url)) {
        setError('请输入有效的抖音或TikTok视频链接');
        return;
      }

      // 调用API提取文案
      const response = await fetch('/api/extractCaption', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) {
        throw new Error('服务器错误，请稍后重试');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err.message || '提取失败，请检查链接是否有效');
    } finally {
      setLoading(false);
    }
  };

  /**
   * 复制文本到剪贴板
   * @param {string} text - 要复制的文本
   * @param {string} id - 文本ID标识（'original'或'ai'）
   */
  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text)
      .then(() => {
        setCopiedText(id); // 设置复制成功的文本ID
        // 3秒后重置复制状态
        setTimeout(() => setCopiedText(''), 3000);
      })
      .catch(() => {
        alert('复制失败，请手动复制');
      });
  };

  return (
    <div className="container">
      <Head>
        <title>抖音视频文案提取器</title>
        <meta name="description" content="提取抖音视频文案并生成AI改写版本" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="main">
        <div className="glass-card">
          <h1 className="title">
            <span className="highlight">抖音</span>文案提取器
          </h1>
          
          <form onSubmit={handleSubmit} className="form">
            <div className="input-group">
              <label htmlFor="url" className="label">抖音视频链接</label>
              <input
                id="url"
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="请输入抖音视频分享链接"
                required
                className="input"
                disabled={loading}
              />
            </div>
            
            <button 
              type="submit" 
              className={`button ${loading ? 'loading' : ''}`}
              disabled={loading}
            >
              {loading ? '提取中...' : '提取文案'}
            </button>
          </form>

          {error && <div className="error-message">{error}</div>}

          {result && (
            <div className="result-container">
              {/* 显示是否为模拟数据的提示 */}
              {result.isMockData && (
                <div className="mock-data-notice">
                  <small>⚠️ 当前显示的是示例数据，实际部署后将显示真实提取的文案</small>
                </div>
              )}
              
              <div className="result-card">
                <h3 className="result-title">原始文案</h3>
                <p className="result-text">{result.text}</p>
                <button 
                  className={`copy-button ${copiedText === 'original' ? 'copied' : ''}`}
                  onClick={() => copyToClipboard(result.text, 'original')}
                >
                  {copiedText === 'original' ? '已复制!' : '复制文案'}
                </button>
              </div>
              
              <div className="result-card">
                <h3 className="result-title">AI改写文案</h3>
                <p className="result-text">{result.aitext}</p>
                <button 
                  className={`copy-button ${copiedText === 'ai' ? 'copied' : ''}`}
                  onClick={() => copyToClipboard(result.aitext, 'ai')}
                >
                  {copiedText === 'ai' ? '已复制!' : '复制文案'}
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="footer">
        <p>抖音文案提取器 © {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}