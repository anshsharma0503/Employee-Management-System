import { useState } from "react";
import StatCard from "./StatCard";
import EmployeeForm from "./EmployeeForm";
import EmployeeTable from "./EmployeeTable";
import EmployeeToolbar from "./EmployeeToolbar";
import TaskCard from "./TaskCard";
import TaskForm from "./TaskForm";
import TaskTable from "./TaskTable";

function Dashboard({
  currentUser,
  isAdmin,
  employeeList,
  setEmployeeList,
  taskList,
  setTaskList,
}) {
  const [searchText, setSearchText] = useState("");
  const [showEmployeeForm, setShowEmployeeForm] = useState(false);
  const [editingEmployeeId, setEditingEmployeeId] = useState(null);
  const [formError, setFormError] = useState("");
  const [employeeForm, setEmployeeForm] = useState({
    name: "",
    role: "",
    department: "",
    email: "",
  });

  const [showTaskForm, setShowTaskForm] = useState(false);
  const [taskError, setTaskError] = useState("");
  const [taskForm, setTaskForm] = useState({
    title: "",
    description: "",
    assignedTo: "",
    category: "",
    dueDate: "",
  });

  // Admin Task Filters
  const [taskSearch, setTaskSearch] = useState("");
  const [taskStatusFilter, setTaskStatusFilter] = useState("all");

  const employeeTasks = taskList.filter((task) => {
    return task.assignedTo === currentUser.email;
  });

  const adminStats = [
    {
      title: "Total Employees",
      value: employeeList.length,
      description: "Current employees in system",
      variant: "blue",
    },
    {
      title: "Total Tasks",
      value: taskList.length,
      description: "Tasks created by admin",
      variant: "green",
    },
    {
      title: "Completed Tasks",
      value: taskList.filter((task) => task.status === "completed").length,
      description: "Finished across employees",
      variant: "orange",
    },
  ];

  const employeeStats = [
    {
      title: "My Tasks",
      value: employeeTasks.length,
      description: "Assigned to you",
      variant: "blue",
    },
    {
      title: "Completed",
      value: employeeTasks.filter((task) => task.status === "completed").length,
      description: "Tasks finished",
      variant: "green",
    },
    {
      title: "Pending",
      value: employeeTasks.filter((task) => task.status !== "completed").length,
      description: "Tasks not completed yet",
      variant: "orange",
    },
  ];

  const stats = isAdmin ? adminStats : employeeStats;

  const filteredEmployees = employeeList.filter((employee) => {
    const searchValue = searchText.toLowerCase();
    return (
      employee.name.toLowerCase().includes(searchValue) ||
      employee.role.toLowerCase().includes(searchValue) ||
      employee.department.toLowerCase().includes(searchValue) ||
      employee.email.toLowerCase().includes(searchValue)
    );
  });

  // Task filtering for admin
  const filteredTasks = taskList.filter((task) => {
    const searchValue = taskSearch.toLowerCase();
    const matchesSearch =
      task.title.toLowerCase().includes(searchValue) ||
      task.assignedTo.toLowerCase().includes(searchValue) ||
      task.category.toLowerCase().includes(searchValue);

    const matchesStatus =
      taskStatusFilter === "all" || task.status === taskStatusFilter;

    return matchesSearch && matchesStatus;
  });

  const resetEmployeeForm = () => {
    setEmployeeForm({
      name: "",
      role: "",
      department: "",
      email: "",
    });
    setEditingEmployeeId(null);
    setFormError("");
    setShowEmployeeForm(false);
  };

  const handleToggleEmployeeForm = () => {
    if (showEmployeeForm) {
      resetEmployeeForm();
    } else {
      setShowEmployeeForm(true);
    }
  };

  const handleEmployeeFormChange = (event) => {
    const { name, value } = event.target;
    setEmployeeForm({
      ...employeeForm,
      [name]: value,
    });
    setFormError("");
  };

  const handleEditEmployee = (employee) => {
    setEditingEmployeeId(employee.id);
    setEmployeeForm({
      name: employee.name,
      role: employee.role,
      department: employee.department,
      email: employee.email,
    });
    setShowEmployeeForm(true);
    setFormError("");
  };

  const handleSaveEmployee = (event) => {
    event.preventDefault();

    if (
      !employeeForm.name.trim() ||
      !employeeForm.role.trim() ||
      !employeeForm.department.trim() ||
      !employeeForm.email.trim()
    ) {
      setFormError("Please fill all employee fields.");
      return;
    }

    const emailAlreadyExists = employeeList.some((employee) => {
      return (
        employee.email.toLowerCase() ===
          employeeForm.email.trim().toLowerCase() &&
        employee.id !== editingEmployeeId
      );
    });

    if (emailAlreadyExists) {
      setFormError("An employee with this email already exists.");
      return;
    }

    if (editingEmployeeId) {
      const updatedEmployees = employeeList.map((employee) => {
        if (employee.id === editingEmployeeId) {
          return {
            ...employee,
            name: employeeForm.name.trim(),
            role: employeeForm.role.trim(),
            department: employeeForm.department.trim(),
            email: employeeForm.email.trim(),
          };
        }
        return employee;
      });
      setEmployeeList(updatedEmployees);
    } else {
      const newEmployee = {
        id: Date.now(),
        name: employeeForm.name.trim(),
        role: employeeForm.role.trim(),
        department: employeeForm.department.trim(),
        email: employeeForm.email.trim(),
      };
      setEmployeeList([...employeeList, newEmployee]);
    }

    resetEmployeeForm();
  };

  const handleDeleteEmployee = (employeeId) => {
    const updatedEmployees = employeeList.filter((employee) => {
      return employee.id !== employeeId;
    });
    setEmployeeList(updatedEmployees);
  };

  const handleTaskFormChange = (event) => {
    const { name, value } = event.target;
    setTaskForm({
      ...taskForm,
      [name]: value,
    });
    setTaskError("");
  };

  const resetTaskForm = () => {
    setTaskForm({
      title: "",
      description: "",
      assignedTo: "",
      category: "",
      dueDate: "",
    });
    setTaskError("");
    setShowTaskForm(false);
  };

  const handleToggleTaskForm = () => {
    if (showTaskForm) {
      resetTaskForm();
    } else {
      setShowTaskForm(true);
    }
  };

  const handleCreateTask = (event) => {
    event.preventDefault();

    if (
      !taskForm.title.trim() ||
      !taskForm.description.trim() ||
      !taskForm.assignedTo ||
      !taskForm.category.trim() ||
      !taskForm.dueDate
    ) {
      setTaskError("Please fill all task fields.");
      return;
    }

    const newTask = {
      id: Date.now(),
      title: taskForm.title.trim(),
      description: taskForm.description.trim(),
      assignedTo: taskForm.assignedTo,
      category: taskForm.category.trim(),
      dueDate: taskForm.dueDate,
      status: "new",
    };

    setTaskList([...taskList, newTask]);
    resetTaskForm();
  };

  const handleTaskStatusChange = (taskId, newStatus) => {
    const updatedTasks = taskList.map((task) => {
      if (task.id === taskId) {
        return { ...task, status: newStatus };
      }
      return task;
    });
    setTaskList(updatedTasks);
  };

  // Find employee name if employee logged in
  const currentEmployee = employeeList.find(
    (emp) => emp.email.toLowerCase() === currentUser.email.toLowerCase()
  );
  const displayName = currentEmployee ? currentEmployee.name : currentUser.email;

  return (
    <main className="p-8 max-w-[1400px] w-full mx-auto max-[900px]:p-5" id="dashboard-top">
      <div className="flex justify-between items-center mb-7 max-[900px]:flex-col max-[900px]:items-start max-[900px]:gap-3">
        <div>
          <h2 className="m-0 text-2xl font-extrabold text-slate-900 tracking-tight">
            {isAdmin ? "Admin Dashboard" : "Employee Dashboard"}
          </h2>
          <p className="m-0 mt-1.5 text-slate-500 text-[15px]">
            Welcome, <strong>{isAdmin ? "Admin" : displayName}</strong>. You are
            viewing the {currentUser.role} dashboard.
          </p>
        </div>

        {isAdmin && (
          <span className="bg-primary-light text-primary px-3.5 py-1.5 rounded-full text-xs font-bold">
            Admin View
          </span>
        )}
      </div>

      <section className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5 mb-9">
        {stats.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            description={stat.description}
            variant={stat.variant}
          />
        ))}
      </section>

      {!isAdmin && (
        <section className="mt-10" id="task-section">
          <div className="mb-5">
            <h2 className="m-0 text-lg font-bold text-slate-900 tracking-tight">
              My Tasks
            </h2>
            <p className="m-0 mt-1 text-slate-500 text-sm">
              Track your assigned work and current task status.
            </p>
          </div>

          {employeeTasks.length > 0 ? (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-5 mt-5">
              {employeeTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  id={task.id}
                  title={task.title}
                  description={task.description}
                  category={task.category}
                  dueDate={task.dueDate}
                  status={task.status}
                  onStatusChange={handleTaskStatusChange}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-dashed border-slate-200 rounded-xl py-12 px-6 text-center text-slate-500">
              <p className="m-0 text-base font-medium">
                No tasks assigned to you yet.
              </p>
            </div>
          )}
        </section>
      )}

      {isAdmin && (
        <>
          <section className="mt-8" id="employee-section">
            <EmployeeToolbar
              searchText={searchText}
              showEmployeeForm={showEmployeeForm}
              onSearchChange={(event) => setSearchText(event.target.value)}
              onToggleForm={handleToggleEmployeeForm}
            />

            {showEmployeeForm && (
              <EmployeeForm
                employeeForm={employeeForm}
                formError={formError}
                editingEmployeeId={editingEmployeeId}
                onChange={handleEmployeeFormChange}
                onSubmit={handleSaveEmployee}
                onCancel={resetEmployeeForm}
              />
            )}

            <EmployeeTable
              employees={filteredEmployees}
              onEditEmployee={handleEditEmployee}
              onDeleteEmployee={handleDeleteEmployee}
            />
          </section>

          <section className="mt-8" id="task-section">
            <div className="flex justify-between items-center flex-wrap gap-4 border-b border-slate-200 pb-4 mt-10 max-[900px]:flex-col max-[900px]:items-start">
              <div>
                <h2 className="m-0 text-lg font-bold text-slate-900 tracking-tight">
                  All Tasks
                </h2>
                <p className="m-0 mt-1 text-slate-500 text-sm">
                  Review assigned work across employees.
                </p>
              </div>

              <div className="flex gap-3 items-center flex-wrap max-[900px]:w-full max-[900px]:justify-start">
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={taskSearch}
                  onChange={(e) => setTaskSearch(e.target.value)}
                  className="border border-slate-200 rounded-md px-3.5 py-2.5 text-slate-900 bg-white text-sm outline-none transition-all duration-150 focus:border-primary focus:ring-3 focus:ring-primary-light w-[260px] max-[900px]:w-full"
                />

                <select
                  value={taskStatusFilter}
                  onChange={(e) => setTaskStatusFilter(e.target.value)}
                  className="border border-slate-200 rounded-md pl-3.5 pr-6 py-2.5 text-slate-900 bg-white text-sm outline-none transition-all duration-150 focus:border-primary focus:ring-3 focus:ring-primary-light cursor-pointer max-[900px]:w-full"
                >
                  <option value="all">All Statuses</option>
                  <option value="new">New</option>
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                  <option value="failed">Failed</option>
                </select>

                <button
                  onClick={handleToggleTaskForm}
                  className="bg-primary text-white border-0 px-4 py-2.5 rounded-md font-semibold text-sm cursor-pointer whitespace-nowrap transition-all duration-150 hover:bg-primary-hover hover:-translate-y-[1px] max-[900px]:w-full max-[900px]:justify-center max-[900px]:text-center"
                >
                  {showTaskForm ? "Close Form" : "Create Task"}
                </button>
              </div>
            </div>

            {showTaskForm && (
              <TaskForm
                taskForm={taskForm}
                taskError={taskError}
                employees={employeeList}
                onChange={handleTaskFormChange}
                onSubmit={handleCreateTask}
                onCancel={resetTaskForm}
              />
            )}

            <TaskTable tasks={filteredTasks} />
          </section>
        </>
      )}
    </main>
  );
}

export default Dashboard;