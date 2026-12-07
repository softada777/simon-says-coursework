export interface GameResult {
  date: string
  score: number
}

export const saveGameResult = (score: number) => {
  const savedStats = JSON.parse(localStorage.getItem('simon_stats') || '[]') as GameResult[]

  savedStats.push({ date: new Date().toLocaleString(), score })
  localStorage.setItem('simon_stats', JSON.stringify(savedStats))
}

export const getGameResults = (): GameResult[] => {
  return JSON.parse(localStorage.getItem('simon_stats') || '[]') as GameResult[]
}

export const clearGameResults = () => {
  localStorage.removeItem('simon_stats')
}