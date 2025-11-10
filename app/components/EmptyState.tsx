import { EmptyStateProps } from "@/types"
import Image from "next/image"

const EmptyState = ({ title,
    buttonLink,
    buttonText }: EmptyStateProps) => {
    return (
        <div className='flex-center size-full flex-col gap-3'>
            <Image src={'/icons/emptyState.svg'} alt="vacío" width={250} height={250} />
            <div className="flex-center w-full max-w-[254px] flex-col gap-3">
                <h1 className="text-white-1 text-16 text-center font-medium">{title}</h1>
            </div>
        </div>
    )
}

export default EmptyState