function TaskForm({
  taskForm,
  taskError,
  employees,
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
          name="title"
          placeholder="Task title"
          value={taskForm.title}
          onChange={onChange}
          className="border border-slate-200 rounded-md px-3.5 py-2.5 text-slate-900 bg-white text-sm outline-none transition-all duration-150 focus:border-primary focus:ring-3 focus:ring-primary-light"
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={taskForm.category}
          onChange={onChange}
          className="border border-slate-200 rounded-md px-3.5 py-2.5 text-slate-900 bg-white text-sm outline-none transition-all duration-150 focus:border-primary focus:ring-3 focus:ring-primary-light"
        />

        <input
          type="date"
          name="dueDate"
          value={taskForm.dueDate}
          onChange={onChange}
          className="border border-slate-200 rounded-md px-3.5 py-2.5 text-slate-900 bg-white text-sm outline-none transition-all duration-150 focus:border-primary focus:ring-3 focus:ring-primary-light"
        />

        <select
          name="assignedTo"
          value={taskForm.assignedTo}
          onChange={onChange}
          className="border border-slate-200 rounded-md px-3.5 py-2.5 text-slate-900 bg-white text-sm outline-none transition-all duration-150 focus:border-primary focus:ring-3 focus:ring-primary-light"
        >
          <option value="">Assign to employee</option>
          {employees.map((employee) => (
            <option key={employee.id} value={employee.email}>
              {employee.name}
            </option>
          ))}
        </select>
      </div>

      <textarea
        name="description"
        placeholder="Task description"
        value={taskForm.description}
        onChange={onChange}
        className="w-full min-h-[100px] mt-4 resize-y border border-slate-200 rounded-md px-3.5 py-2.5 text-slate-900 bg-white text-sm outline-none transition-all duration-150 focus:border-primary focus:ring-3 focus:ring-primary-light"
      />

      {taskError && (
        <p className="mt-3 mb-0 text-danger-hover font-semibold text-sm">
          {taskError}
        </p>
      )}

      <div className="flex gap-3 mt-5 justify-start">
        <button
          type="submit"
          className="border-0 bg-success text-white px-4.5 py-2.5 rounded-md cursor-pointer font-semibold text-sm transition-colors duration-150 hover:bg-success-hover"
        >
          Create Task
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

export default TaskForm;