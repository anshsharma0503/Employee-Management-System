function EmployeeForm({
  employeeForm,
  formError,
  editingEmployeeId,
  onChange,
  onSubmit,
  onCancel,
}) {
  return (
    <form
      className="bg-white border border-slate-200 rounded-xl p-6 mt-4 shadow-sm animate-slide-down"
      onSubmit={onSubmit}
    >
      <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
        <input
          type="text"
          name="name"
          placeholder="Employee name"
          value={employeeForm.name}
          onChange={onChange}
          className="border border-slate-200 rounded-md px-3.5 py-2.5 text-slate-900 bg-white text-sm outline-none transition-all duration-150 focus:border-primary focus:ring-3 focus:ring-primary-light"
        />

        <input
          type="text"
          name="role"
          placeholder="Role"
          value={employeeForm.role}
          onChange={onChange}
          className="border border-slate-200 rounded-md px-3.5 py-2.5 text-slate-900 bg-white text-sm outline-none transition-all duration-150 focus:border-primary focus:ring-3 focus:ring-primary-light"
        />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={employeeForm.department}
          onChange={onChange}
          className="border border-slate-200 rounded-md px-3.5 py-2.5 text-slate-900 bg-white text-sm outline-none transition-all duration-150 focus:border-primary focus:ring-3 focus:ring-primary-light"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={employeeForm.email}
          onChange={onChange}
          className="border border-slate-200 rounded-md px-3.5 py-2.5 text-slate-900 bg-white text-sm outline-none transition-all duration-150 focus:border-primary focus:ring-3 focus:ring-primary-light"
        />
      </div>

      {formError && (
        <p className="mt-3 mb-0 text-danger-hover font-semibold text-sm">
          {formError}
        </p>
      )}

      <div className="flex gap-3 mt-5 justify-start">
        <button
          type="submit"
          className="border-0 bg-success text-white px-4.5 py-2.5 rounded-md cursor-pointer font-semibold text-sm transition-colors duration-150 hover:bg-success-hover"
        >
          {editingEmployeeId ? "Update Employee" : "Save Employee"}
        </button>

        <button
          type="button"
          onClick={onCancel}
          className="border border-slate-200 bg-white text-slate-700 px-4.5 py-2.5 rounded-md cursor-pointer font-semibold text-sm transition-colors duration-150 hover:bg-slate-50 hover:border-slate-300"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default EmployeeForm;