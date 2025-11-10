import { PodcastCardProps } from "@/types"
import Image from "next/image"
import { useRouter } from "next/navigation"

const PodacastCard = ({ description, imgUrl, title, podcastId }: PodcastCardProps) => {
    const ruta = useRouter()
    // obtener el podcast 

    // función para manejar las vistas del podcast
    const manejoVistas = () => {
        ruta.push(`/podcast/${podcastId}`, { scroll: true })
    }
    return (
        <div className='cursor-pointer' onClick={manejoVistas}>
            <figure className="flex flex-col gap-2">
                <Image src={imgUrl} alt={title} width={174} height={174} className="aspect-square h-fit  w-full rounded-xl 2xl:size-[200px]" />
                <div className="flex flex-col">
                    <h1 className="text-16 font-bold text-white-1 trunkate">{title}</h1>
                    <h2 className="text-12 font-normal capitalize text-white-4 trunkate">{description}</h2>
                </div>
            </figure>
        </div>
    )
}

export default PodacastCard