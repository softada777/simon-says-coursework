import { Routes, Route } from 'react-router-dom'

import Layout from './components/Layout'
import GamePage from './pages/GamePage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import StatsPage from './pages/StatsPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/game" element={<GamePage />} />
        <Route path="/stats" element={<StatsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}