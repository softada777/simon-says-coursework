import { SignalPanel, ProgressIndicator } from '@my-app/ui-library'
import { useNavigate, useSearchParams } from 'react-router-dom'

import { useSimonGame, type Difficulty } from '../game/useSimonGame'
import '../App.css'

export default function GamePage() {
  const [searchParams] = useSearchParams()
  const difficulty = (searchParams.get('difficulty') || 'easy') as Difficulty
  const navigate = useNavigate()

  const {
    sequence,
    isShowing,
    activeColor,
    level,
    record,
    gameStatus,
    isTransitioning,
    startGame,
    handleColorClick,
  } = useSimonGame(difficulty)

  return (
    <div className="game-container">
      <button className="back-btn" onClick={() => navigate('/')}>← На главную</button>
      
      <h1>Simon Says</h1>
      
      <ProgressIndicator level={level} sequenceLength={sequence.length} record={record} />

      <div className="status-text">
        {gameStatus === 'idle' && 'Нажми "Начать игру", чтобы играть'}
        {gameStatus === 'playing' && (isShowing ? 'Смотри и запоминай!' : 'Твой ход!')}
        {gameStatus === 'gameover' && 'Игра окончена! Нажми "Начать игру", чтобы попробовать снова'}
      </div>

      <SignalPanel
        activeColor={activeColor}
        disabled={isShowing || gameStatus !== 'playing' || isTransitioning}
        onColorClick={handleColorClick}
      />

      {(gameStatus === 'idle' || gameStatus === 'gameover') && (
        <button className="start-btn" onClick={startGame}>
          {gameStatus === 'idle' ? 'Начать игру' : 'Играть снова'}
        </button>
      )}
    </div>
  )
}