 
import type { Room, Player, Question } from '@/lib/types'

declare global {
  namespace SocketIO {
    interface Packet {
      data: any
    }
  }
}

export interface ServerToClientEvents {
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

export interface ClientToServerEvents {
  'host:create-room': (callback: (response: any) => void) => void
  'player:join': (
    data: { pin: string; nickname: string },
    callback: (response: any) => void
  ) => void
  'host:start-game': () => void
  'host:next-question': () => void
  'player:submit-answer': (data: { answerId: string }) => void
}
