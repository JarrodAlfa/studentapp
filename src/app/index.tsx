import { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Header from "./components/header";
import WeekDays from "./components/weekdays";

const dayNames = ['Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za', 'Zo'];

export default function Index() {

  const today = new Date();
  const greeting = 
    today.getHours() < 12
      ? 'Goedemorgen!'
      :  today.getHours() < 18
        ? 'Goedemiddag!'
        : 'Geodenavond!'
  const formattedDate = today.toLocaleDateString('nl-NL', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  const [selectedDate, setSelectedDate] = useState(today);
  const startOfWeek = new Date(today);
  const dayOfWeek = (today.getDay() + 6) % 7;
  startOfWeek.setDate(today.getDate() - dayOfWeek);
  const weekDays = Array.from({length: 7}, (_, index) => {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + index);
    return date;
  })

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Header
          Greeting={greeting}
          FormattedDate={formattedDate}
        />

        <WeekDays
          SelectedDate={selectedDate}
          SetSelectedDate={setSelectedDate}
          WeekDays={weekDays}
          DayNames={dayNames}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 35,
  }
});
