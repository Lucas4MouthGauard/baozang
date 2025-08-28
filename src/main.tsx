import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

// 隐藏加载动画
setTimeout(() => {
  const loading = document.getElementById('loading')
  if (loading) {
    loading.classList.add('hidden')
    setTimeout(() => {
      if (loading.parentNode) {
        loading.parentNode.removeChild(loading)
      }
    }, 500)
  }
}, 2000)
