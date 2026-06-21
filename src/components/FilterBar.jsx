import { Search, X, SlidersHorizontal } from 'lucide-react';

const FilterBar = ({ filters, onChange, onReset }) => {
  const hasFilters = filters.search || filters.status || filters.priority;

  return (
    <div className="flex flex-wrap gap-2 mb-5">
      {/* Search */}
      <div className="relative flex-1 min-w-[200px]">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search tasks..."
          value={filters.search || ''}
          onChange={(e) => onChange({ ...filters, search: e.target.value, page: 1 })}
          className="input pl-9 text-sm h-9"
        />
      </div>

      {/* Status filter */}
      <div className="relative">
        <select
          value={filters.status || ''}
          onChange={(e) => onChange({ ...filters, status: e.target.value, page: 1 })}
          className="input w-auto h-9 text-sm cursor-pointer"
        >
          <option value="">All statuses</option>
          <option value="todo">To Do</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {/* Priority filter */}
      <div className="relative">
        <select
          value={filters.priority || ''}
          onChange={(e) => onChange({ ...filters, priority: e.target.value, page: 1 })}
          className="input w-auto h-9 text-sm cursor-pointer"
        >
          <option value="">All priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      {/* Clear filters */}
      {hasFilters && (
        <button
          onClick={onReset}
          className="btn-ghost h-9 text-sm text-slate-500 border border-slate-200"
        >
          <X size={13} />
          Clear
        </button>
      )}
    </div>
  );
};

export default FilterBar;