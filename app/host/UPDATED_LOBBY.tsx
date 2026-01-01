'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useSocket } from '@/hooks/useSocket';

interface Player {
  id: string;
  nickname: string;
  score: number;
}

export default function HostLobbyPage() {
  const { socket, isConnected } = useSocket();
  const router = useRouter();
  const params = useParams();
  const pin = params?.pin as string;

  const [players, setPlayers] = useState<Player[]>([]);
  const [gameStarted, setGameStarted] = useState(false);

  useEffect(() => {
    if (!socket || !isConnected) return;

    socket.on('room:state', (room: any) => {
      setPlayers(
        room.players.map((p: any) => ({
          id: p.id,
          nickname: p.nickname,
          score: p.score || 0,
        }))
      );
    });

    socket.on('player:joined', (data: any) => {
      console.log('Jugador se unió:', data.player.nickname);
      setPlayers((prev) => [...prev, data.player]);
    });

    socket.on('game:started', () => {
      console.log('Juego iniciado');
      setGameStarted(true);
      router.push(`/host/${pin}/game`);
    });

    return () => {
      socket.off('room:state');
      socket.off('player:joined');
      socket.off('game:started');
    };
  }, [socket, isConnected, pin, router]);

  const handleStartGame = () => {
    if (!socket || !pin) return;

    console.log('Host iniciando juego...');
    socket.emit('host:start-game', { pin }, (response: any) => {
      if (response.success) {
        console.log('Juego iniciado');
      } else {
        alert('Error: ' + response.error);
      }
    });
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>HOST LOBBY</h1>

      <div style={{ marginBottom: '20px' }}>
        <p style={{ fontSize: '18px' }}>
          <strong>PIN:</strong> <code>{pin}</code>
            <button
            onClick={() => navigator.clipboard.writeText(pin || '')}
            style={{
              marginLeft: '10px',
              padding: '5px 10px',
              cursor: 'pointer',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '3px'
            }}
            >
            Copiar
          </button>
        </p>
      </div>

      <div style={{
        padding: '15px',
        backgroundColor: '#f0f0f0',
        borderRadius: '5px',
        marginBottom: '20px'
      }}>
        <p style={{ margin: '0 0 10px 0' }}>
          <strong>Jugadores conectados: {players.length}</strong>
        </p>
        <ul style={{ margin: 0, paddingLeft: '20px' }}>
          {players.map((player) => (
            <li key={player.id}>{player.nickname}</li>
          ))}
        </ul>
      </div>

      <button
        onClick={handleStartGame}
        disabled={players.length === 0 || !isConnected}
        style={{
          width: '100%',
          padding: '15px',
          fontSize: '18px',
          fontWeight: 'bold',
          backgroundColor: players.length > 0 && isConnected ? '#28a745' : '#ccc',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: players.length > 0 && isConnected ? 'pointer' : 'not-allowed'
        }}
        >
        Iniciar Juego
      </button>

      {players.length === 0 && (
        <p style={{ marginTop: '20px', color: '#666', textAlign: 'center' }}>
          Esperando que los jugadores se unan...
        </p>
      )}

      <p style={{ marginTop: '20px', textAlign: 'center', color: '#666', fontSize: '14px' }}>
        Estado: {isConnected ? 'Conectado' : 'Desconectado'}
      </p>
    </div>
  );
}
