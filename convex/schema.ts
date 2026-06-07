import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // ============================================================
  // User Profiles – erweitert die Auth-Daten
  // ============================================================
  profiles: defineTable({
    // Auth Identifiers
    tokenIdentifier: v.string(), // Unique Auth Token ID
    email: v.optional(v.string()),
    displayName: v.optional(v.string()),

    // Trust & Reputation
    trustScore: v.number(), // +1 bei approved, -2 bei spam
    reportsCount: v.number(),
    isBanned: v.boolean(),

    // Timestamps
    createdAt: v.number(),
    updatedAt: v.number(),
  }).index("by_token", ["tokenIdentifier"]),

  // ============================================================
  // Taxi Meldungen
  // ============================================================
  taxiReports: defineTable({
    // Wer hat gemeldet?
    userId: v.id("profiles"),
    tokenIdentifier: v.string(),

    // Taxi-spezifische Daten
    licensePlate: v.string(),
    issueTags: v.array(v.string()), // z.B. ["overcharge", "rude", "no_meter"]
    description: v.optional(v.string()),
    pricePaid: v.optional(v.number()),

    // GPS Standort
    latitude: v.number(),
    longitude: v.number(),
    locationName: v.optional(v.string()), // z.B. "Istanbul Flughafen"
    gpsVerified: v.boolean(), // War der User wirklich dort?

    // Fotos
    photoId: v.optional(v.id("_storage")), // Kennzeichen-Foto

    // Moderation
    status: v.union(
      v.literal("pending"),
      v.literal("approved"),
      v.literal("rejected")
    ),

    // Timestamps
    createdAt: v.number(),
    reviewedAt: v.optional(v.number()),
    reviewedBy: v.optional(v.id("profiles")),
    reviewNote: v.optional(v.string()),
  })
    .index("by_status", ["status"])
    .index("by_user", ["tokenIdentifier"])
    .index("by_license_plate", ["licensePlate"])
    .index("by_created", ["createdAt"])
    .index("by_status_created", ["status", "createdAt"]),

  // ============================================================
  // Betrugs-Meldungen (Restaurant, Friseur, Geschäft, Straße, etc.)
  // ============================================================
  fraudReports: defineTable({
    // Wer hat gemeldet?
    userId: v.id("profiles"),
    tokenIdentifier: v.string(),

    // Kategorie & Details
    category: v.union(
      v.literal("restaurant"),
      v.literal("barber"),
      v.literal("shop"),
      v.literal("street_scam"),
      v.literal("nightlife"),
      v.literal("exchange"),
      v.literal("pickpocket"),
      v.literal("hotel"),
      v.literal("tour"),
      v.literal("health"),
      v.literal("other")
    ),
    title: v.string(),
    description: v.string(),
    tags: v.array(v.string()), // Problem-Tags aus FraudIssueTags

    // Geschäfts-Informationen
    businessName: v.optional(v.string()), // Name des Geschäfts/Restaurants
    address: v.optional(v.string()),      // Volle Adresse

    // GPS Standort
    latitude: v.number(),
    longitude: v.number(),
    locationName: v.optional(v.string()),
    gpsVerified: v.boolean(),

    // Fotos (mehrere möglich – z.B. Beleg + Ort)
    photoIds: v.optional(v.array(v.id("_storage"))),

    // Risikobewertung
    riskLevel: v.union(
      v.literal("low"),
      v.literal("moderate"),
      v.literal("high")
    ),

    // Community-Bestätigung
    confirmCount: v.number(), // "Kann ich bestätigen"-Zähler

    // Moderation (Moderation-First: pending → approved/rejected)
    status: v.union(
      v.literal("pending"),
      v.literal("approved"),
      v.literal("rejected")
    ),

    // Timestamps
    createdAt: v.number(),
    reviewedAt: v.optional(v.number()),
    reviewedBy: v.optional(v.id("profiles")),
    reviewNote: v.optional(v.string()),
  })
    .index("by_status", ["status"])
    .index("by_user", ["tokenIdentifier"])
    .index("by_category", ["category"])
    .index("by_created", ["createdAt"])
    .index("by_status_created", ["status", "createdAt"])
    .index("by_category_status", ["category", "status"]),

  // ============================================================
  // Moderation Log – Audit Trail
  // ============================================================
  moderationLog: defineTable({
    reportId: v.string(), // ID des Reports
    reportType: v.union(v.literal("taxi"), v.literal("fraud")),
    moderatorId: v.id("profiles"),
    action: v.union(
      v.literal("approved"),
      v.literal("rejected"),
      v.literal("flagged")
    ),
    reason: v.optional(v.string()),
    createdAt: v.number(),
  })
    .index("by_report", ["reportId"])
    .index("by_moderator", ["moderatorId"]),
});
