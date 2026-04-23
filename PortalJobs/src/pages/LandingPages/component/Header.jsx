import React from "react";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";

const Header = () => {
 const {user,isAuthenticated}= useAuth();

  const navigate = useNavigate();

  return (
    <motion.header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 " initial={{opacity:0,y:-20}} animate={{opacity:1,y:1}} transition={{duration:0.9}} >
      <div className="container mx-auto px-4 ">
        <div className="flex items-center justify-between h-16 ">
          {/* logo */}
          <div className="flex  space-x-3   items-center">
            <div className="w-8 h-8 bg-linear-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center ">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl text-gray-900 font-semibold">Job Portal</span>
          </div>

          {/* Navigation Links -Hiddeb on mobile  */}
          <nav className="hidden md:flex items-center  space-x-8">
            <a className="text-gray-600  hover:text-gray-900 transition-colors font-medium" onClick={() => navigate("/find-jobs")}>Find Jobs</a>
            <a className="text-gray-600  hover:text-gray-900 transition-colors font-medium"
              onClick={() => {
                navigate(
                  isAuthenticated && user?.role === "employer"
                    ? "/employer-dashboard"
                    : "/login",
                );
              }}
            >
              For Employers
            </a>
          </nav>
          {/* Auth Button */}
          <div className=" flex items-center ">
            {isAuthenticated ? (
              <div className="flex items-center  space-x-3">
                <span className="text-gray-700">Welcome, <span className="text-green-500 font-semibold tracking-lg"> {user?.fullName}</span> </span>
                <a
                  href={
                    user?.role === "employer"
                      ? "/employer-dashboard"
                      : "/find-jobs"
                  }
                  className="bg-linear-to-r from-blue-600 to-purple-600  font-medium   px-6 py-2 rounded-lg text-white hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-sm hover:shadow-md"
                >
                  Dashboard
                </a>
              </div>
            ) : (
              <>
                <a className="text-gray-600 hover:text-gray-900 transition-colors font-medium px-4 py-2 rounded-lg " href="/login">Login</a>
                <a className="bg-linear-to-r from-blue-600 to-purple-600 px-6 py-2 rounded-lg text-white font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300  shadow-sm hover:shadow-md " href="/signup">Sign Up</a>
              </>
            )}
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
