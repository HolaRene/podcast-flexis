import { ConvexError, v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const getURL = mutation({
    args:{
        storageId: v.id("_storage"),
            },
            handler: async(ctx, {storageId})=>{
        return await ctx.storage.getUrl(storageId);
            }
})

export const crearPodcast = mutation({
    args:{
        podcastTitle: v.string(), // Corregido: podcasTitle → podcastTitle
    podcastDescription: v.string(),
    audioUrl: v.optional(v.string()), // Cambiado a opcional
    imageUrl: v.optional(v.string()), // Cambiado a opcional
    voiceType: v.string(),
    imagePrompt: v.string(), // Corregido: imgPromt → imagePrompt
    voicePrompt: v.string(), // Corregido: voicePromt → voicePrompt
    views: v.number(),
    audioDuration: v.number(),
    audioStorageId: v.optional(v.id('_storage')), // Opcional para coincidir con esquema
    imageStorageId: v.optional(v.id('_storage')), 
    },
    handler:async(ctx, args)=>{
        const identity = await ctx.auth.getUserIdentity()

        if(!identity) throw new ConvexError('No Autenticado')
        
        const user = await ctx.db.query('users').filter((q) => q.eq(q.field('email'), identity.email)).collect()
        if(user.length === 0) throw new ConvexError('Usuario no encontrado')
        
        const podcast = await ctx.db.insert('podcasts', {
          ...args,
          users:user[0]._id,
          author:user[0].name,
          authorId:user[0].clerkId,
          authorImageUrl:user[0].imageUrl      
        })
        return podcast
    }
})

export const getTrendingPodcast = query({
    handler:async(ctx)=>{
        const podcasts = await ctx.db.query('podcasts').collect()
        return podcasts
    }
})
export const getPodcastById = query({
    args: {podcastId:v.id('podcasts')},
    handler:async(ctx, args)=>{
        return await ctx.db.get(args.podcastId)
        
    }
})
// this query will get all the podcasts based on the voiceType of the podcast , which we are showing in the Similar Podcasts section.
export const getPodcastByVoiceType = query({
  args: {
    podcastId: v.id("podcasts"),
  },
  handler: async (ctx, args) => {
    const podcast = await ctx.db.get(args.podcastId);

    return await ctx.db
      .query("podcasts")
      .filter((q) =>
        q.and(
          q.eq(q.field("voiceType"), podcast?.voiceType),
          q.neq(q.field("_id"), args.podcastId)
        )
      )
      .collect();
  },
});
// this query will get all the podcasts.
export const getAllPodcasts = query({
  handler: async (ctx) => {
    return await ctx.db.query("podcasts").order("desc").collect();
  },
});
// this query will get the podcast by the authorId.
export const getPodcastByAuthorId = query({
  args: {
    authorId: v.string(),
  },
  handler: async (ctx, args) => {
    const podcasts = await ctx.db
      .query("podcasts")
      .filter((q) => q.eq(q.field("authorId"), args.authorId))
      .collect();

    const totalListeners = podcasts.reduce(
      (sum, podcast) => sum + podcast.views,
      0
    );

    return { podcasts, listeners: totalListeners };
  },
});
// this query will get the podcast by the search query.
export const getPodcastBySearch = query({
  args: {
    search: v.string(),
  },
  handler: async (ctx, args) => {
    if (args.search === "") {
      return await ctx.db.query("podcasts").order("desc").collect();
    }

    // Intentar búsqueda por autor primero
    const authorSearch = await ctx.db
      .query("podcasts")
      .withSearchIndex("search_author", (q) => q.search("author", args.search))
      .take(10);

    if (authorSearch.length > 0) {
      return authorSearch;
    }

    // Intentar búsqueda por título
    const titleSearch = await ctx.db
      .query("podcasts")
      .withSearchIndex("search_title", (q) => q.search("podcastTitle", args.search))
      .take(10);

    if (titleSearch.length > 0) {
      return titleSearch;
    }

    // Finalmente, búsqueda por descripción
    return await ctx.db
      .query("podcasts")
      .withSearchIndex("search_body", (q) => q.search("podcastDescription", args.search))
      .take(10);
  },
});
// this mutation will update the views of the podcast.
export const updatePodcastViews = mutation({
  args: {
    podcastId: v.id("podcasts"),
  },
  handler: async (ctx, args) => {
    const podcast = await ctx.db.get(args.podcastId);

    if (!podcast) {
      throw new ConvexError("Podcast not found");
    }

    return await ctx.db.patch(args.podcastId, {
      views: podcast.views + 1,
    });
  },
});
// this mutation will delete the podcast.
export const deletePodcast = mutation({
  args: {
    podcastId: v.id("podcasts"),
    imageStorageId: v.id("_storage"),
    audioStorageId: v.id("_storage"),
  },
  handler: async (ctx, args) => {
    const podcast = await ctx.db.get(args.podcastId);

    if (!podcast) {
      throw new ConvexError("Podcast not found");
    }

    await ctx.storage.delete(args.imageStorageId);
    await ctx.storage.delete(args.audioStorageId);
    return await ctx.db.delete(args.podcastId);
  },
});