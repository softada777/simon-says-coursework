import { TextEncoder, TextDecoder } from 'util'
import '@testing-library/jest-dom'

if (typeof global.TextEncoder === 'undefined') {
  global.TextEncoder = TextEncoder
  // @ts-expect-error: TextDecoder type mismatch
  global.TextDecoder = TextDecoder
}