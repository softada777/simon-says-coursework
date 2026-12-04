import { useState } from 'react'

import { useNavigate } from 'react-router-dom'
import '../App.css'

export default function HomePage() {
  const navigate = useNavigate()
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy')

  const handleStart = () => {
    // Передаем сложность в URL: /game?difficulty=easy
    navigate(`/game?difficulty=${difficulty}`)
  }

  return (
    <div className="game-container">
      <h1>Simon Says</h1>
      <p style={{ fontSize: '18px', color: '#666', marginBottom: '20px', textAlign: 'center' }}>
        Проверь свою память! Запоминай последовательность цветов и повторяй её.
      </p>

      <div style={{ marginBottom: '30px', display: 'flex', gap: '10px' }}>
        <button 
          className={`start-btn ${difficulty === 'easy' ? 'active' : 'btn-secondary'}`} 
          onClick={() => setDifficulty('easy')}
        >Лёгкий</button>
        <button 
          className={`start-btn ${difficulty === 'medium' ? 'active' : 'btn-secondary'}`} 
          onClick={() => setDifficulty('medium')}
        >Средний</button>
        <button 
          className={`start-btn ${difficulty === 'hard' ? 'active' : 'btn-secondary'}`} 
          onClick={() => setDifficulty('hard')}
        >Сложный</button>
      </div>

      <div style={{ display: 'flex', gap: '20px' }}>
        <button className="start-btn" onClick={handleStart}>
          Начать играть
        </button>
        <button className="start-btn btn-secondary" onClick={() => navigate('/stats')}>
          Статистика
        </button>
      </div>
    </div>
  )
}