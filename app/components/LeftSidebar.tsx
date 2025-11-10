"use client"

import { sidebarLinks } from "@/constants"
import { cn } from "@/lib/utils"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"

const LeftSidebar = () => {
    const pathname = usePathname()
    const rutaActual = useRouter()

    return (
        <section className='left_sidebar'>
            <nav className="flex flex-col gap-6">
                <Link href="/" className="flex items-center gap-1 pb-10 max-lg:justify-centers cursor-pointer ">
                    <Image src={'/icons/logo.svg'} alt="Logo-web" width={23} height={27} />
                    <h1 className="text-24 font-extrabold text-white max-lg:hidden">Inicio</h1>
                </Link>

                {sidebarLinks.map(({ ruta, texto, imgURL }) => {
                    const isActive = pathname === ruta || pathname.startsWith(`${ruta}/`); // Lógica para determinar si el enlace está activo
                    return <Link key={texto} href={ruta} className={cn("flex gap-3 py-4 max-lg:px-4 justify-center lg:justify-start items-center", {
                        'bg-nav-focus border-r-4 border-orange-1': isActive,
                    })}>
                        <Image src={imgURL} alt={texto} width={24} height={24} />
                        <p>{texto}</p>
                    </Link>
                })
                }
            </nav>
        </section>
    )
}

export default LeftSidebar