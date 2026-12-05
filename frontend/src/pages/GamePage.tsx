import { useState, useEffect, useRef } from 'react'

import { SignalPanel, ProgressIndicator } from '@my-app/ui-library'
import { useNavigate, useSearchParams } from 'react-router-dom' 

import { playSound } from '../game/timing'

import type { SignalColor } from '@my-app/ui-library'
import '../App.css' 

const COLORS: SignalColor[] = ['red', 'green', 'blue', 'yellow']

export default function GamePage() {
  const [searchParams] = useSearchParams()
  const difficulty = searchParams.get('difficulty') || 'easy'

  const config = {
    easy: { startLength: 1, speed: 800 },
    medium: { startLength: 3, speed: 600 },
    hard: { startLength: 5, speed: 400 },
  }[difficulty as 'easy' | 'medium' | 'hard'] || { startLength: 1, speed: 800 }

  const [sequence, setSequence] = useState<SignalColor[]>([])
  const [userSequence, setUserSequence] = useState<SignalColor[]>([])
  const [isShowing, setIsShowing] = useState(false)
  const [activeColor, setActiveColor] = useState<SignalColor | null>(null)
  const [level, setLevel] = useState(1)
  const [record, setRecord] = useState(0)
  const [gameStatus, setGameStatus] = useState<'idle' | 'playing' | 'gameover'>('idle')
  
  // Новое состояние для блокировки ввода между раундами
  const [isTransitioning, setIsTransitioning] = useState(false)

  const navigate = useNavigate()
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null) 

  const getRandomColor = (): SignalColor => {
    return COLORS[Math.floor(Math.random() * COLORS.length)]
  }

  useEffect(() => {
    if (isShowing && sequence.length > 0) {
      let i = 0
      
      const currentSpeed = Math.max(300, config.speed - (level * 30))

      const interval = setInterval(() => {
        const currentColor = sequence[i]
        
        setActiveColor(currentColor)
        playSound(currentColor) 
        
        timerRef.current = setTimeout(() => setActiveColor(null), currentSpeed - 50)
        
        i++

        if (i >= sequence.length) {
          clearInterval(interval)
          timerRef.current = setTimeout(() => setIsShowing(false), 400)
        }
      }, currentSpeed)

      return () => {
        clearInterval(interval)

        if (timerRef.current) {
          clearTimeout(timerRef.current)
          timerRef.current = null
        }
      }
    }
  }, [isShowing, sequence, config.speed, level]) // Добавили level в зависимости

  const startGame = () => {
    playSound('red') 
    const newSequence = Array.from({ length: config.startLength }, () => getRandomColor())

    setSequence(newSequence)
    setUserSequence([])
    setLevel(1)
    setGameStatus('playing')
    setIsShowing(true)
    setIsTransitioning(false)
  }

  const handleColorClick = (color: SignalColor) => {
    if (isShowing || gameStatus !== 'playing' || isTransitioning) return
    
    const newUserSeq = [...userSequence, color]
    const currentStepIndex = newUserSeq.length - 1

    if (color !== sequence[currentStepIndex]) {
      setGameStatus('gameover')
      
      // Очки за партию = текущий пройденный уровень минус 1 (если проиграл на 1-м, то 0 очков)
      const currentScore = level - 1
      const newRecord = Math.max(record, currentScore)
      
      setRecord(newRecord)
      setIsTransitioning(false)

      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
      
      // Сохраняем результат ИМЕННО этой партии (currentScore)
      const savedStats = JSON.parse(localStorage.getItem('simon_stats') || '[]')

      savedStats.push({ date: new Date().toLocaleString(), score: currentScore })
      localStorage.setItem('simon_stats', JSON.stringify(savedStats))
      
      return
    }

    setUserSequence(newUserSeq)

    // Если пользователь прошел всю последовательность
    if (newUserSeq.length === sequence.length) {
      setIsTransitioning(true) // Блокируем кнопки, чтобы нельзя было спамить
      
      if (timerRef.current) clearTimeout(timerRef.current)

      timerRef.current = setTimeout(() => {
        setLevel(prev => prev + 1)
        const nextSequence = [...sequence, getRandomColor()]

        setSequence(nextSequence)
        setUserSequence([])
        setIsShowing(true)
        setIsTransitioning(false) // Разблокируем для показа следующего раунда
      }, 1000)
    }
  }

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
        // Блокируем, если идет показ, игра окончена или переход между раундами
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