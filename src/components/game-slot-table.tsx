import { useState, useRef } from 'react'
import { Link } from '@tanstack/react-router'
import { format } from "date-fns"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Checkbox } from "@/components/ui/checkbox"

import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '#/components/ui/empty'
import { ListTodoIcon, PlusIcon } from 'lucide-react'
import GameBadge from './games/game-badge'


function toLocalTimeString(date: Date | null) {
  if (!date) return ''
  const dateLocal = new Date(date);
  const newDate = new Date(
    dateLocal.getTime() + dateLocal.getTimezoneOffset() * 60 * 1000
  );
  return format(newDate, 'p')
}

export function GameSlotTable({ gameSlots }: { gameSlots: Array<{
        id: string
        gameSlotStatusId: number | null
        scheduledTime: Date | null
        gameId: number | null
        numGuests: number | null
        gameStatusId: number | null
        guestStatusId: number | null
        gameGuideId: number | null
        guestNotes: string | null
        shiftNotes: string | null
        giveawayId: number | null
        textSent: boolean | null
        seApCall: boolean | null
        seApCallNotes: string | null
        replays: number | null
        createdAt: Date | null
        updatedAt: Date
        gameName: string | null
        gameAbbrev: string | null
    }>,
}) {

    const [selectedRows, setSelectedRows] = useState<Set<string>>(
        new Set(["1"])
    )
    const slotRef = useRef<HTMLTableRowElement[]>([]);


    const handleSelectRow = (id: string, idx: number, isChecked: boolean) => {
        const row = slotRef.current[idx];
        const newSelected = new Set(selectedRows)

        if (isChecked) {
            row.classList.add('bg-expired')
            newSelected.add(id)
        } else {
            row.classList.remove('bg-expired')
            newSelected.delete(id)
        }
        setSelectedRows(newSelected)
        console.log(`Selected row with ID: ${id}`);
    }


    if (gameSlots.length === 0) {
        return (
            <Empty className='border border-dashed'>
                <EmptyHeader>
                    <EmptyMedia variant='icon'>
                        <ListTodoIcon />
                    </EmptyMedia>
                    <EmptyTitle>No Game Slots Found</EmptyTitle>
                    <EmptyDescription>Try adding a new game slot.</EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                    <Button asChild>
                        <Link to='/gameSlots/new'> <PlusIcon />Add New Game Slot</Link>
                    </Button>
                </EmptyContent>
            </Empty>
        )
    }

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>{String.fromCodePoint(0x1F551)}</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Game</TableHead>
                    <TableHead> &nbsp;{String.fromCodePoint(0x1F465)} &nbsp; </TableHead>
                    <TableHead>Game Status</TableHead>
                    <TableHead>Guest Status</TableHead>
                    <TableHead>Game Guide</TableHead>
                    <TableHead>Guest Notes</TableHead>
                    <TableHead>Shift Notes</TableHead>
                    <TableHead>Giveaway</TableHead>
                    <TableHead>Text Sent?</TableHead>
                    <TableHead>SE AP Call?</TableHead>
                    <TableHead>SE AP Call Notes</TableHead>
                    <TableHead >Replays</TableHead>
                    <TableHead>Merch ($)</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {gameSlots.map((slot, idx) => (
                    <TableRow key={slot.id} ref={(el) => { (slotRef.current[idx] as HTMLTableRowElement | null) = el } } className='font-semibold'>
                        <TableCell className='p-4'>
                            <Checkbox 
                                id={`slot-${slot.id}-checkbox`} 
                                name={`slot-${slot.id}-checkbox`} 
                                checked={selectedRows.has(slot.id)} 
                                onCheckedChange={(isChecked) =>
                                    handleSelectRow(slot.id, idx, !!isChecked)
                                } />
                        </TableCell>
                        <TableCell className='p-4'>{toLocalTimeString(slot.scheduledTime)}</TableCell>
                        <TableCell className='p-4'><GameBadge gameAbbrev={slot.gameAbbrev ?? ''} /></TableCell>
                        <TableCell className='p-4 text-center'>{slot.numGuests}</TableCell>
                        <TableCell className='p-4'>{slot.gameStatusId}</TableCell>
                        <TableCell className='p-4'>{slot.guestStatusId}</TableCell>
                        <TableCell className='p-4'>{slot.gameGuideId}</TableCell>
                        <TableCell className='p-4'>{slot.guestNotes}</TableCell>
                        <TableCell className='p-4'>{slot.shiftNotes}</TableCell>
                        <TableCell className='p-4'>{slot.giveawayId}</TableCell>
                        <TableCell className='p-4'>{slot.seApCallNotes}</TableCell>
                        <TableCell className='p-4'>{slot.textSent ? 'Yes' : 'No'}</TableCell>
                        <TableCell className='p-4'>{slot.seApCall ? 'Yes' : 'No'}</TableCell>
                        <TableCell className='p-4'>{slot.seApCallNotes}</TableCell>
                        <TableCell className='p-4'>{slot.replays}</TableCell>
                        <TableCell className='p-4'>$0.00</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}
