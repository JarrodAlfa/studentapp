import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Header from "./components/header";

export default function Index() {
  const today = new Date();
  const greeting = 
    today.getHours() < 12
      ? 'Goedemorgern!'
      :  today.getHours() < 18
        ? 'Goedemiddag!'
        : 'Geodenavond!'
  const formattedDate = today.toLocaleDateString('nl-NL', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
      >
        <Header
          Greeting={greeting}
          FormattedDate={formattedDate}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
