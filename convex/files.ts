import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

/**
 * Upload-URL generieren
 * 
 * Der Client ruft diese Funktion auf, um eine temporäre Upload-URL
 * zu erhalten. Dann lädt er das Foto direkt hoch.
 */
export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Du musst eingeloggt sein um Fotos hochzuladen.");
    }

    return await ctx.storage.generateUploadUrl();
  },
});

/**
 * Foto-URL abrufen (für Anzeige)
 */
export const getUrl = query({
  args: {
    storageId: v.id("_storage"),
  },
  handler: async (ctx, args) => {
    return await ctx.storage.getUrl(args.storageId);
  },
});
