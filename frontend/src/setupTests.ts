import { TextEncoder, TextDecoder } from 'util'
import '@testing-library/jest-dom'

if (typeof globalThis.TextEncoder === 'undefined') {
  globalThis.TextEncoder = TextEncoder as unknown as typeof globalThis.TextEncoder
  globalThis.TextDecoder = TextDecoder as unknown as typeof globalThis.TextDecoder
}