import { useEffect, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Dashboard from "./components/Dashboard";
import Login from "./components/Login";
import { authUsers } from "./data/authData";
import { employees as defaultEmployees } from "./data/dashboardData";
import { tasks as defaultTasks } from "./data/taskData";

const LS_USER_KEY = "ems-user";
const LS_EMPLOYEES_KEY = "ems-employees";
const LS_TASKS_KEY = "ems-tasks";

function loadFromStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    if (saved) return JSON.parse(saved);
  } catch {
    // ignore corrupted data
  }
  return fallback;
}

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [employeeList, setEmployeeList] = useState(() =>
    loadFromStorage(LS_EMPLOYEES_KEY, defaultEmployees)
  );
  const [taskList, setTaskList] = useState(() =>
    loadFromStorage(LS_TASKS_KEY, defaultTasks)
  );

  // Restore session from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem(LS_USER_KEY);
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setCurrentUser(userData);
      setIsLoggedIn(true);
    }
  }, []);

  // Persist employees to localStorage
  useEffect(() => {
    localStorage.setItem(LS_EMPLOYEES_KEY, JSON.stringify(employeeList));
  }, [employeeList]);

  // Persist tasks to localStorage
  useEffect(() => {
    localStorage.setItem(LS_TASKS_KEY, JSON.stringify(taskList));
  }, [taskList]);

  const handleLogin = (email, password) => {
    const matchedUser = authUsers.find((user) => {
      return user.email === email && user.password === password;
    });

    if (!matchedUser) {
      return false;
    }

    const loggedInUser = {
      id: matchedUser.id,
      email: matchedUser.email,
      role: matchedUser.role,
    };

    setCurrentUser(loggedInUser);
    setIsLoggedIn(true);
    localStorage.setItem(LS_USER_KEY, JSON.stringify(loggedInUser));
    return true;
  };

  const handleLogout = () => {
    localStorage.removeItem(LS_USER_KEY);
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  const handleResetData = () => {
    setEmployeeList(defaultEmployees);
    setTaskList(defaultTasks);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-700">
      <Header
        title="Employee Management System"
        email={currentUser.email}
        role={currentUser.role}
        isAdmin={currentUser.role === "admin"}
        onLogout={handleLogout}
        onResetData={handleResetData}
      />

      <Dashboard
        currentUser={currentUser}
        isAdmin={currentUser.role === "admin"}
        employeeList={employeeList}
        setEmployeeList={setEmployeeList}
        taskList={taskList}
        setTaskList={setTaskList}
      />

      <Footer />
    </div>
  );
}

export default App;