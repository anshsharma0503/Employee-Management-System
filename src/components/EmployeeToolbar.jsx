function EmployeeToolbar({
  searchText,
  showEmployeeForm,
  onSearchChange,
  onToggleForm,
}) {
  return (
    <div className="flex justify-between items-center flex-wrap gap-4 border-b border-slate-200 pb-4 mt-10 max-[900px]:flex-col max-[900px]:items-start">
      <div>
        <h2 className="m-0 text-xl font-bold text-slate-900 tracking-tight">
          Employees
        </h2>
        <p className="m-0 mt-1 text-slate-500 text-sm">
          Manage employee records and department details.
        </p>
      </div>

      <div className="flex gap-3 items-center flex-wrap max-[900px]:w-full max-[900px]:justify-start">
        <input
          type="text"
          placeholder="Search employees..."
          value={searchText}
          onChange={onSearchChange}
          className="border border-slate-200 rounded-md px-3.5 py-2.5 text-slate-900 bg-white text-sm outline-none transition-all duration-150 focus:border-primary focus:ring-3 focus:ring-primary-light w-[260px] max-[900px]:w-full"
        />

        <button
          onClick={onToggleForm}
          className="bg-primary text-white border-0 px-4 py-2.5 rounded-md font-semibold text-sm cursor-pointer whitespace-nowrap transition-all duration-150 hover:bg-primary-hover hover:-translate-y-[1px] max-[900px]:w-full max-[900px]:justify-center max-[900px]:text-center"
        >
          {showEmployeeForm ? "Close Form" : "Add Employee"}
        </button>
      </div>
    </div>
  );
}

export default EmployeeToolbar;