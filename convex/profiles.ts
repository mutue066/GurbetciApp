import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

/**
 * Profil des aktuellen Users abrufen oder erstellen
 */
export const getOrCreateProfile = mutation({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Nicht authentifiziert");
    }

    // Prüfe ob Profil bereits existiert
    const existing = await ctx.db
      .query("profiles")
      .withIndex("by_token", (q) =>
        q.eq("tokenIdentifier", identity.tokenIdentifier)
      )
      .first();

    if (existing) {
      return existing._id;
    }

    // Neues Profil erstellen
    const profileId = await ctx.db.insert("profiles", {
      tokenIdentifier: identity.tokenIdentifier,
      email: identity.email ?? undefined,
      displayName: identity.name ?? identity.email ?? "Anonym",
      trustScore: 0,
      reportsCount: 0,
      isBanned: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });

    return profileId;
  },
});

/**
 * Aktuelles Profil abrufen
 */
export const getMyProfile = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return null;
    }

    return await ctx.db
      .query("profiles")
      .withIndex("by_token", (q) =>
        q.eq("tokenIdentifier", identity.tokenIdentifier)
      )
      .first();
  },
});

/**
 * Profil aktualisieren (Display Name)
 */
export const updateProfile = mutation({
  args: {
    displayName: v.string(),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Nicht authentifiziert");
    }

    const profile = await ctx.db
      .query("profiles")
      .withIndex("by_token", (q) =>
        q.eq("tokenIdentifier", identity.tokenIdentifier)
      )
      .first();

    if (!profile) {
      throw new Error("Profil nicht gefunden");
    }

    await ctx.db.patch(profile._id, {
      displayName: args.displayName,
      updatedAt: Date.now(),
    });
  },
});
