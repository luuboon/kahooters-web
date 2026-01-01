export function generatePin(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let pin = ''
  for (let i = 0; i < 4; i++) {
    pin += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return pin
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

export function calculateScore(timeUsed: number, timeLimit: number): number {
  const timeRatio = (timeLimit - timeUsed) / timeLimit
  return Math.max(0, Math.round(timeRatio * 100))
}

export function validatePin(pin: string): boolean {
  return /^[A-Z0-9]{4}$/.test(pin.toUpperCase())
}
