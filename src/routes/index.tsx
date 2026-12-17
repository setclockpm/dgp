// src/routes/index.tsx
import { db } from '@/db'
import { eq,gte } from 'drizzle-orm'
import { createFileRoute, Link } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PlusIcon } from 'lucide-react'
import { GameSlotTable } from '@/components/game-slot-table'
import { games, gameSlots, gameStatuses } from '#/db/schema'


function localDate() {
  const utcDate = new Date();
  const todaysDate = new Date(
    utcDate.getTime() - utcDate.getTimezoneOffset() * 60 * 1000
  );
  
  const beginningOfDay = todaysDate.toISOString().split('T')[0] + 'T' + '00:00:00.000Z';
  return new Date(beginningOfDay)
}

const serverLoader = createServerFn({ method: 'GET' }).handler(() => {
  return db.select({
    gameSlot: { ...gameSlots },
    game: { 
      gameName: games.name,
      gameAbbrev: games.abbrev,
    },
    gameStatus: {
      gameStatusName: gameStatuses.name,
    }
  }).from(gameSlots)
    .innerJoin(games, eq(gameSlots.gameId, games.id)).innerJoin(gameStatuses, eq(gameSlots.gameStatusId, gameStatuses.id))
    .orderBy(gameSlots.scheduledTime)
    .where(gte(gameSlots.scheduledTime, localDate()))
})

export const Route = createFileRoute('/')({
  component: App,
  loader: () => {
    return serverLoader()
  },
  notFoundComponent: () => {
    return <p>This index page doesn't exist!</p>
  },
})

function App() {
  const gameSlotRows = Route.useLoaderData().map((row) => ({ ...row.game, ...row.gameStatus, ...row.gameSlot }))
  const bookedGameSlots = gameSlotRows.filter((slot) => isBooked(slot.gameStatusId))
  const totalBookedCount = bookedGameSlots.length


  return <div className="min-h-screen mt-8 space-y-8 w-fit lg:mx-auto" >
    <div className='flex justify-between items-center gap-4'>
      <div className='space-y-2'>
        <h1 className='text-2xl font-bold'>Daily Game Plan</h1>
        {gameSlotRows.length > 0 && (
          <Badge variant="outline" className='py-2 px-4 rounded-xl font-medium'>
            {totalBookedCount} booked
          </Badge>
        )}
      </div>
      <div>
        <Button variant="outline" size='sm' asChild>
          <Link to='/gameSlots/new'> <PlusIcon />Add New Game Slot</Link>
        </Button>
      </div>
    </div>

    <GameSlotTable gameSlots={gameSlotRows}></GameSlotTable>
  </div>
}

function isBooked(gameStatus:number | null) {
  return gameStatus === 6 || gameStatus === 2 || gameStatus === 3 || gameStatus === 4 || gameStatus === 5
}

