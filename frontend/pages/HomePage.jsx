import { Link } from "react-router-dom";
import { Outlet } from "react-router-dom";
function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 text-gray-800">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 py-4 bg-white shadow-lg border-b">
        <h1 className="text-2xl font-bold text-gray-900">
          Authentication<span className="text-blue-600">Authorization</span>
        </h1>
        <div className="space-x-4">
          <Link
            to="/login"
            className="bg-gray-900 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-gray-700 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="bg-blue-600 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-blue-500 transition-all duration-200 shadow-md hover:shadow-lg"
          >
            Signup
          </Link>
        </div>
      </nav>

      {/* Content Center */}
      <div className="flex flex-col justify-center items-center text-center mt-32 px-6">
        <div className="bg-white p-12 rounded-2xl shadow-xl border max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-semibold mb-6 text-gray-900">
            Welcome to Authentication & Authorization Project
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Explore how authentication and authorization work with modern web applications. 
            Experience secure, seamless user management.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Link
              to="/signup"
              className="bg-blue-600 text-white px-8 py-3 rounded-xl font-medium hover:bg-blue-500 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Get Started
            </Link>
            <button className="bg-gray-100 text-gray-700 px-8 py-3 rounded-xl font-medium hover:bg-gray-200 transition-all duration-200 border">
              Learn More
            </button>
          </div>
        </div>
      </div>
      <Outlet/>
    </div>
  );
}

export default HomePage;