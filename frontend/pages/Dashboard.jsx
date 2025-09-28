
// import { useNavigate } from "react-router-dom";
import { useState,useEffect } from "react";
import useAuth from "../utils/AuthProvider.jsx";
import {toast} from "react-toastify"

function Dashboard() {
  //  const navigate = useNavigate()
  const {loggedInUser,handleLogout} = useAuth()
  const [userAvatar,setUserAvatar] = useState("")
  useEffect(() => {
    setUserAvatar(loggedInUser?.name.charAt(0) || "")
  },[loggedInUser])
  // console.log("loggedin user : ",loggedInUser)


  const handleLogoutButton = async() => {
    try {
      await handleLogout()
      toast.success("logged out successfully")
    } catch (error) {
      console.log("dashboard logout function",error)
    }
  }
//  if(!isLoggedIn){
//   return <LoginPage/>
//  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Navbar */}
      <nav className="bg-white shadow-lg border-b px-6 py-4">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          {/* Left Side - Brand */}
          <div className="flex items-center space-x-3">
            {/* AI Boat Icon */}
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M4 18h16v-1c0-.83-.67-1.5-1.5-1.5h-13C4.67 15.5 4 16.17 4 17v1zm8-14c2.21 0 4 1.79 4 4v5h4c.55 0 1 .45 1 1v3c0 .55-.45 1-1 1H4c-.55 0-1-.45-1-1v-3c0-.55.45-1 1-1h4V8c0-2.21 1.79-4 4-4zM8 8v5h8V8c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2z"/>
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">
              Authorized
            </h1>
          </div>

          {/* Right Side - User Profile */}
          <div className="flex items-center space-x-4">
            {/* User Profile */}
            <div className="flex items-center space-x-3">
              {/* User Avatar Circle */}
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">
                  {userAvatar}
                  
                </span>
              </div>
              
              {/* User Info */}
              <div className="flex flex-col">
                <span className="text-sm font-medium text-gray-900">
                  {loggedInUser?.name}
                </span>
                <span className="text-xs text-gray-500">
                  Logged In
                </span>
              </div>
            </div>

            {/* Logout Button */}
            <button className="bg-gray-900 text-white px-4 py-2 rounded-xl font-medium hover:bg-gray-700 transition-all duration-200 shadow-md hover:shadow-lg"
            onClick={handleLogoutButton}
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Dashboard Content */}
      <main className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-6 py-12">
        <div className="text-center">
          {/* Large AI Boat Icon */}
          <div className="w-32 h-32 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl">
            <svg className="w-20 h-20 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 18h16v-1c0-.83-.67-1.5-1.5-1.5h-13C4.67 15.5 4 16.17 4 17v1zm8-14c2.21 0 4 1.79 4 4v5h4c.55 0 1 .45 1 1v3c0 .55-.45 1-1 1H4c-.55 0-1-.45-1-1v-3c0-.55.45-1 1-1h4V8c0-2.21 1.79-4 4-4zM8 8v5h8V8c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2z"/>
            </svg>
          </div>

          {/* Welcome Message */}
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Authorized
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl">
            Welcome to your dashboard! You have successfully logged in and are now authorized to access the system.
          </p>

          {/* Dashboard Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-4xl">
            <div className="bg-white p-6 rounded-2xl shadow-lg border hover:shadow-xl transition-all duration-200">
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Access Granted</h3>
              <p className="text-gray-600 text-sm">You have full access to all authorized features and resources.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg border hover:shadow-xl transition-all duration-200">
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Secure Session</h3>
              <p className="text-gray-600 text-sm">Your session is encrypted and secure with advanced authentication.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg border hover:shadow-xl transition-all duration-200">
              <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">AI Powered</h3>
              <p className="text-gray-600 text-sm">Experience intelligent features powered by advanced AI technology.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;