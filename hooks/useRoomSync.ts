'use client'

import { useEffect } from 'react'
import { getSocket } from '@/lib/socket'

export function useRoomSync(
  onRoomUpdate: (room: any) => void,
  onPlayerJoined: (player: any) => void,
  onPlayerAnswered: (data: any) => void,
  onQuestionShow: (data: any) => void,
  onResults: (data: any) => void,
  onGameEnd: (data: any) => void
) {
  useEffect(() => {
    const socket = getSocket()

    socket.on('room:state', onRoomUpdate)
    socket.on('player:joined', onPlayerJoined)
    socket.on('player:answered', onPlayerAnswered)
    socket.on('question:show', onQuestionShow)
    socket.on('question:results', onResults)
    socket.on('game:final', onGameEnd)

    return () => {
      socket.off('room:state', onRoomUpdate)
      socket.off('player:joined', onPlayerJoined)
      socket.off('player:answered', onPlayerAnswered)
      socket.off('question:show', onQuestionShow)
      socket.off('question:results', onResults)
      socket.off('game:final', onGameEnd)
    }
  }, [onRoomUpdate, onPlayerJoined, onPlayerAnswered, onQuestionShow, onResults, onGameEnd])
}
