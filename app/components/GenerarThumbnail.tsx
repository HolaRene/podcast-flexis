import { useRef, useState } from "react"
import { Button } from "./ui/button"
import { cn } from "@/lib/utils"
import { Textarea } from "./ui/textarea"
import { Label } from "./ui/label"
import { Loader } from "lucide-react"
import { GenerateThumbnailProps } from '../../types/index'
import Image from "next/image"
import { toast } from "sonner"
import { useAction, useMutation } from "convex/react"
import { useUploadFiles } from "@xixixao/uploadstuff/react"
import { api } from "@/convex/_generated/api"
import { Input } from "./ui/input"
import { v4 as uuidv4 } from 'uuid'

const GenerarThumbnail = ({ setImage, setImageStorageId, image, imagePrompt, setImagePrompt }: GenerateThumbnailProps) => {
    const [isAIThumbnail, setIsAIThumbnail] = useState(false)
    const [isImageLoading, setIsImageLoading] = useState(false)

    // mutación para generar la URL de subida
    const generarSubidaUrl = useMutation(api.archivos.generateUploadUrl)
    // mutación para el manejo del thumbnail
    const manejoGenerarThumbnail = useAction(api.openia.generateThumbnailAction)

    // comenzar a subir el audio generado
    const { startUpload } = useUploadFiles(generarSubidaUrl)

    // función para generar img
    const generarImg = async () => {
        try {
            const response = await manejoGenerarThumbnail({ prompt: imagePrompt })
            const blob = new Blob([response], { type: 'image/png' })
            manejoImage(blob, `miniatura-${uuidv4()}.png`)

        } catch (error) {
            console.log('error en generar las img -36', error)
            toast('Error en generar la miniatura')
        }
    }
    // función para subir img
    const subirImg = async (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault()

        try {
            const files = e.target.files
            if (!files) return
            const file = files[0];
            const blob = await file.arrayBuffer()
                .then((ab) => new Blob([ab]))
            await manejoImage(blob, file.name)
        } catch (error) {
            console.log(error)
            toast('Error al subir la img a convex')
        }
    }
    // función para obtener la URL del audio subido
    const getImageURL = useMutation(api.podcasts.getURL)
    // función de manejo
    const manejoImage = async (blob: Blob, fileName: string) => {
        setIsImageLoading(true)
        setImage('')
        try {
            const file = new File([blob], fileName, { type: 'image/png' });
            // iniciar la subida del archivo
            const uploadResults = await startUpload([file]);
            const storageId = (uploadResults[0].response as any).storageId;

            setImageStorageId(storageId);

            // obtener la URL del archivo subido
            const imgUrl = await getImageURL({ storageId });
            setImage(imgUrl!)
            setIsImageLoading(false)
            toast('Se ha generado el img de miniatura')
        } catch (error) {
            toast('Error en el manejo del img')
            setIsImageLoading(false)
            console.log(error)
        }
    }

    const imageRef = useRef<HTMLInputElement | null>(null);
    return (
        <>
            <div className="generate_thumbnail">
                <Button className={cn('', { 'bg-black-6': isAIThumbnail })} onClick={() => setIsAIThumbnail(true)} variant={"plan"} type="submit">Usar IA para generar una miniatura</Button>
                <Button className={cn('', { 'bg-black-6': !isAIThumbnail })} onClick={() => setIsAIThumbnail(false)} variant={"plan"} type="submit">Subir una img personalizada</Button>
            </div>
            {
                isAIThumbnail ? (
                    <div className="mt-5 flex flex-col gap-5">
                        <div className="flex flex-col gap-2.5">
                            <Label className="text-16 font-bold text-white-1 ">Generar miniatura con IA</Label>
                            <Textarea className="input-class font-light focus-visible:ring-offset-orange-1" placeholder="Pon el prompt para generar la img" rows={5} value={imagePrompt} onChange={(e) => setImagePrompt(e.target.value)} />
                        </div>
                        <div className=" w-full max-w-[200px]">
                            <Button type="submit" className="text-16  bg-orange-1 py-4 font-bold text-white-1" onClick={generarImg}>
                                {
                                    isImageLoading ? (
                                        <>
                                            Generando miniatura...
                                            <Loader size={20} className="animate-spin ml-2" />
                                        </>
                                    ) : (
                                        'Generar Miniatura')
                                }
                            </Button>
                        </div>
                    </div>
                ) : (
                    <div className="image_div" onClick={() => imageRef?.current?.click()} >
                        <Input type="file" className="hidden" ref={imageRef} onChange={(e) => subirImg(e)} />
                        {
                            !isImageLoading ? (
                                <Image src={'/icons/upload-image.svg'} width={40} height={40} alt="Subir img" />
                            ) : (
                                <div className="text-16 flex flex-center font-medium text-white-1">
                                    Subiendo Img...
                                    <Loader size={20} className="animate-spin ml-2" />
                                </div>
                            )
                        }
                        <div className="flex flex-col items-center gap-1">
                            <h2 className="text-12 font-bold text-orange-1">
                                Click para subir
                            </h2>
                            <p className="text-12 font-normal text-gray-1">SVG, PNG, JPG, or GIF (max, 1080x1080px)</p>
                        </div>
                    </div>
                )
            }
            {
                image && (
                    <div className="flex-center w-full">
                        <Image src={image} alt="imgTHum" width={200} height={200} className="mt-5" />
                    </div>
                )
            }
        </>
    )
}

export default GenerarThumbnail