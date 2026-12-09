import { useRef, useState } from 'react';
import type { SubmitEventHandler } from 'react';
import { redirect } from '@tanstack/react-router';
import { PlusIcon } from 'lucide-react';
import TimeInputWithIcon from './ui/time-input-with-icon'

import { Button } from './ui/button';
import { LoadingSwap } from './ui/loading-swap';
import { DatePickerWithIcon } from './ui/date-picker-with-icon';
import { Field, FieldContent, FieldDescription, FieldLabel, FieldTitle } from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { createServerFn, useServerFn } from '@tanstack/react-start';
import { db } from "@/db";
import { gameSlots } from '#/db/schema';
import { z } from "zod";
import { Label } from './ui/label';


const addGameSlot = createServerFn({ method: 'POST' }).inputValidator(z.object({ scheduledTime: z.iso.datetime(), gameId: z.number() })).handler(async({ data }) => {
    await db.insert(gameSlots).values({
        scheduledTime: new Date(data.scheduledTime),
        gameId: data.gameId,
    })
    throw redirect({ to: '/' })
} );


export function GameSlotForm({ games }: { games: Array<{ id: number, name: string, abbrev: string }> }) {
    const timeRef = useRef<HTMLInputElement>(null);
    const dateRef = useRef<HTMLInputElement>(null);
    const gameRef = useRef<HTMLButtonElement>(null);
    const [isLoading, setIsLoading] = useState(false);
    const addGameSlotFn = useServerFn(addGameSlot)


    const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (e) => {
        e.preventDefault()
        const gameScheduledTime = timeRef.current?.value;
        const inputtedDate = dateRef.current?.value;
        const gameId = gameRef.current?.value;

        if (!gameScheduledTime || !inputtedDate || !gameId) return;

        const formattedScheduledTime = inputtedDate.split('T')[0] + 'T' + gameScheduledTime + '.000Z';

        setIsLoading(true)
        await addGameSlotFn({ data: { scheduledTime: formattedScheduledTime, gameId: parseInt(gameId) } })
        setIsLoading(false)
    }


    return <form onSubmit={handleSubmit} className='flex gap-2 flex-wrap' action="">
        <div className='basis-full pb-8 pt-4'>
            <DatePickerWithIcon ref={dateRef} label='Daily Game Plan Date'/>
        </div>
        
        <TimeInputWithIcon ref={timeRef} label="Game Start Time for Slot" />
        <div className='flex flex-col gap-2 justify-end'>
            <Button type="submit" disabled={isLoading}>
                <LoadingSwap isLoading={isLoading} className='flex gap-2 items-center'>
                    <PlusIcon /> Create Game Slot
                </LoadingSwap>
            </Button>
        </div>
        
        <div className='w-full pb-8 pt-4 mt-2'>
            <div className='flex w-full flex-col gap-2 mb-2'>
                <Label htmlFor='game-id' className='px-1'>
                    Select Game
                </Label>
            </div>
            <RadioGroup defaultValue="1" className="w-full md:grid-cols-2 gap-x-8 gap-y-4" aria-label="Select a game">
                    {
                        games.map((game) => (
                            <FieldLabel className={game.abbrev.toLowerCase()} key={game.id} htmlFor={game.abbrev}>
                                <Field orientation="horizontal">
                                    <FieldContent>
                                        <FieldTitle>{game.abbrev}</FieldTitle>
                                        <FieldDescription>
                                            {game.name}
                                        </FieldDescription>
                                    </FieldContent>
                                    <RadioGroupItem value={game.id.toString()} id={game.abbrev} ref={gameRef} />
                                </Field>
                            </FieldLabel>
                        ))
                    }
                </RadioGroup>
        </div>        
    </form>
}
