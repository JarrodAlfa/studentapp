import { Ionicons } from "@react-native-vector-icons/ionicons";
import { useContext, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Footer from "./components/footer";
import { TaskContext, type Task } from "./context/task_context";

export default function TaskIndex() {
    const taskContext = useContext(TaskContext);

    if (!taskContext) {
        throw new Error('TaskIndex must be used within TaskProvider')
    }

    const { tasks, toggleTask, addTask, deleteTask } = taskContext;

    const [title, setTitle] = useState('');
    const [deadline, setDeadline] = useState('');
    const [date, setDate] = useState('');
    const [priority, setPriority] = useState<'high' | 'low'>('high');

    function isValidDate(value: string) {
    const date = new Date(`${value}T00:00:00`);

    return (
        /^\d{4}-\d{2}-\d{2}$/.test(value) &&
        !isNaN(date.getTime()) &&
        date.toISOString().slice(0, 10) === value
    );
}

    const handleAddTask = () => {
        if (!date.trim()) {
            Alert.alert('Missing date', 'Please enter a task date.')
            return;
        }

        if (!isValidDate(date)) {
            Alert.alert(
                'Invalid date',
                'Please enter a valid date in YYYY-MM-DD format.'
            );
            return;
        }

        if (!isValidDate(deadline)) {
            Alert.alert(
                'Invalid deadline date',
                'Please enter a valid date in YYYY-MM-DD format.'
            );
            return;
        }

        if (deadline < date) {
            Alert.alert(
                'Invalid deadline',
                'The deadline cannot be before the task date.'
            );
            return;
        }

        if (!title.trim()) {
            Alert.alert('Missing title', 'Please enter a task title.');
            return
        }

        const newTask: Task = {
            id: Date.now().toString(),
            date: date,
            title: title,
            deadline: deadline,
            priority: priority,
            completed: false,
        };

        addTask(newTask);

        setTitle('');
        setDeadline('')
        setDate('');
        setPriority('high')
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.formContainer}>
                <TextInput
                    placeholder="Task title"
                    value={title}
                    onChangeText={setTitle}
                    style={styles.formInput}
                    placeholderTextColor="#8993A4"
                />

                <TextInput
                    placeholder="Task date (YYYY-MM-DD)"
                    value={date}
                    onChangeText={setDate}
                    style={styles.formInput}
                    placeholderTextColor="#8993A4"
                    keyboardType="numbers-and-punctuation"
                />

                <TextInput
                    placeholder="Deadline (YYYY-MM-DD)"
                    value={deadline}
                    onChangeText={setDeadline}
                    style={styles.formInput}
                    placeholderTextColor="#8993A4"
                    keyboardType="numbers-and-punctuation"
                />

                <View style={styles.priorityRow}>
                    <Pressable
                        onPress={() => setPriority('high')}
                        style={({ pressed }) => [
                            styles.priorityButton,
                            priority === 'high' && styles.selectedHighPriority,
                            pressed && styles.pressedButton,
                        ]}
                        accessibilityRole="button"
                        accessibilityState={{ selected: priority === 'high' }}
                    >
                        <Text style={[
                            styles.priorityButtonText,
                            priority === 'high' && styles.selectedHighText,
                        ]}>High Priority</Text>
                    </Pressable>

                    <Pressable
                        onPress={() => setPriority('low')}
                        style={({ pressed }) => [
                            styles.priorityButton,
                            priority === 'low' && styles.selectedLowPriority,
                            pressed && styles.pressedButton,
                        ]}
                        accessibilityRole="button"
                        accessibilityState={{ selected: priority === 'low' }}
                    >
                        <Text style={[
                            styles.priorityButtonText,
                            priority === 'low' && styles.selectedLowText,
                        ]}>Low Priority</Text>
                    </Pressable>
                </View>

                <Pressable
                    onPress={handleAddTask}
                    style={({ pressed }) => [
                        styles.formButton,
                        pressed && styles.pressedButton,
                    ]}
                    accessibilityRole="button"
                >
                    <Ionicons name="add" size={20} color="#FFFFFF" />
                    <Text style={styles.formButtonText}>Add task</Text>
                </Pressable>
            </View>
            <ScrollView style={styles.scrollContent}>
                {tasks.map((task) => (
                    <View key={task.id} style={styles.taskCard}>
                        <Pressable
                            onPress={() => toggleTask(task.id)}
                            style={[
                                styles.checkbox,
                                task.completed && styles.checkedCheckbox,
                            ]}
                            accessibilityRole="checkbox"
                            accessibilityState={{ checked: task.completed }}
                            accessibilityLabel={task.title}
                        >
                            {task.completed && (
                                <Text style={styles.checkmark}>✓</Text>
                            )}
                        </Pressable>

                        <View style={styles.taskInfo}>
                            <Text style={[
                                styles.taskTitle,
                                task.completed && styles.completedTask
                            ]}>
                                {task.title}
                            </Text>

                            <Text style={styles.taskDeadline}>
                                {task.deadline}
                            </Text>
                        </View>

                        <View
                            style={[
                                styles.priorityBadge,
                                task.priority === 'high'
                                    ? styles.highPriority
                                    : styles.lowPriority,
                            ]}
                        >
                            <Text
                                style={[
                                    styles.priorityText,
                                    task.priority === 'high'
                                        ? styles.highPriorityText
                                        : styles.lowPriorityText,
                                ]}
                            >
                                {task.priority === 'high' ? 'Hoog' : 'Laag'}
                            </Text>
                        </View>

                        <Pressable onPress={() => Alert.alert(
                            'Delete this task',
                            'Are you sure you want to delete this task?',
                            [
                                {
                                    text: 'Cancel',
                                    style: 'cancel',
                                },
                                {
                                    text: 'Delete',
                                    style: 'destructive',
                                    onPress: () => deleteTask(task.id)

                                }
                            ],
                            { cancelable: true }
                        )}>
                            <Ionicons
                                name='trash'
                                size={24}
                                color='#4C7CF3'
                            />
                        </Pressable>
                    </View>
                ))}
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

    formContainer: {
        paddingHorizontal: 20,
        paddingTop: 16,
        gap: 10,
    },

    formInput: {
        height: 44,
        paddingHorizontal: 12,
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#C8CFD9',
        color: '#202B3C',
    },

    priorityRow: {
        flexDirection: 'row',
        gap: 10,
    },
    priorityButton: {
        flex: 1,
        minHeight: 44,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#C8CFD9',
    },
    selectedHighPriority: {
        backgroundColor: '#FDECEC',
        borderColor: '#C94444',
        borderWidth: 1.5,
    },
    selectedLowPriority: {
        backgroundColor: '#EAF5EE',
        borderColor: '#398451',
        borderWidth: 1.5,
    },
    pressedButton: {
        opacity: 0.7,
    },
    priorityButtonText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#202B3C',
    },
    selectedHighText: {
        color: '#C94444',
    },
    selectedLowText: {
        color: '#398451',
    },

    formButton: {
        flexDirection: 'row',
        gap: 6,
        minHeight: 48,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#4C7CF3',
        borderRadius: 12,
    },
    formButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#FFFFFF',
    },

    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 35,
    },

    section: {
        gap: 13,
        marginBottom: 30,
    },

    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 2,
    },

    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#202B3C',
    },

    sectionSubtitle: {
        fontSize: 12,
        color: '#8993A4',
        marginTop: 4,
    },

    taskCard: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        padding: 14,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        marginBottom: 15,
    },
    checkbox: {
        width: 22,
        height: 22,
        borderWidth: 1.5,
        borderColor: '#C8CFD9',
        borderRadius: 6,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkedCheckbox: {
        backgroundColor: '#4C7CF3',
        borderColor: '#4C7CF3',
    },
    checkmark: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '700',
    },
    taskInfo: {
        flex: 1,
    },
    taskTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#202B3C',
    },
    completedTask: {
        textDecorationLine: 'line-through',
        color: '#8993A4',
    },
    taskDeadline: {
        fontSize: 12,
        color: '#8993A4',
        marginTop: 4,
    },
    priorityBadge: {
        paddingHorizontal: 9,
        paddingVertical: 5,
        borderRadius: 10,
    },
    highPriority: {
        backgroundColor: '#FDECEC',
    },
    lowPriority: {
        backgroundColor: '#EAF5EE',
    },
    priorityText: {
        fontSize: 11,
        fontWeight: '600',
    },
    highPriorityText: {
        color: '#C94444',
    },
    lowPriorityText: {
        color: '#398451',
    },
    emptyCard: {
        padding: 18,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        alignItems: 'center',
    },
    emptyTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#202B3C',
    },
    emptyText: {
        fontSize: 12,
        color: '#8993A4',
        marginTop: 5,
    },
});