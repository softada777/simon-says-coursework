import { useState, useEffect, useRef } from 'react'

import { getGameResults, saveGameResult } from './storage'
import { playSound } from './timing'

import type { SignalColor } from '@my-app/ui-library'

const COLORS: SignalColor[] = ['red', 'green', 'blue', 'yellow']

export type Difficulty = 'easy' | 'medium' | 'hard'

const CONFIGS = {
  easy: { startLength: 1, speed: 800 },
  medium: { startLength: 3, speed: 600 },
  hard: { startLength: 5, speed: 400 },
}

export const useSimonGame = (difficulty: Difficulty) => {
  const config = CONFIGS[difficulty]

  const [sequence, setSequence] = useState<SignalColor[]>([])
  const [userSequence, setUserSequence] = useState<SignalColor[]>([])
  const [isShowing, setIsShowing] = useState(false)
  const [activeColor, setActiveColor] = useState<SignalColor | null>(null)
  const [level, setLevel] = useState(1)
  
  // Загружаем лучший результат из истории при старте
  const [record, setRecord] = useState(() =>
    getGameResults().reduce((best, game) => Math.max(best, game.score), 0)
  )
  
  const [gameStatus, setGameStatus] = useState<'idle' | 'playing' | 'gameover'>('idle')
  const [isTransitioning, setIsTransitioning] = useState(false)
  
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
        
        i++
        const isLast = i === sequence.length

        if (isLast) {
          clearInterval(interval)
        }

        // Гасим подсветку. Если это был последний цвет, то одновременно открываем ввод
        timerRef.current = setTimeout(() => {
          setActiveColor(null)

          if (isLast) {
            setIsShowing(false)
          }
        }, currentSpeed - 50)
      }, currentSpeed)

      return () => {
        clearInterval(interval)

        if (timerRef.current) {
          clearTimeout(timerRef.current)
          timerRef.current = null
        }
      }
    }
  }, [isShowing, sequence, config.speed, level])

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
      const currentScore = level - 1
      const newRecord = Math.max(record, currentScore)

      setRecord(newRecord)
      setIsTransitioning(false)

      if (timerRef.current) clearTimeout(timerRef.current)
      saveGameResult(currentScore)

      return
    }

    setUserSequence(newUserSeq)

    if (newUserSeq.length === sequence.length) {
      setIsTransitioning(true)
      if (timerRef.current) clearTimeout(timerRef.current)

      timerRef.current = setTimeout(() => {
        setLevel(prev => prev + 1)
        const nextSequence = [...sequence, getRandomColor()]

        setSequence(nextSequence)
        setUserSequence([])
        setIsShowing(true)
        setIsTransitioning(false)
      }, 1000)
    }
  }

  return {
    sequence,
    isShowing,
    activeColor,
    level,
    record,
    gameStatus,
    isTransitioning,
    startGame,
    handleColorClick,
  }
}