import { Pressable, StyleSheet, Text, View } from "react-native";
import { type Task } from "../context/task_context";

type TasksProps = {
    filteredTasks: Task[];
    toggleTask: (id: string) => void;
};

export default function Schedule({ filteredTasks, toggleTask }: TasksProps) {
    return (
        <View style={styles.section}>
            <View style={styles.sectionHeader}>
                <View>
                    <Text style={styles.sectionTitle}>Mijn taken</Text>
                    <Text style={styles.sectionSubtitle}>
                        {filteredTasks.filter((task) => !task.completed).length}{' '} taken openstaand
                    </Text>
                </View>
            </View>

            {filteredTasks.length > 0 ? (
                filteredTasks.map((task) => (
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
                            <Text
                                style={[
                                    styles.taskTitle,
                                    task.completed && styles.completedTask,
                                ]}
                            >
                                {task.title}
                            </Text>
                            <Text style={styles.taskDeadline}>
                                Deadline: {task.deadline}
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
                    </View>
                ))
            ) : (
                <View style={styles.emptyCard}>
                    <Text style={styles.emptyTitle}>Geen taken gepland</Text>
                    <Text style={styles.emptyText}>
                        Je hebt geen taken voor deze dag.
                    </Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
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
