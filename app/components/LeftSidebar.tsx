"use client"

import { sidebarLinks } from "@/constants"
import { cn } from "@/lib/utils"
import { SignedIn, SignedOut, useClerk } from "@clerk/nextjs"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "./ui/button"
import { useAudio } from "../providers/AudioProviders"

const LeftSidebar = () => {
    const pathname = usePathname()
    const rutaActual = useRouter()

    const { signOut } = useClerk()

    const { audio } = useAudio();

    return (
        <section className={cn("left_sidebar h-[calc(100vh-5px)]", {
            "h-[calc(100vh-140px)]": audio?.audioUrl,
        })}>
            <nav className="flex flex-col gap-6">
                <Link href="/" className="flex items-center grebg-green-400 pb-10 max-lg:justify-centers cursor-pointer ">
                    <Image src={'/icons/logo.svg'} alt="Logo-web" width={23} height={27} />
                    <h1 className="text-24 font-extrabold text-white max-lg:hidden">Inicio</h1>
                </Link>

                {sidebarLinks.map(({ ruta, texto, imgURL }) => {
                    const isActive = pathname === ruta || pathname.startsWith(`${ruta}/`); // Lógica para determinar si el enlace está activo
                    return <Link key={texto} href={ruta} className={cn("flex gap-3 py-4 max-lg:px-4 justify-center lg:justify-start items-center", {
                        'bg-nav-focus border-r-4 border-grebg-green-400': isActive,
                    })}>
                        <Image src={imgURL} alt={texto} width={24} height={24} />
                        <p>{texto}</p>
                    </Link>
                })
                }
            </nav>
            <SignedOut>
                <div className="flex-center w-full pb-14 max-lg:px-4 lg:pr-8">
                    <Button className="text-16 w-full bg-green-400 font-extrabold">
                        <Link href={'/sign-in'}>Sign -in</Link>
                    </Button>
                </div>
            </SignedOut>
            <SignedIn>
                <div className="flex-center w-full pb-14 max-lg:px-4 lg:pr-8">
                    <Button className="text-16 w-full bg-green-400 font-extrabold" onClick={() => signOut(() => rutaActual.push('/'))}>
                        Salir
                    </Button>
                </div>
            </SignedIn>
        </section>
    )
}

export default LeftSidebar