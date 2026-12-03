import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

class RootErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error) {
    console.error('Fruitopia failed to start:', error)
  }

  render() {
    if (this.state.error) {
      return (
        <main className="fatal-error-screen">
          <div className="fatal-error-card">
            <div className="fatal-error-icon">🍎</div>
            <h1>Fruitopia belum bisa dimuat</h1>
            <p>Aplikasi mengalami kesalahan saat dijalankan. Muat ulang halaman. Jika masih terjadi, kirimkan pesan error berikut kepada pengembang.</p>
            <code>{this.state.error.message}</code>
            <button onClick={() => window.location.reload()}>Muat ulang aplikasi</button>
          </div>
        </main>
      )
    }
    return this.props.children
  }
}

const rootElement = document.getElementById('root')
if (rootElement) {
  rootElement.dataset.ready = 'true'
  rootElement.dataset.build = 'v8'
  window.clearTimeout(window.__fruitopiaBootTimer)
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <RootErrorBoundary>
        <App />
      </RootErrorBoundary>
    </React.StrictMode>,
  )
}
