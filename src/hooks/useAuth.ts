import { useUser, useAuth as useClerkAuth } from "@clerk/clerk-expo";

/**
 * useAuth – zentraler Auth-Hook
 *
 * Importiert von @clerk/clerk-react (nicht clerk-expo) um den
 * expo-auth-session / expo-crypto Native-Module-Fehler in Expo Go zu vermeiden.
 * useSSO (OAuth/Apple) wird erst im Development Build gebraucht.
 */
export function useAuth() {
    const { isSignedIn, user } = useUser();
    const { signOut } = useClerkAuth();

    return {
        isLoggedIn: isSignedIn ?? false,
        user: user ?? null,
        signOut,
    };
}
