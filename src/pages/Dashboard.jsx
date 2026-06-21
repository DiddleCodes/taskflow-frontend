import { useState, useEffect, useCallback } from 'react';
import { Plus } from 'lucide-react';
import Navbar from '../components/Navbar';
import StatsBar from '../components/StatsBar';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import FilterBar from '../components/FilterBar';
import EmptyState from '../components/EmptyState';
import { useTasks } from '../hooks/useTasks';

const DEFAULT_FILTERS = { status: '', priority: '', search: '', page: 1, limit: 10 };

const Dashboard = () => {
  const {
    tasks, stats, pagination, loading,
    fetchTasks, fetchStats, createTask, updateTask, deleteTask,
  } = useTasks();

  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [modal, setModal] = useState({ open: false, task: null });

  const refresh = useCallback(() => {
    const active = Object.fromEntries(
      Object.entries(filters).filter(([, v]) => v !== '' && v !== null)
    );
    fetchTasks(active);
    fetchStats();
  }, [filters, fetchTasks, fetchStats]);

  useEffect(() => { refresh(); }, [filters]);

  const handleSave = async (data) => {
    if (modal.task) {
      await updateTask(modal.task.id, data);
    } else {
      await createTask(data);
    }
    refresh();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    await deleteTask(id);
    refresh();
  };

  const handleStatusChange = async (id, status) => {
    await updateTask(id, { status });
    refresh();
  };

  const hasFilters = !!(filters.search || filters.status || filters.priority);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">

        {/* Page header */}
        <div className="flex items-start justify-between mb-7">
          <div>
            <h1 className="text-xl font-bold text-slate-900">My workspace</h1>
            <p className="text-sm text-slate-400 mt-0.5">
              {pagination
                ? `${pagination.total} task${pagination.total !== 1 ? 's' : ''} total`
                : 'Loading...'}
            </p>
          </div>
          <button
            onClick={() => setModal({ open: true, task: null })}
            className="btn-primary"
          >
            <Plus size={15} />
            New task
          </button>
        </div>

        {/* Stats */}
        <StatsBar stats={stats} />

        {/* Filters */}
        <FilterBar
          filters={filters}
          onChange={setFilters}
          onReset={() => setFilters(DEFAULT_FILTERS)}
        />

        {/* Task list */}
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card p-4 h-16 animate-pulse bg-slate-100" />
            ))}
          </div>
        ) : tasks.length === 0 ? (
          <EmptyState filtered={hasFilters} />
        ) : (
          <div className="space-y-2.5">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={(t) => setModal({ open: true, task: t })}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {pagination && pagination.total_pages > 1 && (
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100">
            <p className="text-xs text-slate-400">
              Page {pagination.page} of {pagination.total_pages}
            </p>
            <div className="flex gap-2">
              <button
                disabled={filters.page <= 1}
                onClick={() => setFilters((f) => ({ ...f, page: f.page - 1 }))}
                className="btn-ghost border border-slate-200 text-sm disabled:opacity-40"
              >
                Previous
              </button>
              <button
                disabled={filters.page >= pagination.total_pages}
                onClick={() => setFilters((f) => ({ ...f, page: f.page + 1 }))}
                className="btn-ghost border border-slate-200 text-sm disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </main>

      {modal.open && (
        <TaskModal
          task={modal.task}
          onClose={() => setModal({ open: false, task: null })}
          onSave={handleSave}
        />
      )}
    </div>
  );
};

export default Dashboard;
