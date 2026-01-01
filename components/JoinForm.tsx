'use client'

import { useState } from 'react'
import Card from './Card'
import Input from './Input'
import Button from './Button'

interface JoinFormProps {
  onSubmit: (pin: string, nickname: string) => void
  isLoading?: boolean
  error?: string
}

export default function JoinForm({ onSubmit, isLoading, error }: JoinFormProps) {
  const [pin, setPin] = useState('')
  const [nickname, setNickname] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (pin.trim() && nickname.trim()) {
      onSubmit(pin.toUpperCase(), nickname.trim())
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-600 to-purple-600">
      <Card className="w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Join Game</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Game PIN"
            placeholder="e.g., ABCD"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            maxLength={8}
            error={error && pin === '' ? 'PIN is required' : ''}
            disabled={isLoading}
          />

          <Input
            label="Your Nickname"
            placeholder="Your name"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            disabled={isLoading}
            error={error && nickname === '' ? 'Nickname is required' : ''}
          />

          {error && (
            <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          <Button
            type="submit"
            isLoading={isLoading}
            className="w-full"
            size="lg"
            disabled={!pin || !nickname}
          >
            Join Game
          </Button>
        </form>
      </Card>
    </div>
  )
}
