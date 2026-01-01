 
import io from 'socket.io-client'

const getSocketURL = () => {
  if (typeof window === 'undefined') return ''

  if (process.env.NEXT_PUBLIC_RT_URL) {
    return process.env.NEXT_PUBLIC_RT_URL
  }

  if (process.env.NODE_ENV === 'development') {
    return 'http://localhost:3001'
  }

  return ''
}

let socketInstance: ReturnType<typeof io> | null = null

export const getSocket = () => {
  if (!socketInstance) {
    socketInstance = io(getSocketURL(), {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
      autoConnect: true,
    })

    socketInstance.on('connect', () => {
      console.log('Socket connected:', socketInstance?.id)
    })

    socketInstance.on('disconnect', () => {
      console.log('Socket disconnected')
    })

    socketInstance.on('error', (error) => {
      console.error('Socket error:', error)
    })
  }

  return socketInstance
}

export const disconnectSocket = () => {
  if (socketInstance) {
    socketInstance.disconnect()
    socketInstance = null
  }
}
