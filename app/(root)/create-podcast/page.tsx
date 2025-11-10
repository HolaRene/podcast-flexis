"use client"

import GenerarPodcast from "@/app/components/GenerarPodcast"
import GenerarThumbnail from "@/app/components/GenerarThumbnail"
import { Button } from "@/app/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/app/components/ui/form"
import { Input } from "@/app/components/ui/input"
import { Label } from "@/app/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/components/ui/select"
import { Textarea } from "@/app/components/ui/textarea"
import { api } from "@/convex/_generated/api"
import { Id } from "@/convex/_generated/dataModel"
import { cn } from "@/lib/utils"
import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation } from "convex/react"
import { Loader } from "lucide-react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"


const vocesCategorias = ["alloy", "shimmer", "nova", "echo", "fable", "onyx"];

const formSchema = z.object({
    podcastTitle: z.string().min(2, {
        message: "podcast must be at least 2 characters."
    }),
    podcastDescription: z.string().min(2, {
        message: "podcast must be at least 2 characters.",
    }),
})

const CrearPodcastPage = () => {

    const routa = useRouter()

    const [voiceType, setVoiceType] = useState<string | null>(null);
    const [voicePromt, setVoicePromt] = useState('')

    // cargando estado de envio
    const [isSubmitting, setIsSubmitting] = useState(false)

    // estado de imgen generada
    const [imgPromt, setImgPromt] = useState('')
    // imagen en el archivo
    const [imageStorageId, setImageStorageId] = useState<Id<"_storage"> | null>(null)
    // imge url
    const [imageUrl, setImageUrl] = useState('')

    // audio en el archivo
    const [audioStorageId, setAudioStorageId] = useState<Id<"_storage"> | null>(null)
    // Dirección del audio
    const [audioUrl, setAudioUrl] = useState('')
    // Duración del audio
    const [audioDuration, setAudioDuration] = useState(0)

    // mutación de crear podcast
    const crearPodcast = useMutation(api.podcasts.crearPodcast)


    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            podcastDescription: "",
        },
    })

    // 2. Define a submit handler.
    async function onSubmit(data: z.infer<typeof formSchema>) {
        try {
            setIsSubmitting(true)
            if (!audioUrl || !imageUrl || !voiceType) {
                toast('Genera el audio y img')
                setIsSubmitting(false)
                throw new Error('Primero debes generar el audio y imagen')
            }
            const responsePodcast = await crearPodcast({
                podcastTitle: data.podcastTitle,
                podcastDescription: data.podcastDescription,
                audioUrl,
                imageUrl,
                voiceType,
                imagePrompt: imgPromt,
                voicePrompt: voicePromt,
                views: 0,
                audioDuration,
                audioStorageId: audioStorageId!,
                imageStorageId: audioStorageId!
            })
            toast('¡EL podcast se ha creado correctamente!')
            setIsSubmitting(false)
            routa.push('/')
        } catch (error) {
            console.log(error)
            toast('No se puede enviar el formulario')
            setIsSubmitting(false)
        }
    }
    return (
        <section className="mt-10 flex flex-col">
            <h1 className="text-white-1 text-20 font-bold">Crea tu podcast</h1>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="mt-12 flex w-full flex-col">
                    <div className="flex flex-col gap-[30px] border-b border-black-5">
                        <FormField
                            control={form.control}
                            name="podcastTitle"
                            render={({ field }) => (
                                <FormItem className="flex flex-col gap-2.5">
                                    <FormLabel className="text-16 font-bold text-white-1">Nombre del posdcast</FormLabel>
                                    <FormControl>
                                        <Input className="input-class focus-visible:ring-offset-orange-1" placeholder="podcast" {...field} />
                                    </FormControl>
                                    <FormMessage className="text-white-1" />
                                </FormItem>
                            )}
                        />
                        <div className="flex flex-col gap-2.5">
                            <Label className="text-16 font-bold text-white-1 ">Selecciona la voz de la IA</Label>
                            <Select onValueChange={(valor) => setVoiceType(valor)}>
                                <SelectTrigger className={cn("w-full border-none bg-black-1 text-gray-1 focus-visible:ring-offset-orange-1  ")}>
                                    <SelectValue className="placeholder:text-gray-100" placeholder="voz de IA" />
                                </SelectTrigger>
                                <SelectContent className="text-16 border-none bg-black-1 font-bold text-white-1 focus:ring-orange-1">
                                    {
                                        vocesCategorias.map((voice) => (
                                            <SelectItem key={voice} className="capitalize focus:bg-orange-1" value={voice}>
                                                {voice}
                                            </SelectItem>
                                        ))
                                    }
                                </SelectContent>
                                {
                                    voiceType && (
                                        <audio
                                            src={`/${voiceType}.mp3`} autoPlay className="hidden" />
                                    )
                                }
                            </Select>
                        </div>
                        <FormField
                            control={form.control}
                            name="podcastDescription"
                            render={({ field }) => (
                                <FormItem className="flex flex-col gap-2.5">
                                    <FormLabel className="text-16 font-bold text-white-1">Descripción del posdcast</FormLabel>
                                    <FormControl>
                                        <Textarea className="input-class  focus-visible:ring-offset-orange-1" placeholder="Este es un podcast " {...field} />
                                    </FormControl>
                                    <FormMessage className="text-white-1" />
                                </FormItem>
                            )}
                        />
                    </div>
                    <div className="pt-10 flex flex-col">
                        <GenerarPodcast
                            setAudioDuration={setAudioDuration}
                            setAudio={setAudioUrl}
                            voiceType={voiceType!}
                            setAudioStorageId={setAudioStorageId}
                            audio={audioUrl}
                            voicePrompt={voicePromt}
                            setVoicePrompt={setVoicePromt}

                        />
                        <GenerarThumbnail
                            setImage={setImageUrl}
                            setImageStorageId={setImageStorageId}
                            image={imageUrl}
                            imagePrompt={imgPromt}
                            setImagePrompt={setImgPromt}
                        />
                        <div className="mt-10 w-full">
                            <Button type="submit" className="text-16 w-full bg-orange-1 py-4 font-extrabold text-white-1 transition-all duration-500 hover:bg-black-1">
                                {
                                    isSubmitting ? (
                                        <>
                                            Enviando...
                                            <Loader size={20} className="animate-spin ml-2" />
                                        </>
                                    ) : (
                                        'Enviar y publicat podcast'
                                    )
                                }
                            </Button>
                        </div>
                    </div>
                </form>
            </Form>
        </section>
    )
}
export default CrearPodcastPage