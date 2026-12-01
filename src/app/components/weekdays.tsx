import { Pressable, StyleSheet, Text, View } from "react-native";

type weekDayProps = {
    SelectedDate: Date;
    SetSelectedDate: (date: Date) => void;
    WeekDays: Date[];
    DayNames: string[];
}

export default function WeekDays({ SelectedDate, SetSelectedDate, WeekDays, DayNames }: weekDayProps) {
    return (
        <View style={styles.container}>
            {WeekDays.map((date, index) => {
                const isSelected =
                    date.toDateString() === SelectedDate.toDateString();
                return (
                    <Pressable
                        key={date.toISOString()}
                        style={[
                            styles.day,
                            isSelected && styles.selectedDay,
                        ]}
                        onPress={() => SetSelectedDate(date)}
                    >
                        <Text
                            style={[
                                styles.dayName,
                                isSelected && styles.selectedText,
                            ]}
                        >
                            {DayNames[index]}
                        </Text>

                        <Text
                            style={[
                                styles.dayNumber,
                                isSelected && styles.selectedText,
                            ]}
                        >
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
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 5,
        marginBottom: 32,
    },

    day: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        borderRadius: 14,
        backgroundColor: '#FFFFFF',
        gap: 7,
    },

    selectedDay: {
        backgroundColor: '#2563EB',
        shadowColor: '#2563EB',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
        elevation: 3,
    },

    dayName: {
        fontSize: 12,
        fontWeight: '500',
        color: '#8993A4',
    },

    dayNumber: {
        fontSize: 17,
        fontWeight: '700',
        color: '#202B3C',
    },

    selectedText: {
        color: '#FFFFFF',
    }
});
