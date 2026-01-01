'use client'

import Card from './Card'
import Button from './Button'

interface RoleSelectorProps {
  onSelectHost: () => void
  onSelectPlayer: () => void
  isLoading?: boolean
}

export default function RoleSelector({
  onSelectHost,
  onSelectPlayer,
  isLoading,
}: RoleSelectorProps) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-600 to-purple-600">
      <Card className="w-full max-w-md text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Kahooters</h1>
        <p className="text-gray-600 mb-8">Real-time multiplayer quiz game</p>

        <div className="space-y-4">
          <Button
            onClick={onSelectHost}
            isLoading={isLoading}
            className="w-full"
            size="lg"
          >
            Host a Game
          </Button>
          <Button
            onClick={onSelectPlayer}
            isLoading={isLoading}
            variant="secondary"
            className="w-full"
            size="lg"
          >
            Join a Game
          </Button>
        </div>
      </Card>
    </div>
  )
}
