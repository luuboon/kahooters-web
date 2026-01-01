'use client'

import { createContext, useContext, useReducer, useCallback, useEffect } from 'react'
import { getSocket, disconnectSocket } from './socket'
import type { GameRole, Room, Player, Question } from './types'

type GamePhase = 'idle' | 'lobby' | 'question' | 'results' | 'final'

interface GameContextType {
  role: GameRole | null
  state: GamePhase
  room: Room | null
  currentPlayer: Player | null
  error: string | null
  isConnected: boolean

  joinAsHost: () => void
  joinAsPlayer: (pin: string, nickname: string) => void
  startGame: () => void
  nextQuestion: () => void
  submitAnswer: (answerId: string) => void
  disconnect: () => void
  clearError: () => void
}

type GameAction =
  | { type: 'SET_ROLE'; payload: GameRole }
  | { type: 'SET_STATE'; payload: GamePhase }
  | { type: 'SET_ROOM'; payload: Room }
  | { type: 'SET_PLAYER'; payload: Player }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'CLEAR_ERROR' }
  | { type: 'SET_CONNECTED'; payload: boolean }
  | { type: 'RESET' }

interface GameStateShape {
  role: GameRole | null
  state: GamePhase
  room: Room | null
  currentPlayer: Player | null
  error: string | null
  isConnected: boolean
}

const initialState: GameStateShape = {
  role: null,
  state: 'idle',
  room: null,
  currentPlayer: null,
  error: null,
  isConnected: false,
}

function gameReducer(state: GameStateShape, action: GameAction): GameStateShape {
  switch (action.type) {
    case 'SET_ROLE':
      return { ...state, role: action.payload }
    case 'SET_STATE':
      return { ...state, state: action.payload }
    case 'SET_ROOM':
      return { ...state, room: action.payload }
    case 'SET_PLAYER':
      return { ...state, currentPlayer: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload }
    case 'CLEAR_ERROR':
      return { ...state, error: null }
    case 'SET_CONNECTED':
      return { ...state, isConnected: action.payload }
    case 'RESET':
      return initialState
    default:
      return state
  }
}

const GameContext = createContext<GameContextType | undefined>(undefined)

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [gameState, dispatch] = useReducer(gameReducer, initialState)

  const socket = getSocket()

  useEffect(() => {
    socket.on('connect', () => {
      dispatch({ type: 'SET_CONNECTED', payload: true })
    })

    socket.on('disconnect', () => {
      dispatch({ type: 'SET_CONNECTED', payload: false })
    })

    socket.on('error', (data: any) => {
      dispatch({ type: 'SET_ERROR', payload: data.message || 'Connection error' })
    })

    socket.on('room:created', (data: any) => {
      dispatch({
        type: 'SET_ROOM',
        payload: {
          pin: data.pin,
          hostId: socket.id || '',
          state: 'lobby',
          currentQuestionIndex: 0,
          players: [],
          quiz: [],
          leaderboard: [],
        },
      })
      dispatch({ type: 'SET_STATE', payload: 'lobby' })
    })

    socket.on('room:state', (data: any) => {
      dispatch({ type: 'SET_ROOM', payload: data })
      dispatch({ type: 'SET_STATE', payload: data.state })
    })

    socket.on('question:show', (data: any) => {
      dispatch({ type: 'SET_STATE', payload: 'question' })
    })

    socket.on('question:results', (data: any) => {
      dispatch({ type: 'SET_STATE', payload: 'results' })
    })

    socket.on('game:final', (data: any) => {
      dispatch({ type: 'SET_STATE', payload: 'final' })
    })

    return () => {
      socket.off('connect')
      socket.off('disconnect')
      socket.off('error')
      socket.off('room:created')
      socket.off('room:state')
      socket.off('question:show')
      socket.off('question:results')
      socket.off('game:final')
    }
  }, [socket])

  const joinAsHost = useCallback(() => {
    socket.emit('host:create-room', {}, (response: any) => {
      if (response.error) {
        dispatch({ type: 'SET_ERROR', payload: response.error })
      } else {
        dispatch({ type: 'SET_ROLE', payload: 'host' })
      }
    })
  }, [socket])

  const joinAsPlayer = useCallback(
    (pin: string, nickname: string) => {
      socket.emit(
        'player:join',
        { pin, nickname },
        (response: any) => {
          if (response.error) {
            dispatch({ type: 'SET_ERROR', payload: response.error })
          } else {
            dispatch({ type: 'SET_ROLE', payload: 'player' })
            dispatch({
              type: 'SET_PLAYER',
              payload: {
                id: socket.id || '',
                nickname,
                score: 0,
                answered: false,
              },
            })
          }
        }
      )
    },
    [socket]
  )

  const startGame = useCallback(() => {
    socket.emit('host:start-game')
  }, [socket])

  const nextQuestion = useCallback(() => {
    socket.emit('host:next-question')
  }, [socket])

  const submitAnswer = useCallback(
    (answerId: string) => {
      socket.emit('player:submit-answer', { answerId })
    },
    [socket]
  )

  const disconnect = useCallback(() => {
    disconnectSocket()
    dispatch({ type: 'RESET' })
  }, [])

  const clearError = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' })
  }, [])

  return (
    <GameContext.Provider
      value={{
        role: gameState.role,
        state: gameState.state,
        room: gameState.room,
        currentPlayer: gameState.currentPlayer,
        error: gameState.error,
        isConnected: gameState.isConnected,
        joinAsHost,
        joinAsPlayer,
        startGame,
        nextQuestion,
        submitAnswer,
        disconnect,
        clearError,
      }}
    >
      {children}
    </GameContext.Provider>
  )
}

export function useGame() {
  const context = useContext(GameContext)
  if (!context) {
    throw new Error('useGame must be used within GameProvider')
  }
  return context
}
