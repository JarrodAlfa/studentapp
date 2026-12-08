import { Ionicons } from "@react-native-vector-icons/ionicons";
import { usePathname, useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from "react-native";

type footerProps = {
}

export default function Footer({ }: footerProps) {
    const router = useRouter();
    const pathname = usePathname();

    const tabs = [
        { name: 'task', route: '/task_index', icon: 'add-circle' },
        { name: 'schedule', route: '/', icon: 'calendar' },
        { name: 'notes', route: '/notes_index', icon: 'document' },
        { name: 'settings', route: '/settings_index', icon: 'cog' },
    ] as const;
  return (
    <View style={styles.container}>
        {tabs.map((tab) => {
            const isActive = pathname === tab.route;

            return (
                <Pressable
                    key={tab.name}
                    onPress={() => router.navigate(tab.route)}
                    style={({ pressed }) => [
                        styles.buttonContainer,
                        isActive && styles.activeButtonContainer,
                        pressed && { opacity: 0.7 },
                    ]}
                >
                    <Ionicons
                        name={tab.icon}
                        size={32}
                        color={isActive ? "#FFFFFF" : "#8993A4"}
                    />

                </Pressable>
            );
        })}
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
  activeButtonContainer: {
    backgroundColor: "#2563EB",
  }
});
