import { Stack } from 'expo-router';

export default function MarketLayout() {
    return (
        <Stack
            screenOptions={{
                headerShown: false,
            }}
        >
            <Stack.Screen
                name="comparePrice"
                options={{
                    title: 'Markt Preise',
                }}
            />
            <Stack.Screen
                name="[id]"
                options={{
                    title: 'Preis Details',
                }}
            />
        </Stack>
    );
}
