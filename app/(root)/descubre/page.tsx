"use client"
import EmptyState from "@/app/components/EmptyState"
import PodacastCard from "@/app/components/PodacastCard"
import SearchBar from "@/app/components/SearchBar"
import SpinnerLoader from "@/app/components/SpinnerLoader"
import { api } from "@/convex/_generated/api"
import { useQuery } from "convex/react"

const Discover = ({ searchParams: { busqueda } }: { searchParams: { busqueda?: string } }) => {
    const search = busqueda || ''
    const podcastData = useQuery(api.podcasts.getPodcastBySearch, {
        search
    })
    return (
        <div className='flex flex-col gap-5'>
            {/* Barra de búsqueda */}
            <SearchBar />
            <div className='flex flex-col gap-5'>
                <h1 className="text-20 font-bold text-white-1">
                    {!busqueda ? 'Descubre Podcasts' : 'Resusltado de la busqueda de: '}
                    {busqueda && <span className="text-white-2">{busqueda}</span>}
                </h1>
                {
                    podcastData ? (<>
                        {podcastData.length > 0 ? (<div className="podcast_grid">
                            {podcastData?.map(({ podcastDescription, _id, imageUrl, podcastTitle }) => (
                                <PodacastCard key={_id} imgUrl={imageUrl!}
                                    description={podcastDescription}
                                    title={podcastTitle}
                                    podcastId={_id} />
                            ))}
                        </div>) : (<EmptyState title="No hay resultado a la busqueda" />)}
                    </>) : <SpinnerLoader />
                }
            </div>
        </div>
    )
}

export default Discover