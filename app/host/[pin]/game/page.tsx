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

export default function HostGamePage() {
  const { socket, isConnected } = useSocket();
  const params = useParams();
  const pin = params?.pin as string;

  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [answeredPlayers, setAnsweredPlayers] = useState<string[]>([]);
  const [totalPlayers, setTotalPlayers] = useState(0);

  useEffect(() => {
    if (!socket || !isConnected) return;

    socket.on('question:show', (question: Question) => {
      console.log('Pregunta:', question.text);
      setCurrentQuestion(question);
      setTimeRemaining(question.timeLimit);
      setAnsweredPlayers([]);
    });

    socket.on('room:state', (room: any) => {
      setTotalPlayers(room.players?.length || 0);
    });

    socket.on('player:answered', (data: any) => {
      setAnsweredPlayers((prev) => [...new Set([...prev, data.playerId])]);
    });

    return () => {
      socket.off('question:show');
      socket.off('room:state');
      socket.off('player:answered');
    };
  }, [socket, isConnected]);

  useEffect(() => {
    if (timeRemaining <= 0 || !currentQuestion) return;

    const timer = setTimeout(() => {
      setTimeRemaining(timeRemaining - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeRemaining, currentQuestion]);

  const handleNextQuestion = () => {
    if (!socket || !pin) return;
    socket.emit('host:next-question', { pin });
  };

  if (!currentQuestion) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h1>Esperando pregunta...</h1>
          <p>Estado: {isConnected ? 'Conectado' : 'Desconectado'}</p>
      </div>
    );
  }

  const progress = ((answeredPlayers.length / totalPlayers) * 100).toFixed(0);

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>{currentQuestion.text}</h1>
        <div style={{ fontSize: '24px', fontWeight: 'bold' }}>
          {timeRemaining}s
        </div>
      </div>

      <div style={{
        marginTop: '20px',
        padding: '10px',
        backgroundColor: '#f0f0f0',
        borderRadius: '5px'
      }}>
        <p>Jugadores que respondieron: {answeredPlayers.length}/{totalPlayers}</p>
        <div style={{
          width: '100%',
          height: '20px',
          backgroundColor: '#ddd',
          borderRadius: '10px',
          overflow: 'hidden'
        }}>
          <div style={{
            width: `${progress}%`,
            height: '100%',
            backgroundColor: '#4CAF50',
            transition: 'width 0.3s'
          }} />
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '10px',
        marginTop: '30px'
      }}>
        {currentQuestion.answers.map((answer) => (
          <div
            key={answer.id}
            style={{
              padding: '20px',
              backgroundColor: '#f5f5f5',
              border: '2px solid #ddd',
              borderRadius: '8px',
              textAlign: 'center',
              fontSize: '16px',
              cursor: 'default'
            }}
          >
            {answer.text}
          </div>
        ))}
      </div>

      <button
        onClick={handleNextQuestion}
        style={{
          marginTop: '20px',
          padding: '10px 20px',
          fontSize: '16px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          width: '100%'
        }}
        >
        Siguiente Pregunta
      </button>
    </div>
  );
}
