const EmptyState = ({ filtered }) => (
  <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-slide">
    <svg width="120" height="100" viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-5">
      {/* Clipboard base */}
      <rect x="20" y="15" width="80" height="75" rx="8" fill="#f1f5f9" stroke="#e2e8f0" strokeWidth="2"/>
      {/* Clipboard top */}
      <rect x="40" y="8" width="40" height="16" rx="4" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1.5"/>
      <circle cx="60" cy="16" r="3" fill="#cbd5e1"/>
      {/* Lines */}
      <rect x="33" y="38" width="54" height="5" rx="2.5" fill="#e2e8f0"/>
      <rect x="33" y="51" width="40" height="5" rx="2.5" fill="#e2e8f0"/>
      <rect x="33" y="64" width="48" height="5" rx="2.5" fill="#e2e8f0"/>
      {/* Checkboxes */}
      <rect x="33" y="37" width="7" height="7" rx="2" fill="#c7d2fe" stroke="#a5b4fc" strokeWidth="1"/>
      <rect x="33" y="50" width="7" height="7" rx="2" fill="#c7d2fe" stroke="#a5b4fc" strokeWidth="1"/>
      <rect x="33" y="63" width="7" height="7" rx="2" fill="#c7d2fe" stroke="#a5b4fc" strokeWidth="1"/>
      {/* Plus circle */}
      <circle cx="92" cy="78" r="14" fill="#6366f1"/>
      <path d="M92 73v10M87 78h10" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>

    <h3 className="text-slate-700 font-semibold text-base mb-1">
      {filtered ? 'No tasks match your filters' : 'Your task list is empty'}
    </h3>
    <p className="text-slate-400 text-sm max-w-xs">
      {filtered
        ? 'Try adjusting or clearing your filters to see more tasks.'
        : 'Create your first task to start tracking your work.'}
    </p>
  </div>
);

export default EmptyState;
