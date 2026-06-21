const AuthLayout = ({ children, mode }) => {
  return (
    <div className="min-h-screen flex">
      {/* Left panel — brand */}
      <div className="hidden lg:flex lg:w-1/2 bg-navy-900 flex-col justify-between p-12 relative overflow-hidden">
        {/* Geometric background pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Accent orb */}
        <div className="absolute top-1/3 -left-20 w-80 h-80 bg-indigo-600 rounded-full opacity-20 blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-60 h-60 bg-indigo-400 rounded-full opacity-10 blur-3xl" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 4h12M2 8h8M2 12h10" stroke="white" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="text-white font-bold text-lg tracking-tight">TaskFlow</span>
        </div>

        {/* Hero text */}
        <div className="relative z-10 space-y-6">
          <div className="space-y-3">
            <p className="text-indigo-400 text-xs font-semibold uppercase tracking-widest">
              Built for focus
            </p>
            <h1 className="text-white text-4xl font-bold leading-tight">
              Everything you need to<br />
              <span className="text-indigo-400">ship on time.</span>
            </h1>
            <p className="text-slate-400 text-base leading-relaxed max-w-sm">
              Manage tasks, track priorities, and stay on top of deadlines — all in one clean workspace.
            </p>
          </div>

          {/* Feature list */}
          <div className="space-y-3">
            {[
              'Filter by status, priority, and keywords',
              'Real-time progress tracking dashboard',
              'Secure JWT authentication',
            ].map((f) => (
              <div key={f} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center shrink-0">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M2 5l2 2 4-4" stroke="#818cf8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span className="text-slate-400 text-sm">{f}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10">
          <p className="text-slate-600 text-xs">© 2026 TaskFlow. Built with Node.js + React.</p>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-slate-50">
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M2 4h12M2 8h8M2 12h10" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="text-slate-900 font-bold text-base">TaskFlow</span>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
