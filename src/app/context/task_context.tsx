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
};

export const TaskContext = createContext<TaskContextType | null>(null);

export function TaskProvider({ children }: { children: React.ReactNode }) {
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

    return (
        <TaskContext.Provider 
            value={{ 
                tasks, 
                setTasks, 
                toggleTask, 
                addTask,
                deleteTask,
            }}>
            {children}
        </TaskContext.Provider>
    )
}