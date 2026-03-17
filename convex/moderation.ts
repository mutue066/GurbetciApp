import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

/**
 * Taxi-Meldung moderieren (genehmigen/ablehnen)
 */
export const moderateTaxiReport = mutation({
  args: {
    reportId: v.id("taxiReports"),
    action: v.union(
      v.literal("approved"),
      v.literal("rejected"),
      v.literal("flagged")
    ),
    reason: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Nicht authentifiziert");
    }

    // Moderator-Profil laden
    const moderator = await ctx.db
      .query("profiles")
      .withIndex("by_token", (q) =>
        q.eq("tokenIdentifier", identity.tokenIdentifier)
      )
      .first();

    if (!moderator) {
      throw new Error("Moderator-Profil nicht gefunden");
    }

    // TODO: Moderator-Role Check (z.B. über Clerk Metadata)

    // Report laden
    const report = await ctx.db.get(args.reportId);
    if (!report) {
      throw new Error("Meldung nicht gefunden");
    }

    // Status aktualisieren
    const newStatus = args.action === "flagged" ? "pending" : args.action;
    await ctx.db.patch(args.reportId, {
      status: newStatus as "pending" | "approved" | "rejected",
      reviewedAt: Date.now(),
      reviewedBy: moderator._id,
      reviewNote: args.reason,
    });

    // Trust Score des Meldenden aktualisieren
    const reporter = await ctx.db.get(report.userId);
    if (reporter) {
      let scoreChange = 0;
      if (args.action === "approved") scoreChange = 1;
      if (args.action === "rejected") scoreChange = -1;
      if (args.action === "flagged") scoreChange = -2; // Spam/Fake

      await ctx.db.patch(reporter._id, {
        trustScore: reporter.trustScore + scoreChange,
        updatedAt: Date.now(),
      });
    }

    // Log erstellen
    await ctx.db.insert("moderationLog", {
      reportId: args.reportId,
      reportType: "taxi",
      moderatorId: moderator._id,
      action: args.action,
      reason: args.reason,
      createdAt: Date.now(),
    });

    return { success: true };
  },
});

/**
 * Fraud-Meldung moderieren
 */
export const moderateFraudReport = mutation({
  args: {
    reportId: v.id("fraudReports"),
    action: v.union(
      v.literal("approved"),
      v.literal("rejected"),
      v.literal("flagged")
    ),
    reason: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Nicht authentifiziert");
    }

    const moderator = await ctx.db
      .query("profiles")
      .withIndex("by_token", (q) =>
        q.eq("tokenIdentifier", identity.tokenIdentifier)
      )
      .first();

    if (!moderator) {
      throw new Error("Moderator-Profil nicht gefunden");
    }

    const report = await ctx.db.get(args.reportId);
    if (!report) {
      throw new Error("Meldung nicht gefunden");
    }

    const newStatus = args.action === "flagged" ? "pending" : args.action;
    await ctx.db.patch(args.reportId, {
      status: newStatus as "pending" | "approved" | "rejected",
      reviewedAt: Date.now(),
      reviewedBy: moderator._id,
      reviewNote: args.reason,
    });

    // Trust Score Update
    const reporter = await ctx.db.get(report.userId);
    if (reporter) {
      let scoreChange = 0;
      if (args.action === "approved") scoreChange = 1;
      if (args.action === "rejected") scoreChange = -1;
      if (args.action === "flagged") scoreChange = -2;

      await ctx.db.patch(reporter._id, {
        trustScore: reporter.trustScore + scoreChange,
        updatedAt: Date.now(),
      });
    }

    await ctx.db.insert("moderationLog", {
      reportId: args.reportId,
      reportType: "fraud",
      moderatorId: moderator._id,
      action: args.action,
      reason: args.reason,
      createdAt: Date.now(),
    });

    return { success: true };
  },
});

/**
 * Moderation-Statistiken
 */
export const getStats = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) {
      throw new Error("Nicht authentifiziert");
    }

    // Ausstehende Taxi-Meldungen zählen
    const pendingTaxi = await ctx.db
      .query("taxiReports")
      .withIndex("by_status", (q) => q.eq("status", "pending"))
      .collect();

    // Ausstehende Fraud-Meldungen zählen
    const pendingFraud = await ctx.db
      .query("fraudReports")
      .withIndex("by_status", (q) => q.eq("status", "pending"))
      .collect();

    // Genehmigte insgesamt
    const approvedTaxi = await ctx.db
      .query("taxiReports")
      .withIndex("by_status", (q) => q.eq("status", "approved"))
      .collect();

    const approvedFraud = await ctx.db
      .query("fraudReports")
      .withIndex("by_status", (q) => q.eq("status", "approved"))
      .collect();

    return {
      pendingTaxi: pendingTaxi.length,
      pendingFraud: pendingFraud.length,
      totalPending: pendingTaxi.length + pendingFraud.length,
      approvedTaxi: approvedTaxi.length,
      approvedFraud: approvedFraud.length,
      totalApproved: approvedTaxi.length + approvedFraud.length,
    };
  },
});
