import { Tabs } from "expo-router";
import { Home, Calculator, Section, ShieldAlert } from "lucide-react-native";

export default function RootLoayout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: '#007AFF',
                headerShown: false
            }}>

            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ color }) => <Home size={24} color={color} />
                }}
            />

            <Tabs.Screen
                name="currencyConverter"
                options={{
                    title: 'Währungsrechner',
                    tabBarIcon: ({ color }) => <Calculator size={24} color={color} />
                }}
            />

            <Tabs.Screen
                name="legalAssis"
                options={{
                    title: 'Rechtliche Hilfe',
                    tabBarIcon: ({ color }) => <Section size={24} color={color} />
                }}
            />


            <Tabs.Screen
                name="fraudReport"
                options={{
                    title: 'Betrug Melden',
                    tabBarIcon: ({ color }) => <ShieldAlert size={24} color='red' />
                }}
            />
        </Tabs>
    );
}