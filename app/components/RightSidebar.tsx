"use client"

import { SignedIn, UserButton, useUser } from "@clerk/nextjs"
import Image from "next/image"
import Link from "next/link"
import Header from "./Header"
import Carusel from "./Carusel"
import { useQuery } from "convex/react"
import { api } from "@/convex/_generated/api"
import { useRouter } from "next/navigation"
import SpinnerLoader from "./SpinnerLoader"
import { cn } from "@/lib/utils"
import { useAudio } from "../providers/AudioProviders"


const RightSidebar = () => {
    // ruteo de next
    const ruta = useRouter()
    // usuario de clerk
    const { user } = useUser()
    // top de podcasts por conteo
    const topPodcastsConteo = useQuery(api.users.getTopUserByPodcastCount)
    const { audio } = useAudio()
    // carga 
    if (!topPodcastsConteo) return <SpinnerLoader />


    return (
        <section className={cn('right_sidebar h-[calc(100vh-5px)]', {
            "h-[calc(100vh-140px)]": audio?.audioUrl,
        })}>
            <SignedIn>
                <Link href={`/profile/${user?.id}`} className="flex items-center pb-12 gap-2">
                    <UserButton />
                    <div className="flex w-full items-center justify-between">
                        <h1 className="text-16 truncate font-semibold text-white-1">{user?.firstName} {user?.lastName}</h1>
                        <Image src={'/icons/right-arrow.svg'}
                            alt="flecha"
                            width={24}
                            height={24}
                        />
                    </div>
                </Link>
            </SignedIn>
            <section>
                <Header headerTitle={'Tus favoritos'} />
                <Carusel fansLikeDetail={topPodcastsConteo!} />
            </section>
            <section className="flex flex-col gap-8 pt-12">
                <Header headerTitle="Top de podcasts" />
                <div className="flex flex-col gap-5">
                    {
                        topPodcastsConteo?.slice(0, 4).map((podcast) => (
                            <div key={podcast._id} className="cursor-pointer flex justify-between" onClick={() => ruta.push(`/profile/${podcast.clerkId}`)}>
                                <figure className="flex items-center gap-2">
                                    <Image alt={podcast.name} src={podcast.imageUrl} width={44} height={44} className="aspect-square rounded-lg" />
                                    <h1 className="text-12 font-semibold text-white-1">{podcast.name}</h1>
                                </figure>
                                <div className="flex items-center">
                                    <p className="font-normal text-12 text-white-2">{podcast.totalPodcasts} Podcast</p>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </section>
        </section>
    )
}

export default RightSidebar