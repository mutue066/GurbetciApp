/**
 * useAuth – zentraler Auth-Hook
 *
 * Aktuell: Platzhalter (immer nicht eingeloggt)
 * Später: wird durch Clerk ersetzt ohne dass die Screens geändert werden müssen
 */
export function useAuth() {
    // TODO: Durch Clerk ersetzen:
    // const { isSignedIn, user, signOut } = useUser();
    const isLoggedIn = false;
    const user = null;

    return {
        isLoggedIn,
        user,
    };
}
