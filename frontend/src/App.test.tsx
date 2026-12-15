import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'

import App from './App'

describe('App Routing', () => {
  it('отрисовывает главную страницу по умолчанию', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    )
    
    expect(screen.getByText(/Simon Says/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Начать играть/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Статистика/i })).toBeInTheDocument()
  })

  it('отрисовывает страницу игры по маршруту /game', () => {
    render(
      <MemoryRouter initialEntries={['/game']}>
        <App />
      </MemoryRouter>
    )
    
    expect(screen.getByRole('button', { name: /← На главную/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Начать игру/i })).toBeInTheDocument()
  })

  it('отрисовывает страницу статистики по маршруту /stats', () => {
    render(
      <MemoryRouter initialEntries={['/stats']}>
        <App />
      </MemoryRouter>
    )
    
    expect(screen.getByText('Статистика')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /← На главную/i })).toBeInTheDocument()
  })
})