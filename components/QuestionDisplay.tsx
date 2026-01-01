'use client'

import { useEffect, useState } from 'react'
import Card from './Card'
import Button from './Button'
import type { Question } from '@/lib/types'

interface QuestionDisplayProps {
  question: Question
  timeLimit: number
  isPlayer?: boolean
  onAnswer?: (answerId: string) => void
  selectedAnswerId?: string
}

export default function QuestionDisplay({
  question,
  timeLimit,
  isPlayer = false,
  onAnswer,
  selectedAnswerId,
}: QuestionDisplayProps) {
  const [timeRemaining, setTimeRemaining] = useState(timeLimit)

  useEffect(() => {
    if (timeRemaining <= 0) return

    const timer = setTimeout(() => {
      setTimeRemaining(timeRemaining - 1)
    }, 1000)

    return () => clearTimeout(timer)
  }, [timeRemaining])

  const timePercentage = (timeRemaining / timeLimit) * 100
  const timeColor =
    timePercentage > 50 ? 'bg-green-500' : timePercentage > 25 ? 'bg-yellow-500' : 'bg-red-500'

  return (
    <Card className="w-full max-w-2xl mx-auto">
      {isPlayer && (
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-gray-600">Time Remaining</span>
            <span className="text-2xl font-bold text-gray-900">{timeRemaining}s</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${timeColor}`}
              style={{ width: `${timePercentage}%` }}
            ></div>
          </div>
        </div>
      )}

      <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">{question.text}</h2>

      <div className="grid grid-cols-2 gap-4">
        {question.answers.map((answer) => {
          const isSelected = selectedAnswerId === answer.id
          const bgColor = answer.color || 'bg-gray-500'
          const answerColor = `${bgColor} ${
            isSelected ? 'ring-4 ring-white' : ''
          } opacity-${isSelected ? '100' : '80'}`

          return (
            <Button
              key={answer.id}
              onClick={() => onAnswer?.(answer.id)}
              disabled={!isPlayer || selectedAnswerId !== undefined}
              className={`p-6 text-white font-bold text-lg h-24 rounded-lg transition-all ${bgColor}`}
            >
              {answer.text}
            </Button>
          )
        })}
      </div>
    </Card>
  )
}
