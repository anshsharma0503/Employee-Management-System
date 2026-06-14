function TaskTable({ tasks }) {
  const statusClasses = {
    new: "bg-primary-light text-primary",
    active: "bg-warning-light text-warning-hover",
    completed: "bg-success-light text-success-hover",
    failed: "bg-danger-light text-danger-hover",
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto shadow-sm mt-4">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr>
            <th className="px-5 py-4 border-b border-slate-200 bg-slate-50 text-slate-900 font-semibold text-xs uppercase tracking-wider">
              Task
            </th>
            <th className="px-5 py-4 border-b border-slate-200 bg-slate-50 text-slate-900 font-semibold text-xs uppercase tracking-wider">
              Assigned To
            </th>
            <th className="px-5 py-4 border-b border-slate-200 bg-slate-50 text-slate-900 font-semibold text-xs uppercase tracking-wider">
              Category
            </th>
            <th className="px-5 py-4 border-b border-slate-200 bg-slate-50 text-slate-900 font-semibold text-xs uppercase tracking-wider">
              Due Date
            </th>
            <th className="px-5 py-4 border-b border-slate-200 bg-slate-50 text-slate-900 font-semibold text-xs uppercase tracking-wider">
              Status
            </th>
          </tr>
        </thead>

        <tbody>
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <tr key={task.id} className="hover:bg-slate-50">
                <td className="px-5 py-4 border-b border-slate-200 text-[14.5px] text-slate-600 align-top">
                  <strong className="block text-slate-900 font-bold mb-1.5">
                    {task.title}
                  </strong>
                  <span className="block text-slate-500 text-sm">
                    {task.description}
                  </span>
                </td>
                <td className="px-5 py-4 border-b border-slate-200 text-[14.5px] text-slate-600 align-top">
                  {task.assignedTo}
                </td>
                <td className="px-5 py-4 border-b border-slate-200 text-[14.5px] text-slate-600 align-top">
                  {task.category}
                </td>
                <td className="px-5 py-4 border-b border-slate-200 text-[14.5px] text-slate-600 align-top">
                  {task.dueDate}
                </td>
                <td className="px-5 py-4 border-b border-slate-200 text-[14.5px] text-slate-600 align-top">
                  <span
                    className={`inline-flex items-center justify-center px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      statusClasses[task.status] || ""
                    }`}
                  >
                    {task.status}
                  </span>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                className="text-center text-slate-500 py-10 px-5 font-medium text-[15px]"
                colSpan="5"
              >
                No tasks found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TaskTable;