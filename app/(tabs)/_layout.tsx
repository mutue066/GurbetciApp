import { Tabs } from "expo-router";
import { Home, Calculator, ShieldAlert, UserCircle } from "lucide-react-native";

export default function RootLoayout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: '#ef4444',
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
                    title: 'Währung',
                    tabBarIcon: ({ color }) => <Calculator size={24} color={color} />
                }}
            />

            <Tabs.Screen
                name="fraudReport"
                options={{
                    title: 'Betrug Melden',
                    tabBarIcon: ({ color }) => <ShieldAlert size={24} color={color} />
                }}
            />

            <Tabs.Screen
                name="account"
                options={{
                    title: 'Konto',
                    tabBarIcon: ({ color }) => <UserCircle size={24} color={color} />
                }}
            />
        </Tabs>
    );
}