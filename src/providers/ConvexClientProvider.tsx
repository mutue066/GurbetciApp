import React from "react";
import { ConvexProvider as BaseConvexProvider, ConvexReactClient } from "convex/react";

// Convex Client initialisieren
const convexUrl = process.env.EXPO_PUBLIC_CONVEX_URL!;

if (!convexUrl) {
  throw new Error(
    "EXPO_PUBLIC_CONVEX_URL ist nicht gesetzt. " +
    "Bitte prüfe deine .env.local Datei."
  );
}

const convex = new ConvexReactClient(convexUrl);

/**
 * ConvexClientProvider
 * 
 * Wraps die gesamte App und stellt den Convex Client bereit.
 * Muss in _layout.tsx eingebunden werden.
 * 
 * Später wird hier auch der Auth-Provider (Clerk) integriert.
 */
export function ConvexClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <BaseConvexProvider client={convex}>
      {children}
    </BaseConvexProvider>
  );
}
