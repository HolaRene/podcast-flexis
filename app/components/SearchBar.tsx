"use client"

import Image from "next/image"
import { Input } from "./ui/input"
import { useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"
import { useDebounce } from "@/lib/useDebounce"

const SearchBar = () => {
    const [busqueda, setBusqueda] = useState('')
    const ruta = useRouter()
    const pathname = usePathname()

    const valorTiempo = useDebounce(busqueda, 500)

    useEffect(() => {
        if (busqueda) {
            ruta.push(`/descubre?busqueda=${busqueda}`)
        } else if (!busqueda && pathname === '/descubre') {
            ruta.push('/descubre')
        }
    }, [pathname, ruta, valorTiempo])

    return (
        <div className='relative mt-8 block'>
            <Input className="input-class py-6 pl-12 focus-visible:ring-offset-orange-1" placeholder="Buscar Podcasts flexis" value={busqueda} onChange={(e) => setBusqueda(e.target.value)}
                onLoad={() => setBusqueda('')} />
            <Image src={'icons/search.svg'} alt="busqueda" height={20} width={20} className="absolute left-4 top-3.5" />
        </div>
    )
}

export default SearchBar