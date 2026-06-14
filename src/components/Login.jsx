import { useState } from "react";

function Login({ onLogin }) {
  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });
  const [loginError, setLoginError] = useState("");

  const handleLoginChange = (event) => {
    const { name, value } = event.target;

    setLoginForm({
      ...loginForm,
      [name]: value,
    });

    setLoginError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const isLoginSuccess = onLogin(loginForm.email, loginForm.password);

    if (!isLoginSuccess) {
      setLoginError("Invalid email or password.");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center login-bg-gradient p-6">
      <form
        className="w-full max-w-[420px] bg-white rounded-2xl p-10 shadow-2xl animate-slide-down max-[600px]:p-6"
        onSubmit={handleSubmit}
      >
        <h1 className="m-0 mb-2 text-3xl font-extrabold text-slate-900 tracking-tight">
          EMS Login
        </h1>
        <p className="m-0 mb-8 text-slate-500 text-[15px]">
          Sign in to continue to your dashboard.
        </p>

        <label className="block mb-5 text-slate-900 font-semibold text-sm">
          Email
          <input
            type="email"
            name="email"
            placeholder="admin@ems.com"
            value={loginForm.email}
            onChange={handleLoginChange}
            className="w-full mt-2 border border-slate-200 rounded-md px-3.5 py-3 text-slate-900 text-[14.5px] bg-slate-50 outline-none transition-all duration-150 focus:border-primary focus:bg-white focus:ring-3 focus:ring-primary-light"
          />
        </label>

        <label className="block mb-5 text-slate-900 font-semibold text-sm">
          Password
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={loginForm.password}
            onChange={handleLoginChange}
            className="w-full mt-2 border border-slate-200 rounded-md px-3.5 py-3 text-slate-900 text-[14.5px] bg-slate-50 outline-none transition-all duration-150 focus:border-primary focus:bg-white focus:ring-3 focus:ring-primary-light"
          />
        </label>

        {loginError && (
          <p className="m-0 -mt-2 mb-4 text-danger-hover font-semibold text-sm">
            {loginError}
          </p>
        )}

        <button
          type="submit"
          className="w-full border-0 bg-primary text-white px-3.5 py-3 rounded-md cursor-pointer font-bold text-sm mt-3 shadow-[0_4px_6px_-1px_rgba(79,70,229,0.2)] transition-all duration-150 hover:bg-primary-hover hover:-translate-y-[1px] hover:shadow-[0_6px_12px_-2px_rgba(79,70,229,0.3)] active:translate-y-0"
        >
          Login
        </button>
      </form>
    </main>
  );
}

export default Login;