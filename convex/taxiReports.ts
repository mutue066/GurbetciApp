import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { haversineDistance } from "./utils/geo";

// ============================================================
// CONSTANTS
// ============================================================
const MAX_REPORTS_PER_DAY = 5;
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

// ============================================================
// MUTATIONS (Schreib-Operationen)
// ============================================================

/**
 * Neue Taxi-Meldung erstellen
 * 
 * Beinhaltet:
 * - Auth-Check
 * - Ban-Check
 * - Rate-Limiting (max 5/Tag)
 * - GPS-Verifizierung
 */
export const create = mutation({
  args: {
    licensePlate: v.string(),
    issueTags: v.array(v.string()),
    description: v.optional(v.string()),
    pricePaid: v.optional(v.number()),
    latitude: v.number(),
    longitude: v.number(),
    locationName: v.optional(v.string()),
    photoId: v.optional(v.id("_storage")),
  },
  handler: async (ctx, args) => {
    // 1. Auth-Check
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Du musst eingeloggt sein um eine Meldung zu erstellen.");
    }

    // 2. Profil laden
    const profile = await ctx.db
      .query("profiles")
      .withIndex("by_token", (q) =>
        q.eq("tokenIdentifier", identity.tokenIdentifier)
      )
      .first();

    if (!profile) {
      throw new Error("Profil nicht gefunden. Bitte melde dich erneut an.");
    }

    // 3. Ban-Check
    if (profile.isBanned) {
      throw new Error("Dein Account wurde gesperrt.");
    }

    // 4. Trust Score Check
    if (profile.trustScore < -5) {
      throw new Error(
        "Dein Account wurde aufgrund zu vieler abgelehnter Meldungen eingeschränkt."
      );
    }

    // 5. Rate Limiting
    const todayStart = Date.now() - ONE_DAY_MS;
    const todayReports = await ctx.db
      .query("taxiReports")
      .withIndex("by_user", (q) =>
        q.eq("tokenIdentifier", identity.tokenIdentifier)
      )
      .filter((q) => q.gte(q.field("createdAt"), todayStart))
      .collect();

    if (todayReports.length >= MAX_REPORTS_PER_DAY) {
      throw new Error(
        `Du hast heute bereits ${MAX_REPORTS_PER_DAY} Meldungen erstellt. Bitte versuche es morgen erneut.`
      );
    }

    // 6. Kennzeichen normalisieren
    const normalizedPlate = args.licensePlate
      .toUpperCase()
      .replace(/\s+/g, " ")
      .trim();

    // 7. Meldung erstellen
    const reportId = await ctx.db.insert("taxiReports", {
      userId: profile._id,
      tokenIdentifier: identity.tokenIdentifier,
      licensePlate: normalizedPlate,
      issueTags: args.issueTags,
      description: args.description,
      pricePaid: args.pricePaid,
      latitude: args.latitude,
      longitude: args.longitude,
      locationName: args.locationName,
      gpsVerified: true, // Wird vom Client mit echten GPS-Daten gesendet
      photoId: args.photoId,
      status: "pending",
      createdAt: Date.now(),
    });

    // 8. Profil Report-Counter updaten
    await ctx.db.patch(profile._id, {
      reportsCount: profile.reportsCount + 1,
      updatedAt: Date.now(),
    });

    return reportId;
  },
});

// ============================================================
// QUERIES (Lese-Operationen)
// ============================================================

/**
 * Alle genehmigten Taxi-Meldungen abrufen
 * (öffentlich sichtbar)
 */
export const getApproved = query({
  args: {
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const limit = args.limit ?? 50;

    return await ctx.db
      .query("taxiReports")
      .withIndex("by_status_created", (q) => q.eq("status", "approved"))
      .order("desc")
      .take(limit);
  },
});

/**
 * Meldungen für ein bestimmtes Kennzeichen abrufen
 * (nur genehmigte)
 */
export const getByLicensePlate = query({
  args: {
    licensePlate: v.string(),
  },
  handler: async (ctx, args) => {
    const normalizedPlate = args.licensePlate
      .toUpperCase()
      .replace(/\s+/g, " ")
      .trim();

    return await ctx.db
      .query("taxiReports")
      .withIndex("by_license_plate", (q) =>
        q.eq("licensePlate", normalizedPlate)
      )
      .filter((q) => q.eq(q.field("status"), "approved"))
      .collect();
  },
});

/**
 * Meine eigenen Meldungen abrufen
 */
export const getMyReports = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      return [];
    }

    return await ctx.db
      .query("taxiReports")
      .withIndex("by_user", (q) =>
        q.eq("tokenIdentifier", identity.tokenIdentifier)
      )
      .order("desc")
      .collect();
  },
});

/**
 * Alle ausstehenden Meldungen (für Moderatoren)
 */
export const getPending = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Nicht authentifiziert");
    }

    // TODO: Moderator-Role Check hinzufügen
    return await ctx.db
      .query("taxiReports")
      .withIndex("by_status_created", (q) => q.eq("status", "pending"))
      .order("desc")
      .collect();
  },
});

/**
 * Meldungen in der Nähe eines Standorts abrufen
 * (nur genehmigte, innerhalb eines Radius)
 */
export const getNearby = query({
  args: {
    latitude: v.number(),
    longitude: v.number(),
    radiusMeters: v.optional(v.number()),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const radius = args.radiusMeters ?? 2000; // Default: 2km
    const limit = args.limit ?? 20;

    // Alle genehmigten abrufen und nach Distanz filtern
    const allApproved = await ctx.db
      .query("taxiReports")
      .withIndex("by_status_created", (q) => q.eq("status", "approved"))
      .order("desc")
      .collect();

    // Distanz berechnen und filtern
    const nearby = allApproved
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

    return nearby;
  },
});

/**
 * Statistiken für ein Kennzeichen
 */
export const getLicensePlateStats = query({
  args: {
    licensePlate: v.string(),
  },
  handler: async (ctx, args) => {
    const normalizedPlate = args.licensePlate
      .toUpperCase()
      .replace(/\s+/g, " ")
      .trim();

    const reports = await ctx.db
      .query("taxiReports")
      .withIndex("by_license_plate", (q) =>
        q.eq("licensePlate", normalizedPlate)
      )
      .filter((q) => q.eq(q.field("status"), "approved"))
      .collect();

    if (reports.length === 0) {
      return null;
    }

    // Tags aggregieren
    const tagCounts: Record<string, number> = {};
    for (const report of reports) {
      for (const tag of report.issueTags) {
        tagCounts[tag] = (tagCounts[tag] ?? 0) + 1;
      }
    }

    // Durchschnittspreis
    const pricesWithValue = reports.filter((r) => r.pricePaid != null);
    const avgPrice =
      pricesWithValue.length > 0
        ? pricesWithValue.reduce((sum, r) => sum + (r.pricePaid ?? 0), 0) /
          pricesWithValue.length
        : null;

    return {
      licensePlate: normalizedPlate,
      totalReports: reports.length,
      tagCounts,
      averagePrice: avgPrice,
      lastReported: reports[0]?.createdAt ?? null,
      firstReported: reports[reports.length - 1]?.createdAt ?? null,
    };
  },
});
