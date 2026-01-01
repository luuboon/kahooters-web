'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useSocket } from '@/hooks/useSocket';

interface Player {
  id: string;
  nickname: string;
  score: number;
}

export default function PlayerLobbyPage() {
  const { socket, isConnected } = useSocket();
  const router = useRouter();
  const params = useParams();
  const pin = params?.pin as string;

  const [players, setPlayers] = useState<Player[]>([]);

  useEffect(() => {
    if (!socket || !isConnected || !pin) return;

    socket.on('room:state', (room: any) => {
      setPlayers(room.players.map((p: any) => ({ id: p.id, nickname: p.nickname, score: p.score || 0 })));
    });

      socket.on('game:started', () => {
        router.push(`/player/${pin}/game`);
      });
    return () => {
                          socket.off('room:state');
                          socket.off('game:started');
                        };
  }, [socket, isConnected, pin, router]);

                      return (
                        <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
                          <h1>PLAYER LOBBY - PIN: <span style={{ color: '#FFD700' }}>{pin}</span></h1>

                          <p>Estado: {isConnected ? 'Conectado' : 'Desconectado'}</p>

                          <div style={{ padding: '15px', backgroundColor: '#f0f0f0', borderRadius: '5px', marginBottom: '20px' }}>
                            <p><strong>Jugadores conectados: {players.length}</strong></p>
                            <ul>{players.map((p) => (<li key={p.id}>{p.nickname}</li>))}</ul>
                          </div>

                          <p style={{ textAlign: 'center', color: '#666' }}>Esperando que el Host inicie el juego...</p>
                        </div>
                      );
  }
