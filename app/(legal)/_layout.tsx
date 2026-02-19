import { Stack } from 'expo-router';

export default function LegalLayout() {
    return (
        <Stack
            screenOptions={{
                headerShown: false,
            }}
        >
            <Stack.Screen
                name="legal"
                options={{
                    title: 'Rechts-Radar',
                }}
            />
            <Stack.Screen
                name="[id]"
                options={{
                    title: 'Artikel Detail',
                }}
            />
        </Stack>
    );
}
