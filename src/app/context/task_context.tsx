import { createContext, useState } from 'react';

export type Task = {
    id: string;
    date: string;
    title: string;
    deadline: string;
    priority: 'high' | 'low';
    completed: boolean;
};

type TaskContextType = {
    tasks: Task[];
    setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
    toggleTask: (id: string) => void;
    addTask: (task: Task) => void;
    deleteTask: (id: string) => void;
    updateTask: (updatedTask: Task) => void;
};

export const TaskContext = createContext<TaskContextType | null>(null);

export function TaskProvider({ children }: { children: React.ReactNode }) {
    const [tasks, setTasks] = useState<Task[]>([
        {
            id: '1',
            date: '2026-12-07',
            title: 'Frontend-opdracht afronden',
            deadline: '2026-12-09',
            priority: 'high',
            completed: false,
        },
        {
            id: '2',
            date: '2026-12-07',
            title: 'Projectplanning bijwerken',
            deadline: '2026-12-11',
            priority: 'low',
            completed: true,
        },
        {
            id: '3',
            date: '2026-12-08',
            title: 'Projectdocument afronden',
            deadline: '2026-12-09',
            priority: 'high',
            completed: false,
        },
        {
            id: '4',
            date: '2026-12-08',
            title: 'Database-oefeningen maken',
            deadline: '2026-12-10',
            priority: 'high',
            completed: false,
        },
        {
            id: '5',
            date: '2026-12-09',
            title: 'Website testen op mobiel',
            deadline: '2026-12-11',
            priority: 'low',
            completed: false,
        },
        {
            id: '6',
            date: '2026-12-10',
            title: 'Wireframes voor UX Design maken',
            deadline: '2026-12-14',
            priority: 'high',
            completed: false,
        },
        {
            id: '7',
            date: '2026-12-10',
            title: 'React Native-documentatie lezen',
            deadline: '2026-12-15',
            priority: 'low',
            completed: true,
        },
        {
            id: '8',
            date: '2026-12-11',
            title: 'Projectvoortgang bespreken',
            deadline: '2026-12-11',
            priority: 'high',
            completed: false,
        },
    ]);

    const toggleTask = (id: string) => {
        setTasks((previousTasks) =>
        previousTasks.map((task) =>
            task.id === id
            ? { ...task, completed: !task.completed }
            : task
        )
        );
    };

    const addTask = (task: Task) => {
        setTasks((previousTasks) => [
            ...previousTasks,
            task
        ])
    }

    const deleteTask = (id: string) => {
        setTasks((previousTasks) => 
            previousTasks.filter((task) => task.id !== id)
        )
    }

    const updateTask = (updatedTask: Task) => {
        setTasks((previousTasks) => 
            previousTasks.map((task) => 
                task.id === updatedTask.id ? updatedTask : task
            )
        );
    }

    return (
        <TaskContext.Provider 
            value={{ 
                tasks, 
                setTasks, 
                toggleTask, 
                addTask,
                deleteTask,
                updateTask,
            }}>
            {children}
        </TaskContext.Provider>
    )
}