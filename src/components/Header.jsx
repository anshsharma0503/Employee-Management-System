function Header({ title, email, role, isAdmin, onLogout, onResetData }) {
  return (
    <header className="bg-slate-900 text-white px-8 py-4 flex justify-between items-center flex-wrap gap-4 shadow-md sticky top-0 z-50 max-[900px]:px-5">
      <div className="flex items-center">
        <h1 className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          {title}
        </h1>
      </div>

      <nav className="flex gap-6 max-[600px]:w-full max-[600px]:justify-around">
        <a
          href="#dashboard-top"
          className="text-slate-400 no-underline font-medium text-sm transition-colors duration-150 hover:text-white"
        >
          Dashboard
        </a>
        {isAdmin && (
          <a
            href="#employee-section"
            className="text-slate-400 no-underline font-medium text-sm transition-colors duration-150 hover:text-white"
          >
            Employees
          </a>
        )}
        {isAdmin && (
          <a
            href="#task-section"
            className="text-slate-400 no-underline font-medium text-sm transition-colors duration-150 hover:text-white"
          >
            Tasks
          </a>
        )}
      </nav>

      <div className="flex items-center gap-3 flex-wrap max-[600px]:w-full max-[600px]:justify-between">
        <span className="text-sm text-slate-300 font-medium">{email}</span>
        <span className="bg-slate-700 text-slate-100 px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
          {role}
        </span>
        <button
          className="border border-slate-700 bg-transparent text-slate-300 px-3.5 py-2 rounded-md cursor-pointer font-semibold text-xs transition-colors duration-150 hover:bg-slate-800 hover:text-white hover:border-slate-600"
          onClick={onResetData}
          title="Reset to sample data"
        >
          Reset Data
        </button>
        <button
          className="border-0 bg-danger text-white px-3.5 py-2 rounded-md cursor-pointer font-semibold text-xs transition-all duration-150 hover:bg-danger-hover hover:-translate-y-[1px]"
          onClick={onLogout}
        >
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;