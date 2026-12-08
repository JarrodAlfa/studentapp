import { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Footer from "./components/footer";
import Header from "./components/header";
import Schedule from "./components/schedule";
import Tasks from "./components/tasks";
import WeekDays from "./components/weekdays";

export type Task = {
  id: string;
  date: string
  title: string;
  deadline: string;
  priority: 'high' | 'low';
  completed: boolean;
};

export type Lesson = {
  id: string;
  date: string;
  subject: string;
  startTime: string;
  endTime: string;
  room: string;
};

const dayNames = ['Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za', 'Zo'];

export default function Index() {
  // User
  const [user, setUser] = useState('Jarrod');

  // Header
  const today = new Date();
  const greeting =
    today.getHours() < 12
      ? `Goedemorgen, ${user}!`
      : today.getHours() < 18
        ? `Goedemiddag, ${user}!`
        : `Geodenavond, ${user}!`
  const formattedDate = today.toLocaleDateString('nl-NL', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  // Weekdays
  const [selectedDate, setSelectedDate] = useState(today);
  const startOfWeek = new Date(today);
  const dayOfWeek = (today.getDay() + 6) % 7;
  startOfWeek.setDate(today.getDate() - dayOfWeek);
  const weekDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + index);
    return date;
  })

  const formatDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`;
  }

  // Schedule
  const lessons = [
    {
      id: '1',
      date: '2026-12-07',
      subject: 'Frontend Development',
      startTime: '09:00',
      endTime: '10:30',
      room: 'B1.12',
    },
    {
      id: '2',
      date: '2026-12-07',
      subject: 'Projectbegeleiding',
      startTime: '11:00',
      endTime: '12:30',
      room: 'A2.04',
    },
    {
      id: '3',
      date: '2026-12-08',
      subject: 'Database Development',
      startTime: '09:00',
      endTime: '10:30',
      room: 'C1.08',
    },
    {
      id: '4',
      date: '2026-12-09',
      subject: 'Web Development',
      startTime: '13:00',
      endTime: '14:30',
      room: 'B2.03',
    },
    {
      id: '5',
      date: '2026-12-10',
      subject: 'UX Design',
      startTime: '10:00',
      endTime: '11:30',
      room: 'A1.05',
    },
    {
      id: '6',
      date: '2026-12-10',
      subject: 'Mobile Development',
      startTime: '09:00',
      endTime: '10:30',
      room: 'B1.12',
    },
    {
      id: '7',
      date: '2026-12-11',
      subject: 'Project Development',
      startTime: '11:00',
      endTime: '12:30',
      room: 'C2.01',
    },
  ];

  const filteredLessons = lessons.filter(
    (lesson) => lesson.date === formatDate(selectedDate)
  );

  // Tasks
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      date: '2026-12-08',
      title: 'Projectdocument afronden',
      deadline: '2026-12-09',
      priority: 'high',
      completed: false,
    },
  ]);

  const filteredTasks = tasks
    .filter((task) => task.date === formatDate(selectedDate))
    .sort(
      (a, b) => Number(a.completed) - Number(b.completed)
    );

  const toggleTask = (id: string) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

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

        <Tasks
          filteredTasks={filteredTasks}
          toggleTask={toggleTask}
        />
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
