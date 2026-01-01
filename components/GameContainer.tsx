'use client'

import { useGame } from '@/lib/gameContext'
import { DEMO_QUIZ } from '@/lib/demoQuiz'
import RoleSelector from './RoleSelector'
import JoinForm from './JoinForm'
import HostLobby from './HostLobby'
import PlayerLobby from './PlayerLobby'
import QuestionDisplay from './QuestionDisplay'
import ResultsScreen from './ResultsScreen'

export default function GameContainer() {
  const {
    role,
    state,
    room,
    currentPlayer,
    error,
    isConnected,
    joinAsHost,
    joinAsPlayer,
    startGame,
    nextQuestion,
    submitAnswer,
    disconnect,
    clearError,
  } = useGame()

  if (!role) {
    return (
      <RoleSelector
        onSelectHost={joinAsHost}
        onSelectPlayer={() => {}}
        isLoading={!isConnected}
      />
    )
  }

  if (role === 'host') {
    if (state === 'lobby') {
      return (
        <HostLobby
          pin={room?.pin || '????'}
          players={room?.players || []}
          onStart={startGame}
          onBack={disconnect}
        />
      )
    }

    if (state === 'question' && room?.currentQuestion) {
      return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-600 to-purple-600">
          <QuestionDisplay
            question={room.currentQuestion}
            timeLimit={room.currentQuestion.timeLimit}
          />
        </div>
      )
    }

    if (state === 'results') {
      return (
        <ResultsScreen
          leaderboard={room?.leaderboard || []}
          isHost={true}
          onNext={nextQuestion}
          isLastQuestion={(room?.currentQuestionIndex || 0) >= DEMO_QUIZ.length - 1}
        />
      )
    }

    if (state === 'final') {
      return (
        <ResultsScreen
          leaderboard={room?.leaderboard || []}
          isHost={true}
          isLastQuestion={true}
          onNext={disconnect}
        />
      )
    }
  }

  if (role === 'player') {
    if (state === 'idle') {
      return (
        <JoinForm
          onSubmit={joinAsPlayer}
          isLoading={!isConnected}
          error={error || undefined}
        />
      )
    }

    if (state === 'lobby') {
      return (
        <PlayerLobby
          players={room?.players || []}
          onBack={disconnect}
        />
      )
    }

    if (state === 'question' && room?.currentQuestion) {
      return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-600 to-purple-600">
          <div className="w-full max-w-2xl">
            <QuestionDisplay
              question={room.currentQuestion}
              timeLimit={room.currentQuestion.timeLimit}
              isPlayer={true}
              onAnswer={submitAnswer}
              selectedAnswerId={currentPlayer?.selectedAnswerId}
            />
          </div>
        </div>
      )
    }

    if (state === 'results') {
      return (
        <ResultsScreen
          leaderboard={room?.leaderboard || []}
          isHost={false}
        />
      )
    }

    if (state === 'final') {
      return (
        <ResultsScreen
          leaderboard={room?.leaderboard || []}
          isHost={false}
          isLastQuestion={true}
        />
      )
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <p className="text-gray-600">Loading...</p>
    </div>
  )
}
