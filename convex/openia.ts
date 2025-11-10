"use node"
import { v } from "convex/values";
import { action } from "./_generated/server";
import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export const generarAudioAction = action({
  args: { input: v.string(), voice: v.string() },
  handler: async (_, { input, voice }) => {
    const mp3 = await openai.audio.speech.create({
  model: "gpt-4o-mini-tts",
  voice,    
  input,
});

  const arrayBuffer = await mp3.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");

    return base64; // 👈 Devuelve string seguro para frontend
  },
});

export const generateThumbnailAction = action({
  args: { prompt: v.string() },
  handler: async (_, { prompt }) => {
    const response = await openai.images.generate({
      model: 'dall-e-3',
      prompt,
      size: '1024x1024',
      quality: 'standard',
      n: 1
    });
    
    const url = response.data[0]?.url;
    
    if (!url) {
      throw new Error('Error al generar la imagen: URL no disponible');
    }

    try {
      const imageResponse = await fetch(url);
      
      if (!imageResponse.ok) {
        throw new Error(`Error al descargar la imagen: ${imageResponse.status}`);
      }
      
      const buffer = await imageResponse.arrayBuffer();
      return buffer;
    } catch (error) {
      throw new Error(`Error al procesar la imagen: ${error instanceof Error ? error.message : 'Error desconocido'}`);
    }
  }
});
