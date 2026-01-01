'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useSocket } from '@/hooks/useSocket';

interface Question {
  id: string;
  text: string;
  answers: Array<{ id: string; text: string }>;
  correctAnswerId: string;
  timeLimit: number;
}

export default function PlayerGamePage() {
  const { socket, isConnected } = useSocket();
  const params = useParams();
  const pin = params?.pin as string;

  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);

  useEffect(() => {
    if (!socket || !isConnected) return;

    socket.on('question:show', (question: Question) => {
      console.log('Pregunta:', question.text);
      setCurrentQuestion(question);
      setTimeRemaining(question.timeLimit);
      setSelectedAnswer(null);
      setHasAnswered(false);
    });

    return () => {
      socket.off('question:show');
    };
  }, [socket, isConnected]);

  useEffect(() => {
    if (timeRemaining <= 0 || !currentQuestion || hasAnswered) return;

    const timer = setTimeout(() => {
      setTimeRemaining(timeRemaining - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeRemaining, currentQuestion, hasAnswered]);

  useEffect(() => {
    if (timeRemaining === 0 && currentQuestion && !hasAnswered) {
      const defaultId = selectedAnswer || currentQuestion.answers[0].id;
      const defaultIndex = currentQuestion.answers.findIndex((a) => a.id === defaultId);
      handleSubmitAnswer(defaultId, defaultIndex >= 0 ? defaultIndex : 0);
    }
  }, [timeRemaining]);

  const handleSelectAnswer = (answerId: string) => {
    if (!hasAnswered) {
      setSelectedAnswer(answerId);
    }
  };

  const handleSubmitAnswer = (answerId: string, index: number) => {
    if (!socket || hasAnswered || !pin) return;

    socket.emit('player:submit-answer', { choiceIndex: index, pin }, (response: any) => {
      console.log('Respuesta enviada:', response);
      setHasAnswered(true);
    });
  };

  if (!currentQuestion) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h1>Esperando pregunta...</h1>
          <p>Estado: {isConnected ? 'Conectado' : 'Desconectado'}</p>
      </div>
    );
  }

  const isTimeRunningOut = timeRemaining < 5;

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>{currentQuestion.text}</h1>
          <div style={{
            fontSize: '32px',
            fontWeight: 'bold',
            color: isTimeRunningOut ? '#ff6b6b' : '#333'
          }}>
            {timeRemaining}s
          </div>
      </div>

      {hasAnswered && (
          <div style={{
          padding: '15px',
          backgroundColor: '#d4edda',
          color: '#155724',
          borderRadius: '5px',
          marginBottom: '20px',
          textAlign: 'center'
        }}>
            Respuesta enviada. Esperando otros jugadores...
        </div>
      )}

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '15px',
        marginTop: '30px'
      }}>
        {currentQuestion.answers.map((answer, index) => {
          const isSelected = selectedAnswer === answer.id;
          const isClickable = !hasAnswered;

          return (
            <button
              key={answer.id}
              onClick={() => {
                handleSelectAnswer(answer.id);
                if (isClickable && !hasAnswered) {
                  handleSubmitAnswer(answer.id, index);
                }
              }}
              disabled={hasAnswered}
              style={{
                padding: '20px',
                backgroundColor: isSelected ? '#007bff' : hasAnswered ? '#e0e0e0' : '#f5f5f5',
                color: isSelected ? 'white' : '#333',
                border: isSelected ? '3px solid #0056b3' : '2px solid #ddd',
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: isSelected ? 'bold' : 'normal',
                cursor: isClickable ? 'pointer' : 'default',
                transition: 'all 0.2s',
                opacity: hasAnswered ? 0.6 : 1
              }}
            >
              {answer.text}
            </button>
          );
        })}
      </div>

        <div style={{ marginTop: '20px', textAlign: 'center', color: '#666' }}>
          {!hasAnswered ? 'Selecciona una respuesta' : 'Respuesta registrada'}
        </div>
    </div>
  );
}
