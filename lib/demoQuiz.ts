 
import type { Question } from './types'

export const DEMO_QUIZ: Question[] = [
  {
    id: '1',
    text: '¿Cuál es la capital de Francia?',
    answers: [
      { id: 'a', text: 'Londres', color: 'bg-red-500' },
      { id: 'b', text: 'París', color: 'bg-blue-500' },
      { id: 'c', text: 'Berlín', color: 'bg-yellow-500' },
      { id: 'd', text: 'Roma', color: 'bg-green-500' },
    ],
    timeLimit: 30,
    correctAnswerId: 'b',
  },
  {
    id: '2',
    text: '¿Cuántos continentes hay?',
    answers: [
      { id: 'a', text: '5', color: 'bg-red-500' },
      { id: 'b', text: '6', color: 'bg-blue-500' },
      { id: 'c', text: '7', color: 'bg-yellow-500' },
    ],
    timeLimit: 20,
    correctAnswerId: 'c',
  },
  {
    id: '3',
    text: '¿Cuál es el planeta más grande del sistema solar?',
    answers: [
      { id: 'a', text: 'Saturno', color: 'bg-red-500' },
      { id: 'b', text: 'Neptuno', color: 'bg-blue-500' },
      { id: 'c', text: 'Júpiter', color: 'bg-yellow-500' },
      { id: 'd', text: 'Tierra', color: 'bg-green-500' },
    ],
    timeLimit: 25,
    correctAnswerId: 'c',
  },
]
