import { createContext, useState, useEffect } from 'react';
import * as taskService from '../services/taskService';

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await taskService.getTasks();
      setTasks(data);
    } catch (err) {
      setError('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (title) => {
    const newTask = await taskService.createTask(title);
    setTasks((prev) => [newTask, ...prev]);
  };

  const removeTask = async (id) => {
    await taskService.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t._id !== id));
  };

  const toggleTask = async (id) => {
    const updated = await taskService.toggleTask(id);
    setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
  };

  return (
    <TaskContext.Provider value={{ tasks, loading, error, addTask, removeTask, toggleTask }}>
      {children}
    </TaskContext.Provider>
  );
};