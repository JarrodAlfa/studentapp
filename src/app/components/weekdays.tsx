import { Pressable, StyleSheet, Text, View } from "react-native";

type weekDayProps = {
    SelectedDate: Date;
    SetSelectedDate: (date: Date) => void;
    WeekDays: Date[];
    DayNames: string[];
}

export default function WeekDays({SelectedDate, SetSelectedDate, WeekDays, DayNames }: weekDayProps) {
  return (
    <View style={styles.container}>
        {WeekDays.map((date, index) => {
          const isSelected = 
            date.toDateString() === SelectedDate.toDateString();
          return (
            <Pressable
              key={date.toISOString()}
              onPress={() => SetSelectedDate(date)}
            >
              <Text>
                {DayNames[index]}
              </Text>

              <Text>
                {date.getDate()}
              </Text>
            </Pressable>
          );
        })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
