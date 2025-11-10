"use client"
import { GeneratePodcastProps } from "@/types"
import { Label } from "./ui/label"
import { Textarea } from "./ui/textarea"
import { Button } from "./ui/button"
import { Loader } from "lucide-react"
import { useState } from "react"
import { useAction, useMutation } from "convex/react"
import { api } from "@/convex/_generated/api"
import { v4 as uuidv4 } from 'uuid'
import { useUploadFiles } from "@xixixao/uploadstuff/react"
import { toast } from "sonner"

const useGenerarPodcast = (props: GeneratePodcastProps) => {

    // lógica personalizada para generar podcast puede ir aquí
    const [isGenerating, setIsGenerating] = useState(false);
    // mutación para generar la URL de subida
    const generarSubidaUrl = useMutation(api.archivos.generateUploadUrl)

    // comenzar a subir el audio generado
    const { startUpload } = useUploadFiles(generarSubidaUrl)

    // función para llamar a la API de generación de podcast
    const getPodcastAudio = useAction(api.openia.generarAudioAction)
    // función para obtener la URL del audio subido
    const getAudioURL = useMutation(api.podcasts.getURL)

    const generarPodcast = async () => {
        setIsGenerating(true);
        props.setAudio('');

        if (!props.voicePrompt) {
            toast('Pon el prompt para generar el podcast');
            return setIsGenerating(false);
        }

        if (!props.voiceType) {
            toast('Selecciona un tipo de voz');
            return setIsGenerating(false);
        }

        try {
            // Llamada al action que devuelve base64
            const base64 = await getPodcastAudio({
                voice: props.voiceType,
                input: props.voicePrompt,
            });

            // Convertir base64 a Uint8Array
            const audioBytes = Uint8Array.from(atob(base64), c => c.charCodeAt(0));

            // Crear Blob y archivo para subir
            const audioBlob = new Blob([audioBytes], { type: 'audio/mpeg' });
            const fileName = `podcast_${uuidv4()}.mp3`;
            const file = new File([audioBlob], fileName, { type: 'audio/mpeg' });

            const uploadResults = await startUpload([file]);
            const storageId = (uploadResults[0].response as any).storageId;

            props.setAudioStorageId(storageId);

            const audioUrl = await getAudioURL({ storageId });
            props.setAudio(audioUrl!);

            setIsGenerating(false);
            toast('Se ha generado el podcast correctamente');

        } catch (error) {
            console.log("Error al generar el podcast:", error);
            setIsGenerating(false);
            toast('No se pudo generar el podcast');
        }
    };

    return { isGenerating, generarPodcast }
}

const GenerarPodcast = (props: GeneratePodcastProps) => {
    // usar el hook personalizado
    const { isGenerating, generarPodcast } = useGenerarPodcast(props);



    return (
        <div className=''>
            <div className="flex flex-col gap-2.5">
                <Label className="text-16 font-bold text-white-1 ">Generar el audio con IA</Label>
                <Textarea className="input-class font-light focus-visible:ring-offset-orange-1" placeholder="Pon el prompt para generar el audio para podcast" rows={5} value={props.voicePrompt} onChange={(e) => props.setVoicePrompt(e.target.value)} />
            </div>
            <div className="mt-4 w-full max-w-[200px]">
                <Button type="submit" className="text-16  bg-orange-1 py-4 font-bold text-white-1" onClick={generarPodcast}>
                    {
                        isGenerating ? (
                            <>
                                Generando...
                                <Loader size={20} className="animate-spin ml-2" />
                            </>
                        ) : (
                            'Generar podcast')
                    }
                </Button>
            </div>
            {
                props.audio && (
                    <audio src={props.audio} autoPlay controls className="mt-6" onLoadedMetadata={(e) => props.setAudioDuration(e.currentTarget.duration)} />
                )
            }
        </div>
    )
}

export default GenerarPodcast