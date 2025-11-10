import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    // Tablas aquí...
    podcasts: defineTable({
  // Campos requeridos y opcionales
  audioStorageId: v.optional(v.id("_storage")), // ID opcional de audio en storage
  imageStorageId: v.optional(v.id("_storage")), // ID opcional de imagen en storage
  users: v.id("users"), // Relación con tabla users
  podcastTitle: v.string(),
  podcastDescription: v.string(),
  audioUrl: v.optional(v.string()), // URL opcional del audio
  imageUrl: v.optional(v.string()), // URL opcional de la imagen
  author: v.string(),
  authorId: v.string(),
  authorImageUrl: v.string(),
  voicePrompt: v.string(), // Prompt usado para generar voz
  imagePrompt: v.string(), // Prompt usado para generar imagen
  voiceType: v.string(), // Tipo de voz usado
  audioDuration: v.number(), // Duración en segundos
  views: v.number(), // Contador de visitas
})
// Índices de búsqueda
.searchIndex("search_author", { searchField: "author" })
.searchIndex("search_title", { searchField: "podcastTitle" })
.searchIndex("search_body", { searchField: "podcastDescription" }),
    users: defineTable({
    name: v.string(),
    email: v.string(),
    imageUrl: v.string(), // URL de avatar/foto
    clerkId: v.string(), // ID de usuario en Clerk (autenticación)
    })
})