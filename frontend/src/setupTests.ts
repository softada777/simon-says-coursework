import '@testing-library/jest-dom'
import { TextEncoder } from 'util'

// Добавляем TextEncoder в глобальную область видимости, если его нет
if (typeof globalThis.TextEncoder === 'undefined') {
  // Приводим TextEncoder из Node к типу, который ожидает браузер
  globalThis.TextEncoder = TextEncoder as unknown as typeof globalThis.TextEncoder
}