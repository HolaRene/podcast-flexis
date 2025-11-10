"use node";

import { v } from "convex/values";
import { action } from "./_generated/server";
import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";

const elevenlabs = new ElevenLabsClient({
  apiKey: process.env.ELEVENLABS_API_KEY!,
});

export const generarAudioAction = action({
  args: { input: v.string(), voice: v.string() },
  handler: async (_, { input, voice }) => {
    try {
     const audio = await elevenlabs.textToSpeech.convert('JBFqnCBsd6RMkjVDRZzb', {
  text: 'The first move is what sets everything in motion.',
  modelId: 'eleven_multilingual_v2',
  outputFormat: 'mp3_44100_128',
});


      // Convertir ReadableStream a Buffer
      const reader = audio.getReader();
      const chunks: Uint8Array[] = [];
      let done = false;

      while (!done) {
        const { value, done: streamDone } = await reader.read();
        if (value) chunks.push(value);
        done = streamDone;
      }

      const buffer = Buffer.concat(chunks.map(c => Buffer.from(c)));
      return buffer;
    } catch (error) {
      console.error("Error generando audio con ElevenLabs:", error);
      throw new Error("No se pudo generar el audio");
    }
  },
});
