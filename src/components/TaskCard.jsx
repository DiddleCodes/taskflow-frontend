import { Pencil, Trash2, Calendar, Clock } from 'lucide-react';

const formatDate = (d) =>
  d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : null;

const isOverdue = (d, status) =>
  d && status !== 'completed' && new Date(d) < new Date();

const STATUS_LABELS = { todo: 'To Do', in_progress: 'In Progress', completed: 'Completed' };

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const overdue = isOverdue(task.due_date, task.status);

  return (
    <div
      className={`card p-4 flex gap-4 items-start hover:shadow-md transition-all duration-150 animate-fade-slide priority-${task.priority}`}
    >
      {/* Completion checkbox */}
      <button
        onClick={() =>
          onStatusChange(task.id, task.status === 'completed' ? 'todo' : 'completed')
        }
        className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-150 ${
          task.status === 'completed'
            ? 'bg-emerald-500 border-emerald-500'
            : 'border-slate-300 hover:border-indigo-400'
        }`}
      >
        {task.status === 'completed' && (
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M2 5l2 2 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3
              className={`text-sm font-semibold leading-snug ${
                task.status === 'completed'
                  ? 'line-through text-slate-400'
                  : 'text-slate-900'
              }`}
            >
              {task.title}
            </h3>
            {task.description && (
              <p className="text-xs text-slate-400 mt-1 line-clamp-1">{task.description}</p>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-0.5 shrink-0 opacity-0 group-hover:opacity-100">
            <button
              onClick={() => onEdit(task)}
              className="btn-ghost p-1.5 text-slate-400 hover:text-indigo-600"
              title="Edit"
            >
              <Pencil size={13} />
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="btn-ghost p-1.5 text-slate-400 hover:text-red-500"
              title="Delete"
            >
              <Trash2 size={13} />
            </button>
          </div>
        </div>

        {/* Meta row */}
        <div className="flex items-center gap-2 mt-2 flex-wrap">
          {/* Priority badge */}
          <span className={`badge badge-${task.priority}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${
              task.priority === 'high' ? 'bg-red-500' :
              task.priority === 'medium' ? 'bg-amber-500' : 'bg-emerald-500'
            }`} />
            {task.priority}
          </span>

          {/* Status select */}
          <select
            value={task.status}
            onChange={(e) => onStatusChange(task.id, e.target.value)}
            className={`badge border-0 cursor-pointer focus:outline-none focus:ring-1 focus:ring-indigo-300 rounded-full badge-${task.status}`}
          >
            <option value="todo">To Do</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          {/* Due date */}
          {task.due_date && (
            <span
              className={`flex items-center gap-1 text-xs font-medium ${
                overdue ? 'text-red-500' : 'text-slate-400'
              }`}
            >
              {overdue ? <Clock size={11} /> : <Calendar size={11} />}
              {overdue ? 'Overdue · ' : ''}{formatDate(task.due_date)}
            </span>
          )}
        </div>
      </div>

      {/* Edit / delete — always visible on mobile, hover on desktop */}
      <div className="flex items-center gap-0.5 sm:hidden">
        <button onClick={() => onEdit(task)} className="btn-ghost p-1.5 text-slate-400">
          <Pencil size={13} />
        </button>
        <button onClick={() => onDelete(task.id)} className="btn-ghost p-1.5 text-slate-400">
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
