'use client'

import Card from './Card'
import Button from './Button'
import type { Player } from '@/lib/types'

interface PlayerLobbyProps {
  players: Player[]
  onBack: () => void
}

export default function PlayerLobby({ players, onBack }: PlayerLobbyProps) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-600 to-purple-600">
      <Card className="w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Waiting for Host
        </h2>

        <p className="text-gray-600 text-center mb-6">Game will start soon...</p>

        <div className="space-y-2 mb-6">
          <p className="text-sm font-semibold text-gray-600 uppercase">Players connected</p>
          {players.length === 0 ? (
            <p className="text-gray-500 italic">No players yet</p>
          ) : (
            players.map((player) => (
              <div
                key={player.id}
                className="p-3 bg-gray-50 rounded-lg flex items-center justify-between"
              >
                <span className="font-semibold text-gray-900">{player.nickname}</span>
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                  {player.score} pts
                </span>
              </div>
            ))
          )}
        </div>

        <Button onClick={onBack} variant="secondary" className="w-full">
          Back
        </Button>
      </Card>
    </div>
  )
}
