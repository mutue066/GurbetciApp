import React from "react";
import { ClerkProvider, ClerkLoaded } from "@clerk/clerk-expo";
import { useAuth } from "@clerk/clerk-expo";
import { ConvexProviderWithClerk } from "convex/react-clerk";
import { ConvexReactClient } from "convex/react";
import * as SecureStore from "expo-secure-store";

// ─── Convex Client ─────────────────────────────────────────────────────────
const convexUrl = process.env.EXPO_PUBLIC_CONVEX_URL!;
const convex = new ConvexReactClient(convexUrl);

// ─── Clerk Secure Token Cache (iOS Keychain / Android Keystore) ───────────
const tokenCache = {
    async getToken(key: string) {
        try {
            return await SecureStore.getItemAsync(key);
        } catch {
            return null;
        }
    },
    async saveToken(key: string, value: string) {
        try {
            await SecureStore.setItemAsync(key, value);
        } catch {}
    },
    async clearToken(key: string) {
        try {
            await SecureStore.deleteItemAsync(key);
        } catch {}
    },
};

export function ClerkConvexProvider({ children }: { children: React.ReactNode }) {
    const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;

    if (!publishableKey) {
        throw new Error("EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY ist nicht gesetzt.");
    }

    return (
        <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
            <ClerkLoaded>
                <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
                    {children}
                </ConvexProviderWithClerk>
            </ClerkLoaded>
        </ClerkProvider>
    );
}
