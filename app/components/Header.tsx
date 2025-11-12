import { cn } from "@/lib/utils"
import Link from "next/link"

const Header = ({ headerTitle, headerClassName }: { headerTitle?: string, headerClassName?: string }) => {
    return (
        <header className="flex items-center justify-between">
            {
                headerTitle ? (
                    <h1 className={cn('text-18 font-bold text-white-1', headerClassName)}>{headerTitle}</h1>
                ) : <div />
            }
            <Link href={'/descubre'} className="text-16 font-semibold text-orange-1">Ver todos</Link>
        </header>
    )
}

export default Header