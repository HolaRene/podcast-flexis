"use client"

import Image from "next/image"
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet"
import Link from "next/link"
import { sidebarLinks } from "@/constants"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"


const MobileNav = () => {
    const pathname = usePathname()
    return (
        <section className=''>
            <Sheet>
                <SheetTrigger>
                    <Image src={'/icons/hamburger.svg'} alt="menu de mobile" width={30} height={30} className="cursor-pointer" />
                </SheetTrigger>
                <SheetContent side="left" className="bg-black-1 border-none">
                    <Link href="/" className="flex items-center pl-4 gap-1 pb-10 cursor-pointer ">
                        <Image src={'/icons/logo.svg'} alt="Logo-web" width={23} height={27} />
                        <h1 className="text-24 font-extrabold text-white-1 ml-2">Inicio</h1>
                    </Link>
                    <div className="flex flex-col justify-between h-cal(100ch-75px)] overflow-y-auto">
                        <SheetClose asChild>
                            <nav className="flex h-full flex-col gap-6 text-white-1">
                                {sidebarLinks.map(({ ruta, texto, imgURL }) => {
                                    const isActive = pathname === ruta || pathname.startsWith(`${ruta}/`); // Lógica para determinar si el enlace está activo
                                    return <SheetClose key={texto} asChild><Link key={texto} href={ruta} className={cn("flex gap-3 py-4 max-lg:px-4 justify-start  items-center", {
                                        'bg-nav-focus border-r-4 border-orange-1': isActive,
                                    })}>
                                        <Image src={imgURL} alt={texto} width={24} height={24} />
                                        <p>{texto}</p>
                                    </Link>
                                    </SheetClose>
                                })
                                }
                            </nav>
                        </SheetClose>
                    </div>
                </SheetContent>
            </Sheet>
        </section>
    )
}

export default MobileNav