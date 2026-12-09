import { Badge } from "@/components/ui/badge"

export default function GameBadge({ gameAbbrev }: { gameAbbrev: string }) {
    const gameThemes = {
        TNLR: {
            bg: 'bg-taupe-50',
            text: 'text-taupe-700',
            darkBg: 'dark:bg-taupe-700',
            darkText: 'dark:text-taupe-100',
        },
        CC: {
            bg: 'bg-purple-50',
            text: 'text-purple-700',
            darkBg: 'dark:bg-purple-950',
            darkText: 'dark:text-purple-300',
        },
        PB: {
            bg: 'bg-olive-50',
            text: 'text-olive-700',
            darkBg: 'dark:bg-olive-50',
            darkText: 'dark:text-olive-500',
        },
        PG: {
            bg: 'bg-red-50',
            text: 'text-red-700',
            darkBg: 'dark:bg-yellow-300',
            darkText: 'dark:text-red-700',
        },
        RU: {
            bg: 'bg-emerald-50',
            text: 'text-emerald-700',
            darkBg: 'dark:bg-emerald-950',
            darkText: 'dark:text-emerald-300',
        },
        TH: {
            bg: 'bg-slate-50',
            text: 'text-slate-700',
            darkBg: 'dark:bg-slate-300',
            darkText: 'dark:text-zinc-700',
        }
    }

    const theme = gameThemes[gameAbbrev as keyof typeof gameThemes]


    return (
        <Badge className={`${theme.bg} ${theme.text} ${theme.darkBg} ${theme.darkText} font-bold`}>
            {gameAbbrev}
        </Badge>
    )
}

