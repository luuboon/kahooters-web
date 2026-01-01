'use client'

import Card from './Card'
import Button from './Button'
import type { Room, Player } from '@/lib/types'

interface HostLobbyProps {
  pin: string
  players: Player[]
  onStart: () => void
  onBack: () => void
}

export default function HostLobby({ pin, players, onStart, onBack }: HostLobbyProps) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-600 to-purple-600">
      <div className="w-full max-w-2xl space-y-6">
        <Card className="text-center bg-gradient-to-r from-yellow-400 to-orange-400">
          <p className="text-sm font-semibold text-gray-700 uppercase tracking-widest">
            Game PIN
          </p>
          <p className="text-6xl font-bold text-gray-900 font-mono">{pin}</p>
          <p className="text-sm text-gray-700 mt-2">Share this code with players</p>
        </Card>

        <Card title="Players Connected">
          <p className="text-2xl font-bold text-blue-600 mb-4">{players.length} player(s)</p>

          {players.length === 0 ? (
            <p className="text-gray-500 italic">Waiting for players to join...</p>
          ) : (
            <div className="space-y-2">
              {players.map((player) => (
                <div
                  key={player.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <span className="font-semibold text-gray-900">{player.nickname}</span>
                  <span className="text-sm text-gray-600">Score: {player.score}</span>
                </div>
              ))}
            </div>
          )}
        </Card>

        <div className="flex gap-4">
          <Button
            onClick={onStart}
            disabled={players.length === 0}
            className="flex-1"
            size="lg"
          >
            Start Game
          </Button>
          <Button onClick={onBack} variant="secondary" className="flex-1" size="lg">
            Back
          </Button>
        </div>
      </div>
    </div>
  )
}
