import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// 创建React根节点
const root = ReactDOM.createRoot(document.getElementById('root')!)

// 渲染应用
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

// 隐藏加载动画 - 修复逻辑
const hideLoading = () => {
  const loading = document.getElementById('loading')
  if (loading) {
    loading.classList.add('hidden')
    setTimeout(() => {
      if (loading.parentNode) {
        loading.parentNode.removeChild(loading)
      }
    }, 500)
  }
}

// 等待DOM加载完成后隐藏加载动画
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', hideLoading)
} else {
  hideLoading()
}
