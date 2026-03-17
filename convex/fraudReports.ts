import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { haversineDistance } from "./utils/geo";

// ============================================================
// CONSTANTS
// ============================================================
const MAX_REPORTS_PER_DAY = 5;
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

// ============================================================
// MUTATIONS
// ============================================================

/**
 * Neue Betrugs-Meldung erstellen
 */
export const create = mutation({
  args: {
    category: v.union(
      v.literal("restaurant"),
      v.literal("shop"),
      v.literal("street_scam")
    ),
    title: v.string(),
    description: v.string(),
    tags: v.array(v.string()),
    latitude: v.number(),
    longitude: v.number(),
    locationName: v.optional(v.string()),
    photoIds: v.optional(v.array(v.id("_storage"))),
    riskLevel: v.optional(
      v.union(v.literal("low"), v.literal("moderate"), v.literal("high"))
    ),
  },
  handler: async (ctx, args) => {
    // 1. Auth-Check
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Du musst eingeloggt sein um eine Meldung zu erstellen.");
    }

    // 2. Profil laden & prüfen
    const profile = await ctx.db
      .query("profiles")
      .withIndex("by_token", (q) =>
        q.eq("tokenIdentifier", identity.tokenIdentifier)
      )
      .first();

    if (!profile) {
      throw new Error("Profil nicht gefunden. Bitte melde dich erneut an.");
    }

    if (profile.isBanned) {
      throw new Error("Dein Account wurde gesperrt.");
    }

    if (profile.trustScore < -5) {
      throw new Error(
        "Dein Account wurde aufgrund zu vieler abgelehnter Meldungen eingeschränkt."
      );
    }

    // 3. Rate Limiting (kombiniert mit Taxi-Reports)
    const todayStart = Date.now() - ONE_DAY_MS;

    const todayFraudReports = await ctx.db
      .query("fraudReports")
      .withIndex("by_user", (q) =>
        q.eq("tokenIdentifier", identity.tokenIdentifier)
      )
      .filter((q) => q.gte(q.field("createdAt"), todayStart))
      .collect();

    const todayTaxiReports = await ctx.db
      .query("taxiReports")
      .withIndex("by_user", (q) =>
        q.eq("tokenIdentifier", identity.tokenIdentifier)
      )
      .filter((q) => q.gte(q.field("createdAt"), todayStart))
      .collect();

    const totalTodayReports =
      todayFraudReports.length + todayTaxiReports.length;

    if (totalTodayReports >= MAX_REPORTS_PER_DAY) {
      throw new Error(
        `Du hast heute bereits ${MAX_REPORTS_PER_DAY} Meldungen erstellt. Bitte versuche es morgen erneut.`
      );
    }

    // 4. Meldung erstellen
    const reportId = await ctx.db.insert("fraudReports", {
      userId: profile._id,
      tokenIdentifier: identity.tokenIdentifier,
      category: args.category,
      title: args.title,
      description: args.description,
      tags: args.tags,
      latitude: args.latitude,
      longitude: args.longitude,
      locationName: args.locationName,
      gpsVerified: true,
      photoIds: args.photoIds,
      riskLevel: args.riskLevel ?? "moderate",
      status: "pending",
      createdAt: Date.now(),
    });

    // 5. Profil Report-Counter updaten
    await ctx.db.patch(profile._id, {
      reportsCount: profile.reportsCount + 1,
      updatedAt: Date.now(),
    });

    return reportId;
  },
});

// ============================================================
// QUERIES
// ============================================================

/**
 * Alle genehmigten Betrugs-Meldungen
 */
export const getApproved = query({
  args: {
    category: v.optional(
      v.union(
        v.literal("restaurant"),
        v.literal("shop"),
        v.literal("street_scam")
      )
    ),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const limit = args.limit ?? 50;

    if (args.category) {
      return await ctx.db
        .query("fraudReports")
        .withIndex("by_category_status", (q) =>
          q.eq("category", args.category!).eq("status", "approved")
        )
        .order("desc")
        .take(limit);
    }

    return await ctx.db
      .query("fraudReports")
      .withIndex("by_status_created", (q) => q.eq("status", "approved"))
      .order("desc")
      .take(limit);
  },
});

/**
 * Meldungen in der Nähe
 */
export const getNearby = query({
  args: {
    latitude: v.number(),
    longitude: v.number(),
    radiusMeters: v.optional(v.number()),
    category: v.optional(
      v.union(
        v.literal("restaurant"),
        v.literal("shop"),
        v.literal("street_scam")
      )
    ),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const radius = args.radiusMeters ?? 2000;
    const limit = args.limit ?? 20;

    let reports;
    if (args.category) {
      reports = await ctx.db
        .query("fraudReports")
        .withIndex("by_category_status", (q) =>
          q.eq("category", args.category!).eq("status", "approved")
        )
        .collect();
    } else {
      reports = await ctx.db
        .query("fraudReports")
        .withIndex("by_status_created", (q) => q.eq("status", "approved"))
        .collect();
    }

    return reports
      .map((report) => ({
        ...report,
        distance: haversineDistance(
          args.latitude,
          args.longitude,
          report.latitude,
          report.longitude
        ),
      }))
      .filter((report) => report.distance <= radius)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, limit);
  },
});

/**
 * Meine eigenen Meldungen
 */
export const getMyReports = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return [];
    }

    return await ctx.db
      .query("fraudReports")
      .withIndex("by_user", (q) =>
        q.eq("tokenIdentifier", identity.tokenIdentifier)
      )
      .order("desc")
      .collect();
  },
});

/**
 * Ausstehende Meldungen (Moderation)
 */
export const getPending = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Nicht authentifiziert");
    }

    // TODO: Moderator-Role Check
    return await ctx.db
      .query("fraudReports")
      .withIndex("by_status_created", (q) => q.eq("status", "pending"))
      .order("desc")
      .collect();
  },
});
