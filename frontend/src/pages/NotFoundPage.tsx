import { useNavigate } from 'react-router-dom'
import '../App.css'

export default function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <div className="game-container">
      <h1>404</h1>
      <p style={{ fontSize: '20px', color: '#666' }}>Страница не найдена</p>
      <button className="start-btn" onClick={() => navigate('/')}>
        Вернуться на главную
      </button>
    </div>
  )
}