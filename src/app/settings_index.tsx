import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Footer from "./components/footer";

export default function SettingsIndex() {
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView style={styles.scrollContent}>
            </ScrollView>

            <Footer />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#eff2f5',
    },

    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 35,
    }
});