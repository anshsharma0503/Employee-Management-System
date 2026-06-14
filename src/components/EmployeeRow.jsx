function EmployeeRow({
  id,
  name,
  role,
  department,
  email,
  onEditEmployee,
  onDeleteEmployee,
}) {
  return (
    <tr className="hover:bg-slate-50">
      <td className="px-5 py-4 border-b border-slate-200 text-[14.5px] text-slate-600 align-middle">
        {name}
      </td>
      <td className="px-5 py-4 border-b border-slate-200 text-[14.5px] text-slate-600 align-middle">
        {role}
      </td>
      <td className="px-5 py-4 border-b border-slate-200 text-[14.5px] text-slate-600 align-middle">
        {department}
      </td>
      <td className="px-5 py-4 border-b border-slate-200 text-[14.5px] text-slate-600 align-middle">
        {email}
      </td>
      <td className="px-5 py-4 border-b border-slate-200 text-[14.5px] text-slate-600 align-middle flex gap-2">
        <button
          onClick={() =>
            onEditEmployee({
              id,
              name,
              role,
              department,
              email,
            })
          }
          className="border-0 bg-primary-light text-primary px-3 py-1.5 rounded-md cursor-pointer font-semibold text-xs transition-colors duration-150 hover:bg-primary hover:text-white"
        >
          Edit
        </button>

        <button
          onClick={() => onDeleteEmployee(id)}
          className="border-0 bg-danger-light text-danger px-3 py-1.5 rounded-md cursor-pointer font-semibold text-xs transition-colors duration-150 hover:bg-danger hover:text-white"
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

export default EmployeeRow;