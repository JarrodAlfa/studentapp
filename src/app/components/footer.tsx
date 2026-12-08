import { Ionicons } from "@react-native-vector-icons/ionicons";
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from "react-native";

type footerProps = {
}

export default function Footer({ }: footerProps) {
    const router = useRouter();
  return (
    <View style={styles.container}>
        <View style={styles.buttonContainer}>
            <Pressable
                onPress={() => router.navigate('/task_index')}
            >
                <Ionicons name="add-circle" size={32} color="#8993A4" />
            </Pressable>
        </View>

        <View style={styles.buttonContainer}>
            <Pressable
                onPress={() => router.navigate('/')}
            >
                <Ionicons name="calendar" size={32} color="#8993A4" />
            </Pressable>
        </View>

        <View style={styles.buttonContainer}>
            <Pressable
                onPress={() => router.navigate('/notes_index')}
            >
                <Ionicons name="document" size={32} color="#8993A4" />
            </Pressable>
        </View>

        <View style={styles.buttonContainer}>
            <Pressable
                onPress={() => router.navigate('/settings_index')}
            >
                <Ionicons name="cog" size={32} color="#8993A4" />
            </Pressable>
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingTop: 20,
    paddingHorizontal: 20,
  },
  buttonContainer: {
    borderRadius: 36,
    padding: 15,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
});
