import { Routes, Route } from 'react-router-dom'

import GamePage from './pages/GamePage'
import HomePage from './pages/HomePage'
import StatsPage from './pages/StatsPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/game" element={<GamePage />} />
      <Route path="/stats" element={<StatsPage />} />
    </Routes>
  )
}