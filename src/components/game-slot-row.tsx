import { TableCell, TableRow } from './ui/table'
import { Checkbox } from "@/components/ui/checkbox"
import GameBadge from './games/game-badge'
import { format } from "date-fns"
import { cn } from '@/lib/utils'
import { eq } from 'drizzle-orm'
import { db } from '#/db'
import z from 'zod'

import { startTransition, useRef, useState } from 'react'
import { createServerFn, useServerFn } from '@tanstack/react-start'
import { gameSlots as gameSlotsTable } from '#/db/schema'
import { useRouter } from '@tanstack/react-router'



function toLocalTimeString(date: Date | null) {
  if (!date) return ''
  const dateLocal = new Date(date);
  const newDate = new Date(
    dateLocal.getTime() + dateLocal.getTimezoneOffset() * 60 * 1000
  );
  return format(newDate, 'p')
}

export function GameSlotRow({ slot, idx, isComplete, textSent, seApCall }: {
    slot: {
        id: string
        isComplete: boolean | null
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
        gameStatusName: string | null
    };
    idx: number;
    isComplete: boolean;
    textSent: boolean;
    seApCall: boolean;
}) {


    // const [selectedRows, setSelectedRows] = useState<Set<string>>(
    //     new Set(["1"])
    // )

    // const handleSelectRow = (id: string, idx: number, isChecked: boolean) => {
    //     const row = slotRef.current[idx];
    //     const newSelected = new Set(selectedRows)

    //     if (isChecked) {
    //         row.classList.add('bg-expired')
    //         newSelected.add(id)
    //     } else {
    //         row.classList.remove('bg-expired')
    //         newSelected.delete(id)
    //     }
    //     setSelectedRows(newSelected)
    //     console.log(`Selected row with ID: ${id}`);
    // }

    const slotRef = useRef<HTMLTableRowElement[]>([]);

    const toggleCompleteFnServer = useServerFn(toggleCompleteFn)
    const toggleTxtSentFnServer = useServerFn(toggleTxtSentFn)
    const toggleSeApCalledFnServer = useServerFn(toggleSeApCalledFn)
    const [isCurrentComplete, setIsCurrentComplete] = useState(isComplete)
    const [txtSent, setTxtSent] = useState(textSent)
    const [seApCalled, setSeApCalled] = useState(seApCall)
    const router = useRouter()
    

    return (
        <TableRow key={slot.id} 
                ref={(el) => { (slotRef.current[idx] as HTMLTableRowElement | null) = el }} 
                className={cn('font-semibold', isCurrentComplete && 'bg-expired')}
        >
            <TableCell className='p-4'
                onClick={(e) => {
                    const target = e.target as HTMLElement
                    if (target.closest('[data-actions]')) return

                    setIsCurrentComplete((c) => !c)
                    startTransition(async () => {
                        await toggleCompleteFnServer({ data: { id: slot.id, isComplete: !isCurrentComplete } })
                        router.invalidate()
                    })
                }}>
                <Checkbox
                    id={`slot-${slot.id}-checkbox`}
                    name={`slot-${slot.id}-checkbox`}
                    checked={isCurrentComplete} />
            </TableCell>
            <TableCell className='p-4'>{toLocalTimeString(slot.scheduledTime)}</TableCell>
            <TableCell className='p-4'><GameBadge gameAbbrev={slot.gameAbbrev ?? ''} /></TableCell>
            <TableCell className='p-4 text-center'>{slot.numGuests}</TableCell>
            <TableCell className='p-4 text-right'>
                { slot.gameStatusName === 'Available' ? '' : slot.gameStatusName }
            </TableCell>
            <TableCell className='p-4'>{slot.guestStatusId}</TableCell>
            <TableCell className='p-4'>{slot.gameGuideId}</TableCell>
            <TableCell className='p-4'>{slot.guestNotes}</TableCell>
            <TableCell className='p-4'>{slot.shiftNotes}</TableCell>
            <TableCell className='p-4'>{slot.giveawayId}</TableCell>
            <TableCell className='p-4'
                onClick={(e) => {
                    const target = e.target as HTMLElement
                    if (target.closest('[data-actions]')) return

                    setTxtSent((c) => !c)
                    startTransition(async () => {
                        await toggleTxtSentFnServer({ data: { id: slot.id, textSent: !txtSent } })
                        router.invalidate()
                    }) 
                }}>
                <Checkbox
                    id={`slot-${slot.id}-text-sent-cb`}
                    name={`slot-${slot.id}-text-sent-cb`}
                    checked={txtSent} />
            </TableCell>
            <TableCell className='p-4'
                onClick={(e) => {
                    const target = e.target as HTMLElement
                    if (target.closest('[data-actions]')) return

                    setSeApCalled((c) => !c)
                    startTransition(async () => {
                        await toggleSeApCalledFnServer({ data: { id: slot.id, seApCall: !seApCalled } })
                        router.invalidate()
                    })
                }}>
                <Checkbox
                    id={`slot-${slot.id}-se-ap-call-cb`}
                    name={`slot-${slot.id}-se-ap-call-cb`}
                    checked={seApCalled} />
            </TableCell>
            <TableCell className='p-4'>{slot.seApCallNotes}</TableCell>
            <TableCell className='p-4'>{slot.replays}</TableCell>
            <TableCell className='p-4'>$0.00</TableCell>
        </TableRow>
    )
}


const toggleCompleteFn = createServerFn({ method: 'POST' })
    .inputValidator(
        z.object({
            id: z.string().min(1),
            isComplete: z.boolean(),
        }),
    )
    .handler(async ({ data }) => {
        await new Promise((res) => setTimeout(res, 1000))
        await db.update(gameSlotsTable)
            .set({ isComplete: data.isComplete })
            .where(eq(gameSlotsTable.id, data.id))
    })

const toggleTxtSentFn = createServerFn({ method: 'POST' })
    .inputValidator(
        z.object({
            id: z.string().min(1),
            textSent: z.boolean(),
        }),
    )
    .handler(async ({ data }) => {
        await new Promise((res) => setTimeout(res, 1000))
        await db.update(gameSlotsTable)
            .set({ textSent: data.textSent })
            .where(eq(gameSlotsTable.id, data.id))
    })

const toggleSeApCalledFn = createServerFn({ method: 'POST' })
    .inputValidator(
        z.object({
            id: z.string().min(1),
            seApCall: z.boolean(),
        }),
    )
    .handler(async ({ data }) => {
        await new Promise((res) => setTimeout(res, 1000))
        await db.update(gameSlotsTable)
            .set({ seApCall: data.seApCall })
            .where(eq(gameSlotsTable.id, data.id))
    })  
