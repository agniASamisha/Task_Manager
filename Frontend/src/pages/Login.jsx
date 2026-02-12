import { useState } from "react";
  import { Mail, Lock} from 'lucide-react';
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const Login = () => {

  const navigate = useNavigate();
  const { login } = useAuth();   // ✅ use context

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", form);

      login(res.data.token);  // ✅ IMPORTANT

      alert("Login successful");
      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
     <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-200 to-slate-300 p-4">
            <div className="flex w-full max-w-4xl overflow-hidden rounded-3xl shadow-2xl h-[650px]">
              {/* Left Side - Welcome Back */}
              <div className="hidden w-1/2 bg-gradient-to-br from-blue-900 to-teal-500 px-8 py-16 sm:flex flex-col items-center justify-center rounded-r-lg text-white">
                <h2 className="mb-4 text-center text-4xl font-bold">Welcome Back!</h2>
                <p className="mb-8 text-center text-lg text-blue-100">Don't have an account?</p>
                <button onClick={()=>navigate("/register")} className="rounded-lg border-2 border-white px-8 py-3 font-semibold text-white transition-all hover:bg-white hover:text-blue-500">
                  Register
                </button>
              </div>
              {/* Right Side - Registration Form */}
              <div className="w-full bg-white px-8 py-12 sm:w-1/2 sm:px-10 sm:py-16">
                <h1 className="mb-8 text-4xl font-bold text-gray-900">Login</h1>
      
                <form className="space-y-5" onSubmit={handleSubmit}>
                  {/* Code Input */}
                 
      
                  {/* Email Input */}
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      placeholder="Email" 
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full rounded-lg bg-gray-100 px-4 py-3 pl-4 text-gray-800 placeholder-gray-600 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <Mail className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                  </div>
      
                  {/* Password Input */}
                  <div className="relative">
                    <input
                      type="password"
                      name="password"
                      placeholder="Password"
                      onChange={(e) => setForm({ ...form, password: e.target.value })} 
                      className="w-full rounded-lg bg-gray-100 px-4 py-3 pl-4 text-gray-800 placeholder-gray-600 transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <Lock className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                  </div>
      
                  {/* Login Button */}
                  <button
                    type="submit"
                    className="mt-8 w-full rounded-lg bg-blue-500 py-3 font-semibold text-white transition-all hover:bg-blue-600 active:scale-95"
                  >
                    Login
                  </button>
                </form>
      
             </div>
      
              


            </div>
          </div>
  );
};

export default Login;
