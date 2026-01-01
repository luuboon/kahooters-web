 
export type GameRole = 'host' | 'player'
export type GameState = 'lobby' | 'question' | 'results' | 'final' | 'idle'

export interface Answer {
  id: string
  text: string
  color?: string
}

export interface Question {
  id: string
  text: string
  answers: Answer[]
  timeLimit: number
  correctAnswerId: string
}

export interface Player {
  id: string
  nickname: string
  score: number
  answered: boolean
  selectedAnswerId?: string
}

export interface Room {
  pin: string
  hostId: string
  state: GameState
  currentQuestionIndex: number
  currentQuestion?: Question
  players: Player[]
  quiz: Question[]
  leaderboard: Player[]
}

export interface SocketEvents {
  'room:created': (data: { pin: string; roomId: string }) => void
  'room:state': (data: Room) => void
  'question:show': (data: Question & { timeLimit: number }) => void
  'question:results': (data: {
    correctAnswerId: string
    players: Player[]
    leaderboard: Player[]
  }) => void
  'game:final': (data: { leaderboard: Player[] }) => void
  'player:joined': (data: { player: Player }) => void
  'player:answered': (data: { playerId: string; answerId: string }) => void

  error: (data: { message: string; code: string }) => void
}
