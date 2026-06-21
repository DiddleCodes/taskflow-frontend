import { useState, useCallback } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchTasks = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const res = await api.get('/tasks', { params });
      setTasks(res.data.data.tasks);
      setPagination(res.data.data.pagination);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
    try {
      const res = await api.get('/tasks/stats');
      setStats(res.data.data.stats);
    } catch { /* silent */ }
  }, []);

  const createTask = async (data) => {
    const res = await api.post('/tasks', data);
    toast.success('Task created');
    return res.data.data.task;
  };

  const updateTask = async (id, data) => {
    const res = await api.patch(`/tasks/${id}`, data);
    toast.success('Task updated');
    return res.data.data.task;
  };

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    toast.success('Task deleted');
  };

  return { tasks, stats, pagination, loading, fetchTasks, fetchStats, createTask, updateTask, deleteTask };
};
