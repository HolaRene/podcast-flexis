"use client"
import EmptyState from "@/app/components/EmptyState"
import PodacastCard from "@/app/components/PodacastCard"
import PodcastDetailPlayer from "@/app/components/PodcastDetailPlayer"
import SpinnerLoader from "@/app/components/SpinnerLoader"
import { api } from "@/convex/_generated/api"
import { Id } from "@/convex/_generated/dataModel"
import { useUser } from "@clerk/nextjs"
import { useQuery } from "convex/react"
import Image from "next/image"

const PagePodcastId = ({ params }: { params: { podcastId: Id<'podcasts'> } }) => {
    const podcastData = useQuery(api.podcasts.getPodcastById, { podcastId: params.podcastId })
    const { user } = useUser()

    const podcastSimilares = useQuery(api.podcasts.getPodcastByVoiceType, { podcastId: params.podcastId })

    const isOwner = user?.id === podcastData?.authorId



    if (!podcastSimilares || !podcastData) return <SpinnerLoader />

    return (
        <section className="flex w-full flex-col">
            <header className="mt-9 flex items-center justify-between">
                <h1 className="text-20 font-bold text-white-1">Hola</h1>
                <figure className="flex gap-3">
                    <Image alt='logo-microphone' src={'/icons/headphone.svg'} height={24} width={24} />
                    <h2 className="text-16 font-bold text-white-1">{podcastData?.views}</h2>
                </figure>
            </header>
            <PodcastDetailPlayer isOwner={isOwner} {...podcastData} podcastId={podcastData._id} />
            <p className="text-white-2 text-16 pb-8 pt-[45px] font-medium max-md:text-center">{podcastData?.podcastDescription}</p>

            <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-4">
                    <h1 className="text-18 font-bold text-white-1">Transcripción</h1>
                    <p className="text-16 font-bold text-white-2">{podcastData?.voicePrompt}</p>
                </div>
                <div className="flex flex-col gap-4">
                    <h1 className="text-18 font-bold text-white-1">Indicación de miniatura</h1>
                    <p className="text-16 font-bold text-white-2">{podcastData?.imagePrompt}</p>
                </div>
            </div>
            <section className="mt-8 flex flex-col gap-5">
                <h1 className="text-20 font-bold text-white-1">Podcasts similares</h1>
                {podcastSimilares && podcastSimilares.length > 0 ? (
                    <div className="podcast_grid">
                        {podcastSimilares?.map(({ podcastDescription, _id, imageUrl, podcastTitle }) => (
                            <PodacastCard key={_id} imgUrl={imageUrl!}
                                description={podcastDescription}
                                title={podcastTitle}
                                podcastId={_id} />
                        ))}
                    </div>
                ) : (
                    <div>
                        <EmptyState
                            title="No hay podcasts similares"
                            buttonLink='/descubre'
                            buttonText='Descubre más podcasts'
                        />
                    </div>
                )}
            </section>
        </section>
    )
}

export default PagePodcastId