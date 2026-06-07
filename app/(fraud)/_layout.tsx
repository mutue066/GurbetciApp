import { Stack } from 'expo-router';

export default function FraudLayout() {
    return (
        <Stack
            screenOptions={{
                headerShown: false,
            }}
        >
            <Stack.Screen
                name="fraudMap"
                options={{
                    title: 'Betrugswarnung',
                }}
            />
            <Stack.Screen
                name="fraudReport"
                options={{
                    title: 'Betrug Melden',
                }}
            />
            <Stack.Screen
                name="[id]"
                options={{
                    title: 'Meldung Details',
                }}
            />
        </Stack>
    );
}
