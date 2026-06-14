function TaskCard({
  id,
  title,
  description,
  category,
  dueDate,
  status,
  onStatusChange,
}) {
  const borderTopColors = {
    new: "border-t-primary",
    active: "border-t-warning",
    completed: "border-t-success",
    failed: "border-t-danger",
  };

  const badgeColors = {
    new: "bg-primary-light text-primary",
    active: "bg-warning-light text-warning-hover",
    completed: "bg-success-light text-success-hover",
    failed: "bg-danger-light text-danger-hover",
  };

  return (
    <article
      className={`bg-white border border-slate-200 border-t-4 rounded-xl p-6 shadow-sm flex flex-col transition-all duration-250 hover:-translate-y-1 hover:shadow-md ${
        borderTopColors[status] || "border-t-slate-400"
      }`}
    >
      <div className="flex justify-between gap-3 items-center mb-4">
        <span className="bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full text-xs font-bold">
          {category}
        </span>
        <span
          className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
            badgeColors[status] || ""
          }`}
        >
          {status}
        </span>
      </div>

      <h3 className="m-0 mb-2.5 text-lg font-bold text-slate-900">{title}</h3>
      <p className="m-0 mb-6 text-slate-700 text-[14.5px] leading-relaxed flex-grow">
        {description}
      </p>

      <div className="flex justify-between items-center mt-auto border-t border-slate-200 pt-4 gap-3">
        <small className="text-slate-500 text-xs font-medium">
          Due: {dueDate}
        </small>

        <div className="flex gap-2">
          {status === "new" && (
            <button
              className="border-0 px-3.5 py-1.5 rounded-md font-semibold text-xs cursor-pointer text-white transition-colors duration-150 bg-primary hover:bg-primary-hover"
              onClick={() => onStatusChange(id, "active")}
            >
              Accept
            </button>
          )}

          {status === "active" && (
            <>
              <button
                className="border-0 px-3.5 py-1.5 rounded-md font-semibold text-xs cursor-pointer text-white transition-colors duration-150 bg-success hover:bg-success-hover"
                onClick={() => onStatusChange(id, "completed")}
              >
                Complete
              </button>
              <button
                className="border-0 px-3.5 py-1.5 rounded-md font-semibold text-xs cursor-pointer text-white transition-colors duration-150 bg-danger hover:bg-danger-hover"
                onClick={() => onStatusChange(id, "failed")}
              >
                Fail
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}

export default TaskCard;