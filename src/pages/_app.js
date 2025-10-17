import '../styles/globals.css';

/**
 * Next.js应用的根组件
 * 用于包裹所有页面并提供全局样式
 * @param {Object} props - 组件属性
 * @param {React.Component} props.Component - 当前页面组件
 * @param {Object} props.pageProps - 页面属性
 * @returns {React.ReactNode}
 */
export default function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />;
}