import { useContext, useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { TaskContext } from "./context/task_context";


import Footer from "./components/footer";
import Header from "./components/header";
import Schedule from "./components/schedule";
import Tasks from "./components/tasks";
import WeekSelector from "./components/week_selector";
import WeekDays from "./components/weekdays";

export type Lesson = {
  id: string;
  date: string;
  subject: string;
  startTime: string;
  endTime: string;
  room: string;
};

const dayNames = ['Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za', 'Zo'];

function getISOYear(date: Date): number {
  const thursday = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    12
  );

  const day = thursday.getDay() || 7;
  thursday.setDate(thursday.getDate() + 4 - day);

  return thursday.getFullYear();
}

function getWeekNumber(date: Date): number {
  const utcDate = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  );

  const day = utcDate.getUTCDay() || 7;
  utcDate.setUTCDate(utcDate.getUTCDate() + 4 - day);

  const yearStart = new Date(Date.UTC(utcDate.getUTCFullYear(), 0, 1));

  return Math.ceil(
    ((utcDate.getTime() - yearStart.getTime()) / 86400000 + 1) / 7
  )
}

function getWeekStart(year: number, week: number): Date {
  const date = new Date(year, 0, 4, 12);
  const day = date.getDay() || 7;

  date.setDate(date.getDate() - day + 1 + (week - 1) * 7);
  return date;
}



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
        : `Goedenavond, ${user}!`
  const formattedDate = today.toLocaleDateString('nl-NL', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
  // Week selection
  const isoYear = getISOYear(today);
  const [selectedDate, setSelectedDate] = useState(today);
  const selectedWeek = getWeekNumber(selectedDate);
  const startOfWeek = getWeekStart(isoYear, selectedWeek);
  const weekDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + index);
    return date;
  })

  const handleSelectWeek = (week: number) => {
    setSelectedDate(getWeekStart(isoYear, week));
  };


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
  const taskContext = useContext(TaskContext);

  if (!taskContext) {
    throw new Error('Index must be used within TaskProvider');
  }

  const { tasks, toggleTask } = taskContext;

  const filteredTasks = tasks.filter(
    (task) => task.date === formatDate(selectedDate)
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

        <WeekSelector
          SelectedWeek={selectedWeek}
          SetSelectedWeek={handleSelectWeek}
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
