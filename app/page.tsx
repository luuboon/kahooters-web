import { GameProvider } from '@/lib/gameContext'
import GameContainer from '@/components/GameContainer'

export default function Home() {
  return (
    <GameProvider>
      <GameContainer />
    </GameProvider>
  )
}
