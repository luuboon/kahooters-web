'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useSocket } from '@/hooks/useSocket';

export default function JoinPage() {
  const { socket, isConnected } = useSocket();
  const router = useRouter();
  const [pin, setPin] = useState('');
  const [nickname, setNickname] = useState('');
  const [loading, setLoading] = useState(false);

  const handleJoin = () => {
    if (!socket || !isConnected) {
      alert('No conectado al servidor');
      return;
    }

    if (!pin.trim() || !nickname.trim()) {
      alert('Completa PIN y nombre');
      return;
    }

    setLoading(true);

      socket.emit(
        'player:join',
        { pin: pin.trim().toUpperCase(), nickname: nickname.trim() },
        (response: any) => {
        setLoading(false);

        if (response && response.player) {
          console.log('Te uniste a la sala:', pin);
          router.push(`/player/${pin.trim().toUpperCase()}`);
        } else {
          const error = response?.error || 'Error desconocido';
          console.error('Error:', error);
          alert('Error: ' + error);
        }
      }
    );
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h1>Únete a una Sala</h1>

      <p>
          Estado: {isConnected ? 'Conectado' : 'Desconectado'}
      </p>

      <input
        placeholder="PIN (6 dígitos)"
        maxLength={6}
        value={pin}
        onChange={(e) => setPin(e.target.value.toUpperCase())}
        style={{
          width: '100%',
          padding: '10px',
          marginBottom: '10px',
          fontSize: '16px',
        }}
      />

      <input
        placeholder="Tu nombre"
        value={nickname}
        onChange={(e) => setNickname(e.target.value)}
        style={{
          width: '100%',
          padding: '10px',
          marginBottom: '10px',
          fontSize: '16px',
        }}
      />

        <button
          onClick={handleJoin}
          disabled={!isConnected || loading || !pin || !nickname}
        style={{
          width: '100%',
          padding: '10px',
          fontSize: '16px',
          cursor:
            isConnected && !loading && pin && nickname ? 'pointer' : 'not-allowed',
          opacity:
            isConnected && !loading && pin && nickname ? 1 : 0.5,
        }}
      >
          {loading ? 'Uniéndose...' : 'Unirse'}
      </button>

      {!isConnected && (
        <p style={{ color: 'red', marginTop: '20px' }}>
          No hay conexión con el servidor realtime.
          Asegúrate de que kahooters-rt esté corriendo en puerto 3001.
        </p>
      )}
    </div>
  );
}
