// Функция для создания короткого звукового сигнала (WAV) в виде base64
const createBeepWav = (frequency: number): string => {
  const sampleRate = 44100
  const duration = 0.15 // 150 мс
  const numSamples = Math.floor(sampleRate * duration)
  const buffer = new ArrayBuffer(44 + numSamples * 2)
  const view = new DataView(buffer)

  const writeString = (offset: number, string: string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i))
    }
  }

  writeString(0, 'RIFF')
  view.setUint32(4, 36 + numSamples * 2, true)
  writeString(8, 'WAVE')
  writeString(12, 'fmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, 1, true)
  view.setUint32(24, sampleRate, true)
  view.setUint32(28, sampleRate * 2, true)
  view.setUint16(32, 2, true)
  view.setUint16(34, 16, true)
  writeString(36, 'data')
  view.setUint32(40, numSamples * 2, true)

  const volume = 0.5

  for (let i = 0; i < numSamples; i++) {
    const t = i / sampleRate
    // Плавное затухание, чтобы не было щелчков
    const envelope = Math.exp(-t * 15) 
    const sample = Math.sin(2 * Math.PI * frequency * t) * volume * envelope

    view.setInt16(44 + i * 2, sample * 0x7FFF, true)
  }

  let binary = ''
  const bytes = new Uint8Array(buffer)

  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i])
  }

  return 'data:audio/wav;base64,' + window.btoa(binary)
}

// Генерируем звуки для каждого цвета (разные частоты)
const sounds: Record<string, string> = {
  red: createBeepWav(261.63),    // До
  green: createBeepWav(329.63),  // Ми
  blue: createBeepWav(392.00),   // Соль
  yellow: createBeepWav(523.25), // До (высокая)
}

// Кэшируем аудиоэлементы
const audioPool: Record<string, HTMLAudioElement> = {}

export const playSound = (color: string) => {
  try {
    if (!audioPool[color]) {
      audioPool[color] = new Audio(sounds[color])
      audioPool[color].volume = 0.5
    }
    
    const audio = audioPool[color]

    audio.currentTime = 0
    audio.play().catch(() => {
      // Игнорируем блокировку браузера, если пользователь еще не кликнул
    })
  } catch (e) {
    console.warn('Ошибка звука:', e)
  }
}

export const calculateShowDuration = (level: number): number => {
  const baseTime = 800
  const minTime = 300
  const duration = baseTime - (level * 50)

  return Math.max(duration, minTime)
}