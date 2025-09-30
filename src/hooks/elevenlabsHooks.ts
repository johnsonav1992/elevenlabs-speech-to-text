import { ElevenLabsClient} from "@elevenlabs/elevenlabs-js";
import { useState } from "react";


export const useElevenlabsClient = () => {
    return new ElevenLabsClient({
        apiKey: import.meta.env.VITE_ELEVENLABS_API_KEY
    });
}

export const useElevenLabsTextToSpeech = () => {
    const client = useElevenlabsClient();

    const [ audio, setAudio ] = useState<ReadableStream<Uint8Array<ArrayBufferLike>> | null>(null);
    const [ isGenerating, setIsGenerating ] = useState(false);

    const generateSpeech = async (text: string, voiceId: string) => {
        setIsGenerating(true);
        const audio = await client.textToSpeech.convert(voiceId, {
            text,
            modelId: 'eleven_multilingual_v2',
            outputFormat: 'mp3_44100_128'
        });

        setAudio(audio);
        setIsGenerating(false);

        return audio;
    }

    const playCurrentAudio = async () => {
        if (!audio) return;

        const reader = audio.getReader();
        const chunks: Uint8Array[] = [];

        while (true) {
            const { done, value } = await reader.read();

            if (done) break;
            
            chunks.push(value);
        }

        const audioBlob = new Blob(chunks, { type: 'audio/mpeg' });
        const audioUrl = URL.createObjectURL(audioBlob);
        const playableAudio = new Audio(audioUrl);

        await playableAudio.play();
    }

    return { generateSpeech, playCurrentAudio, isGenerating };
}