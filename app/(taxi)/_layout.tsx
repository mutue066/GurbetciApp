import { Stack } from 'expo-router';

export default function TaxiLayout() {
    return (
        <Stack
            screenOptions={{
                headerShown: false,
            }}
        >
            <Stack.Screen
                name="taxiSearch"
                options={{
                    title: 'Taxi Suche',
                }}
            />
            <Stack.Screen
                name="taxiReport"
                options={{
                    title: 'Taxi Melden',
                }}
            />
            <Stack.Screen
                name="[id]"
                options={{
                    title: 'Taxi Details',
                }}
            />
        </Stack>
    );
}
