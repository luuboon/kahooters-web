'use client'

import Card from './Card'
import Button from './Button'
import type { Player } from '@/lib/types'

interface ResultsScreenProps {
  leaderboard: Player[]
  correctAnswerId?: string
  isHost?: boolean
  onNext?: () => void
  isLastQuestion?: boolean
}

export default function ResultsScreen({
  leaderboard,
  correctAnswerId,
  isHost = false,
  onNext,
  isLastQuestion = false,
}: ResultsScreenProps) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-600 to-purple-600">
      <Card className="w-full max-w-2xl">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">
          {isLastQuestion ? 'Game Over!' : 'Results'}
        </h2>

        <div className="space-y-2 mb-6">
          {leaderboard.map((player, index) => (
            <div
              key={player.id}
              className={`flex items-center justify-between p-4 rounded-lg ${
                index === 0
                  ? 'bg-yellow-100 border-2 border-yellow-400'
                  : index === 1
                    ? 'bg-gray-100 border-2 border-gray-400'
                    : index === 2
                      ? 'bg-orange-100 border-2 border-orange-400'
                      : 'bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-gray-600 w-8 text-center">
                  {`${index + 1}.`}
                </span>
                <span className="font-semibold text-gray-900">{player.nickname}</span>
              </div>
              <span className="text-xl font-bold text-blue-600">{player.score} pts</span>
            </div>
          ))}
        </div>

        {isHost && (
          <Button
            onClick={onNext}
            className="w-full"
            size="lg"
          >
            {isLastQuestion ? 'Finish' : 'Next Question'}
          </Button>
        )}
      </Card>
    </div>
  )
}
