import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const TaskModal = ({ task, onClose, onSave }) => {
  const [form, setForm] = useState({
    title: '', description: '', due_date: '', priority: 'medium', status: 'todo',
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState([]);

  useEffect(() => {
    if (task) {
      setForm({
        title: task.title || '',
        description: task.description || '',
        due_date: task.due_date ? task.due_date.split('T')[0] : '',
        priority: task.priority || 'medium',
        status: task.status || 'todo',
      });
    }
  }, [task]);

  const handle = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors([]);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) { setErrors(['Title is required']); return; }
    setLoading(true);
    try {
      await onSave({ ...form, due_date: form.due_date || null, description: form.description || null });
      onClose();
    } catch (err) {
      setErrors(err.response?.data?.errors || [err.response?.data?.message || 'Something went wrong']);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-navy-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-modal w-full max-w-md animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div>
            <h2 className="font-bold text-slate-900 text-base">
              {task ? 'Edit task' : 'New task'}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {task ? 'Update task details' : 'Add a new task to your list'}
            </p>
          </div>
          <button onClick={onClose} className="btn-ghost p-2 text-slate-400 hover:text-slate-600">
            <X size={16} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={submit} className="px-6 py-5 space-y-4">
          {errors.length > 0 && (
            <div className="bg-red-50 border border-red-100 rounded-lg px-4 py-3">
              {errors.map((e, i) => (
                <p key={i} className="text-sm text-red-600">{e}</p>
              ))}
            </div>
          )}

          <div>
            <label className="input-label">Title *</label>
            <input name="title" value={form.title} onChange={handle} className="input" placeholder="What needs to be done?" autoFocus />
          </div>

          <div>
            <label className="input-label">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handle}
              rows={3}
              className="input resize-none"
              placeholder="Add more detail (optional)"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="input-label">Priority</label>
              <select name="priority" value={form.priority} onChange={handle} className="input">
                <option value="low">🟢 Low</option>
                <option value="medium">🟡 Medium</option>
                <option value="high">🔴 High</option>
              </select>
            </div>
            <div>
              <label className="input-label">Status</label>
              <select name="status" value={form.status} onChange={handle} className="input">
                <option value="todo">To Do</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          <div>
            <label className="input-label">Due date</label>
            <input type="date" name="due_date" value={form.due_date} onChange={handle} className="input" />
          </div>

          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose} className="btn-ghost flex-1 border border-slate-200">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary flex-1">
              {loading ? 'Saving...' : task ? 'Save changes' : 'Create task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
