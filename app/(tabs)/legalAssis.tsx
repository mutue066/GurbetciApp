import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LegalAssistanceLayout() {
    return (
        <Box>
            <SafeAreaView>
                <Text size="2xl">Rechtlich Hilfe</Text>
            </SafeAreaView>
        </Box>
    );
}