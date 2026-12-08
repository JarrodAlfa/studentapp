import { Ionicons } from "@react-native-vector-icons/ionicons";
import { Pressable, StyleSheet, View } from "react-native";

type footerProps = {
}

export default function Footer({ }: footerProps) {
  return (
    <View style={styles.container}>
        <View style={styles.buttonContainer}>
            <Pressable>
                <Ionicons name="add-circle" size={32} color="#8993A4" />
            </Pressable>
        </View>

        <View style={styles.buttonContainer}>
            <Pressable>
                <Ionicons name="calendar" size={32} color="#8993A4" />
            </Pressable>
        </View>

        <View style={styles.buttonContainer}>
            <Pressable>
                <Ionicons name="bookmarks" size={32} color="#8993A4" />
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
    paddingVertical: 10,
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
