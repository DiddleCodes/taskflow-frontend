import { ClipboardList, Zap, CheckCircle2, AlertCircle } from 'lucide-react';

const StatCard = ({ icon: Icon, label, value, iconClass, valueClass }) => (
  <div className="stat-card">
    <div className="flex items-center justify-between">
      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{label}</span>
      <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${iconClass}`}>
        <Icon size={14} />
      </div>
    </div>
    <p className={`text-2xl font-bold mt-1 ${valueClass}`}>{value ?? '—'}</p>
  </div>
);

const StatsBar = ({ stats }) => {
  if (!stats) return null;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
      <StatCard
        icon={ClipboardList}
        label="To Do"
        value={stats.todo}
        iconClass="bg-slate-100 text-slate-500"
        valueClass="text-slate-800"
      />
      <StatCard
        icon={Zap}
        label="In Progress"
        value={stats.in_progress}
        iconClass="bg-indigo-50 text-indigo-500"
        valueClass="text-indigo-700"
      />
      <StatCard
        icon={CheckCircle2}
        label="Completed"
        value={stats.completed}
        iconClass="bg-emerald-50 text-emerald-500"
        valueClass="text-emerald-700"
      />
      <StatCard
        icon={AlertCircle}
        label="Overdue"
        value={stats.overdue}
        iconClass="bg-red-50 text-red-400"
        valueClass="text-red-600"
      />
    </div>
  );
};

export default StatsBar;
