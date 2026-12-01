import { StyleSheet, Text, View } from "react-native";

type Lesson = {
    id: string;
    startTime: string;
    endTime: string;
    subject: string;
    room: string;
};

type ScheduleProps = {
    FilteredLessons: Lesson[];
};

export default function Schedule({ FilteredLessons }: ScheduleProps) {
    return (
        <View style={styles.section}>
            <View style={styles.sectionHeader}>
                <View>
                    <Text style={styles.sectionTitle}>Mijn rooster</Text>
                    <Text style={styles.sectionSubtitle}>
                        {FilteredLessons.length} lessen gepland
                    </Text>
                </View>
            </View>

            {FilteredLessons.length > 0 ? (
                FilteredLessons.map((lesson) => (
                    <View key={lesson.id} style={styles.lessonRow}>
                        <View style={styles.lessonTime}>
                            <Text style={styles.startTime}>
                                {lesson.startTime}
                            </Text>

                            <Text style={styles.endTime}>
                                {lesson.endTime}
                            </Text>
                        </View>

                        <View style={styles.lessonCard}>
                            <View style={styles.lessonAccent} />

                            <View style={styles.lessonContent}>
                                <Text style={styles.lessonSubject}>
                                    {lesson.subject}
                                </Text>

                                <View style={styles.roomContainer}>
                                    <Text style={styles.roomText}>
                                        Lokaal {lesson.room}
                                    </Text>
                                </View>
                            </View>
                        </View>
                    </View>
                ))
            ) : (
                <View style={styles.emptyCard}>
                    <Text style={styles.emptyTitle}>
                        Geen lessen gepland
                    </Text>
                    <Text style={styles.emptyText}>
                        Je hebt deze dag geen lessen op je rooster.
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

    lessonRow: {
        flexDirection: 'row',
        alignItems: 'stretch',
        gap: 12,
    },

    lessonTime: {
        width: 58,
        justifyContent: 'center',
        gap: 5,
    },

    startTime: {
        fontSize: 14,
        fontWeight: '700',
        color: '#344054',
    },

    endTime: {
        fontSize: 12,
        color: '#8993A4',
    },

    lessonCard: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderRadius: 13,
        overflow: 'hidden',
        minHeight: 76,
        shadowColor: '#202B3C',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 5,
        elevation: 1,
    },

    lessonAccent: {
        width: 4,
        backgroundColor: '#2563EB',
    },

    lessonContent: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 14,
        paddingVertical: 12,
        gap: 7,
    },

    lessonSubject: {
        fontSize: 14,
        fontWeight: '600',
        color: '#202B3C',
    },

    roomContainer: {
        alignSelf: 'flex-start',
        backgroundColor: '#F1F5F9',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },

    roomText: {
        fontSize: 11,
        color: '#64748B',
        fontWeight: '500',
    },

    emptyCard: {
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderRadius: 13,
        alignItems: 'center',
        gap: 6,
    },

    emptyTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#344054',
    },

    emptyText: {
        fontSize: 12,
        color: '#8993A4',
        textAlign: 'center',
    },
});
