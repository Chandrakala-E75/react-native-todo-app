import React, {createContext, useState, useContext, useEffect} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// TypeScript interface defining the structure of a Task object
interface Task {
  id: string;
  title: string;
  description: string;
  dateTime: string;
  deadline: string;
  priority: string;
  completed: boolean;
}

// TypeScript interface for the Context API methods and data
interface TaskContextType {
  tasks: Task[];
  addTask: (task: Omit<Task, 'id' | 'completed'>) => void;
  deleteTask: (id: string) => void;
  toggleTask: (id: string) => void;
}

// Create Context for managing tasks globally across the app
const TaskContext = createContext<TaskContextType | undefined>(undefined);

// Storage key for AsyncStorage
const TASKS_STORAGE_KEY = '@tasks';

// Provider component that wraps the app and provides task management functionality
export const TaskProvider = ({children}: any) => {
  // State to store all tasks in the app
  const [tasks, setTasks] = useState<Task[]>([]);

  // Load tasks from AsyncStorage when app starts
  useEffect(() => {
    loadTasks();
  }, []);

  // Save tasks to AsyncStorage whenever tasks change
  useEffect(() => {
    if (tasks.length > 0 || tasks.length === 0) {
      saveTasks(tasks);
    }
  }, [tasks]);

  // Function to load tasks from AsyncStorage
  const loadTasks = async () => {
    try {
      const storedTasks = await AsyncStorage.getItem(TASKS_STORAGE_KEY);
      if (storedTasks !== null) {
        setTasks(JSON.parse(storedTasks));
      }
    } catch (error) {
      console.error('Error loading tasks:', error);
    }
  };

  // Function to save tasks to AsyncStorage
  const saveTasks = async (tasksToSave: Task[]) => {
    try {
      await AsyncStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasksToSave));
    } catch (error) {
      console.error('Error saving tasks:', error);
    }
  };

  // Function to add a new task to the list
  const addTask = (task: Omit<Task, 'id' | 'completed'>) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(), // Generate unique ID using timestamp
      completed: false, // New tasks are not completed by default
    };
    setTasks([newTask, ...tasks]); // Add new task at the beginning of the list
  };

  // Function to delete a task by its ID
  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Function to toggle task completion status (completed ↔ not completed)
  const toggleTask = (id: string) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? {...task, completed: !task.completed} : task,
      ),
    );
  };

  // Provide task data and functions to all child components
  return (
    <TaskContext.Provider value={{tasks, addTask, deleteTask, toggleTask}}>
      {children}
    </TaskContext.Provider>
  );
};

// Custom hook to access task context in any component
export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error('useTasks must be used within TaskProvider');
  return context;
};