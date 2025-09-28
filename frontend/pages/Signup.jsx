import { Link } from "react-router-dom";
import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
function SignupPage() {
    const navigate = useNavigate()
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const [name,setName] = useState("")
    const [userdata,setUserdata] = useState({})
    console.log("userdata : ",userdata)
    const handleSignupSubmit = async(e) => {
        e.preventDefault();
        if(email != "" && password != "" && name != ""){
            const user = {
                name,
                email,
                password
            }
            try {
              await axios.post("http://localhost:3000/users/signup",user).then((res) => {
              if(res.data){
                console.log("signup data : ",res.data)
                setUserdata(user)
                toast.success(res.data.message)
                navigate('/login')
              }
            })
            } catch (error) {
              console.log("signup error : ",error)
              toast.error(error.response.data.message)
            } 
        }
        else {
            toast.warn("ALL FIELD IS REQUIRED")
        }
    }
    useEffect(() => {
     localStorage.setItem("userdetail",JSON.stringify(userdata))
    },[userdata])
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 text-gray-800">

      {/* Signup Form */}
      <div className="flex justify-center items-center min-h-[calc(100vh-80px)] px-6 py-12">
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-xl border max-w-md w-full">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-semibold text-gray-900 mb-2">
              Create Account
            </h2>
            <p className="text-gray-600">
              Join us today and get started
            </p>
          </div>

          <form className="space-y-6">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                value={name}
                type="text"
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                placeholder="Enter your full name"
                required
                onChange={(e) => setName(e.target.value)}
              />
            </div>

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
                required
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
                placeholder="Create a password"
                required
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {/* Submit Button */}
            <button
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-500 transition-all duration-200 shadow-md hover:shadow-lg"
              onClick={handleSignupSubmit}
            >
              Create Account
            </button>
          </form>

          {/* Login Link */}
          <div className="text-center mt-6">
            <p className="text-gray-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-blue-600 font-medium hover:text-blue-500"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignupPage;