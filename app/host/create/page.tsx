'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useSocket } from '@/hooks/useSocket';

export default function CreateQuizPage() {
  const { socket, isConnected } = useSocket();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleCreateRoom = async () => {
      if (!socket || !isConnected) {
        alert('No conectado al servidor');
      return;
    }

    setLoading(true);

    socket.emit(
        'host:create-room',
        {},
        (response: any) => {
          setLoading(false);

          if (response && response.pin) {
            const pin = response.pin;
            console.log('Sala creada:', pin);
            router.push(`/host/${pin}`);
          } else {
            const error = response?.error || 'Error desconocido';
            console.error('Error:', error);
            alert('Error: ' + error);
          }
      }
    );
  };

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>Crear Sala de Kahooters</h1>

      <p>
        Estado: {isConnected ? 'Conectado' : 'Desconectado'}
      </p>

      <button
        onClick={handleCreateRoom}
        disabled={!isConnected || loading}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          cursor: isConnected && !loading ? 'pointer' : 'not-allowed',
          opacity: isConnected && !loading ? 1 : 0.5,
        }}
      >
          {loading ? 'Creando...' : 'Crear Sala'}
      </button>

      {!isConnected && (
          <p style={{ color: 'red' }}>
            No hay conexión con el servidor realtime. Asegúrate de que kahooters-rt esté corriendo en puerto 3001.
          </p>
      )}
    </div>
  );
}
