import { Stack } from "expo-router";
import { TaskProvider } from "./context/task_context";

export default function RootLayout() {
  return (
    <TaskProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </TaskProvider>
  );
}
