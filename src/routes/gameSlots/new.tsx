import { db } from '#/db'
// import { games } from '#/db/schema'
import { createServerFn } from '@tanstack/react-start'
import { GameSlotForm } from '@/components/game-slot-form'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowLeftIcon } from 'lucide-react'



const gamesLoader = createServerFn({ method: 'GET' }).handler(() => {
  return db.query.games.findMany({})
});

export const Route = createFileRoute('/gameSlots/new')({
  component: RouteComponent,
  loader: () => {
    return gamesLoader()
  },
})

function RouteComponent() {
  const games = Route.useLoaderData()

  return (
    <div className="container space-y-2">
      <Button
        asChild
        variant="ghost"
        size="sm"
        className="text-muted-foreground"
      >
        <Link to="/">
          <ArrowLeftIcon /> DGP Template
        </Link>
      </Button>
      <Card>
        <CardHeader>
          <CardTitle>Add New Game Slot</CardTitle>
          <CardDescription>
            Create a game slot for a specific time and game.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <GameSlotForm games={games} />
        </CardContent>
      </Card>
    </div>
  )
}
