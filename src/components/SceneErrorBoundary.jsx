import React from 'react'

export default class SceneErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error) {
    console.error('Fruitopia 3D scene failed to render:', error)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="scene-fallback" role="status">
          <div className="fallback-store-sign">FRUITOPIA MARKET <span>سُوقُ الْفَوَاكِهِ</span></div>
          <div className="fallback-shelves">
            {['🍎', '🍌', '🍊', '🍓', '🍇', '🍉', '🍍', '🥭', '🍋', '🍐'].map((fruit, index) => (
              <span key={`${fruit}-${index}`}>{fruit}</span>
            ))}
          </div>
          <div className="fallback-people"><span>🧍🏻‍♀️</span><span>🧍🏻‍♂️</span><span>🧍🏽‍♀️</span></div>
          <strong>Tampilan 3D tidak tersedia di browser ini.</strong>
          <small>Mode belanja dan latihan bahasa Arab tetap bisa dimainkan melalui daftar buah di samping.</small>
        </div>
      )
    }
    return this.props.children
  }
}
