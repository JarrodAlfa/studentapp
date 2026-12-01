import { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Header from "./components/header";
import WeekDays from "./components/weekdays";
import Schedule from "./components/schedule";

const dayNames = ['Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za', 'Zo'];

export default function Index() {

  const today = new Date();
  const greeting =
    today.getHours() < 12
      ? 'Goedemorgen!'
      : today.getHours() < 18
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
  const weekDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + index);
    return date;
  })

  const lessons = [
    {
      id: '1',
      weekday: 1,
      subject: 'Frontend Development',
      startTime: '09:00',
      endTime: '10:30',
      room: 'B1.12',
    },
    {
      id: '2',
      weekday: 1,
      subject: 'Projectbegeleiding',
      startTime: '11:00',
      endTime: '12:30',
      room: 'A2.04',
    },
    {
      id: '3',
      weekday: 2,
      subject: 'Database Development',
      startTime: '09:00',
      endTime: '10:30',
      room: 'C1.08',
    },
    {
      id: '4',
      weekday: 2,
      subject: 'Web Development',
      startTime: '13:00',
      endTime: '14:30',
      room: 'B2.03',
    },
    {
      id: '5',
      weekday: 3,
      subject: 'UX Design',
      startTime: '10:00',
      endTime: '11:30',
      room: 'A1.05',
    },
    {
      id: '6',
      weekday: 4,
      subject: 'Mobile Development',
      startTime: '09:00',
      endTime: '10:30',
      room: 'B1.12',
    },
    {
      id: '7',
      weekday: 5,
      subject: 'Project Development',
      startTime: '11:00',
      endTime: '12:30',
      room: 'C2.01',
    },
  ];

  const selectedWeekday =
    selectedDate.getDay() === 0 ? 7 : selectedDate.getDay();

  const filteredLessons = lessons.filter(
    (lesson) => lesson.weekday === selectedWeekday
  );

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

        <Schedule
          FilteredLessons={filteredLessons}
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
