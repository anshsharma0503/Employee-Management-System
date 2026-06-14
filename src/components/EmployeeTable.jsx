import EmployeeRow from "./EmployeeRow";

function EmployeeTable({ employees, onEditEmployee, onDeleteEmployee }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto shadow-sm mt-4">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr>
            <th className="px-5 py-4 border-b border-slate-200 bg-slate-50 text-slate-900 font-semibold text-xs uppercase tracking-wider">
              Name
            </th>
            <th className="px-5 py-4 border-b border-slate-200 bg-slate-50 text-slate-900 font-semibold text-xs uppercase tracking-wider">
              Role
            </th>
            <th className="px-5 py-4 border-b border-slate-200 bg-slate-50 text-slate-900 font-semibold text-xs uppercase tracking-wider">
              Department
            </th>
            <th className="px-5 py-4 border-b border-slate-200 bg-slate-50 text-slate-900 font-semibold text-xs uppercase tracking-wider">
              Email
            </th>
            <th className="px-5 py-4 border-b border-slate-200 bg-slate-50 text-slate-900 font-semibold text-xs uppercase tracking-wider">
              Action
            </th>
          </tr>
        </thead>

        <tbody>
          {employees.length > 0 ? (
            employees.map((employee) => (
              <EmployeeRow
                key={employee.id}
                id={employee.id}
                name={employee.name}
                role={employee.role}
                department={employee.department}
                email={employee.email}
                onEditEmployee={onEditEmployee}
                onDeleteEmployee={onDeleteEmployee}
              />
            ))
          ) : (
            <tr>
              <td
                className="text-center text-slate-500 py-10 px-5 font-medium text-[15px]"
                colSpan="5"
              >
                No employees found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeTable;