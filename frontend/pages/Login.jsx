import { Link } from "react-router-dom";
import { useState } from "react";
import axios from 'axios'
import { toast} from 'react-toastify';
import { useNavigate } from "react-router-dom";
import useAuth from "../utils/AuthProvider.jsx";
import Dashboard from "./Dashboard.jsx";
function LoginPage() {
  const navigate = useNavigate()
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")

    const { handleLogin} = useAuth()
    const handleLoginSubmit=async(e)=>{
      e.preventDefault();
     if(email != "" && password != ""){
      try {
         const data = {
         email,
         password
      }
         await axios.post('http://localhost:3000/users/login',data,{withCredentials:true}).then((res) => {
          const userdata = res.data
          console.log("user data : ",res)
          if(userdata){
            handleLogin(userdata.user)
            toast.success(res.data.message)
            navigate('/users/dashboard')
          }
        })
        
      } catch (error) {
        toast.error(error.response.data.message);
      }
     }
     else{
           toast.warn("Fill all the required filed");
     }
    }
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 text-gray-800">

      {/* Login Form */}
      <div className="flex justify-center items-center min-h-[calc(100vh-80px)] px-6 py-12">
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border max-w-md w-full">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-semibold text-gray-900 mb-2">
              Welcome Back
            </h2>
            <p className="text-gray-600">
              Sign in to your account
            </p>
          </div>

          <form className="space-y-6">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
              value={email}
                type="email"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                placeholder="Enter your email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
              value={password}
                type="password"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                placeholder="Enter your password"
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* Submit Button */}
            <button
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-500 transition-all duration-200 shadow-md hover:shadow-lg"
              onClick={handleLoginSubmit}
            >
              Sign In
            </button>
          </form>
          {/* Signup Link */}
          <div className="text-center mt-6">
            <p className="text-gray-600">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-blue-600 font-medium hover:text-blue-500"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;