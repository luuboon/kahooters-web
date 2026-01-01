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

  useEffect(() => {
    if (!socket || !isConnected || !pin) return;

    socket.emit('host:join-room', { pin }, (response: any) => {
      if (response && response.room) {
        setPlayers(response.room.players.map((p: any) => ({ id: p.id, nickname: p.nickname, score: p.score || 0 })));
      }
    });

    socket.on('room:state', (room: any) => {
      setPlayers(room.players.map((p: any) => ({ id: p.id, nickname: p.nickname, score: p.score || 0 })));
    });

    socket.on('player:joined', (data: any) => {
      setPlayers((prev) => [...prev, { id: data.player.id, nickname: data.player.nickname, score: data.player.score || 0 }]);
    });

    socket.on('game:started', () => {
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
    socket.emit('host:start-game', { pin }, (response: any) => {
      if (!response || !response.success) alert('Error: ' + (response?.error || 'unknown'));
    });
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>HOST LOBBY</h1>

      <div style={{ marginBottom: '20px' }}>
        <p><strong>PIN:</strong> <code>{pin}</code></p>
      </div>

      <div style={{ padding: '15px', backgroundColor: '#f0f0f0', borderRadius: '5px', marginBottom: '20px' }}>
        <p style={{ margin: 0 }}><strong>Jugadores: {players.length}</strong></p>
        <ul style={{ margin: 0, paddingLeft: '20px' }}>
          {players.map((p) => (<li key={p.id}>{p.nickname}</li>))}
        </ul>
      </div>

      <button onClick={handleStartGame} disabled={players.length === 0 || !isConnected} style={{ width: '100%', padding: '15px', fontSize: '18px', fontWeight: 'bold', backgroundColor: players.length > 0 && isConnected ? '#28a745' : '#ccc', color: 'white', border: 'none', borderRadius: '5px' }}>
        Iniciar Juego
      </button>

      {players.length === 0 && <p style={{ marginTop: '20px', color: '#666', textAlign: 'center' }}>Esperando que los jugadores se unan...</p>}

      <p style={{ marginTop: '20px', textAlign: 'center', color: '#666', fontSize: '14px' }}>
        Estado: {isConnected ? 'Conectado' : 'Desconectado'}
      </p>
    </div>
  );
}
