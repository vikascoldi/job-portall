import React, { useState } from "react";
import { motion } from "framer-motion";

import {
  AlertCircle,
  Building2,
  CheckCircle,
  Eye,
  EyeOff,
  Loader,
  Lock,
  Mail,
  Upload,
  User,
  UserCheck,
} from "lucide-react";
import { validateAvatar, validateEmail, validatePassword } from "../../utils/helper";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import uploadImage from "../../utils/uploadImage";
import { useAuth } from "../../context/AuthContext";

const SignUp = () => {
  const {login}=  useAuth();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "",
    avatar: null,
  });

  const [formState, setFormState] = useState({
    loading:false,
    errors: {},
    showpassword: false,
    avatarPreveiew: null,
    success: false,
  });

 


  // INput changes
  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // clear error when user start typing
    if (formState.errors[name]) {
      setFormState((prev) => ({
        ...prev,
        errors: { ...prev.errors, [name]: "" },
      }));
    }
  };

  const handleRoleChange = (role) => {
    setFormData((prev)=>({...prev,role}));
    // if(formState.errors.role){
    //   setFormState((prev)=>({...prev,errors:{...prev.errors,role:""}, }));
    // }
  };

  const handleAvatarChange = (e) => {
    const file= e.target.files[0];
    if(file){
      const error=validateAvatar(file);
      if(error){
        setFormState((prev)=>({...prev,errors:{...prev.errors,avatar:error},}));
        return; 
      }
      setFormData((prev)=>({...prev,avatar:file}));
      
      // create preview 

      const render = new FileReader();
      render.onload=(e)=>{
        setFormState((prev)=>({...prev,avatarPreveiew:e.target.result, errors:{...prev.errors,avatar:""}
        }));
      };
      render.readAsDataURL(file)
    }
  };

  const validForm = () => {
    const errors={
      fullName: !formData.fullName ? "Enter full name":"",
      email: validateEmail(formData.email),
      password: validatePassword(formData.password),
      role: !formData.role ? "Please Select a role":"",
      avatar:"",
    };
    // remove empty errors 
    Object.keys(errors).forEach((key)=>{
      if(!errors[key]) delete errors [key];
    });
    setFormState((prev)=>({...prev,errors}));
    return Object.keys(errors).length ===0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
     
    if(!validForm()) return;

    setFormState((prev)=>({...prev,loading:true}));
    try {

      let avatarUrl = "";

// Upload image if present
if (formData.avatar) {
  const imgUploadRes = await uploadImage(formData.avatar);
  avatarUrl = imgUploadRes.imageUrl || "";
}

const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
  name: formData.fullName,
  email: formData.email,
  password: formData.password,
  role: formData.role,
  avatar: avatarUrl || undefined,
});

// handle success full resgister 
setFormState((prev)=>({
  ...prev,
  loading:false,
  success:true,
  errors:{}
}));

const { token } = response.data;

if (token) {
  login(response.data,token)

  // Redirect based on role
  setTimeout(() => {
    window.location.href =
      formData.role === "employer"
        ? "/employer-dashboard"
        : "/find-jobs";
  }, 2000);
}
      
    } catch (error) {
       console.log("🔥 FULL ERROR:", error);
  console.log("🔥 ERROR RESPONSE:", error?.response?.data);

      console.log(error);

      setFormState((prev)=>({...prev,loading:false,errors:{submit:error.response?.data?.message || "Register failed.Please Try Again."}}));
       
      
      
    }
  };

  if (formState.success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 ">
        <motion.div
          className="bg-white p-8 rounded-xl shadow-lg  max-w-md w-full text-center "
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Account Created!
          </h2>
          <p className="text-gray-600 capitalize">
            {" "}
            Welcome to Job Portal ! Your Account has beeen successfully Created
            .
          </p>
          <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full mx-auto animate-spin " />

          <p className="text-sm text-gray-600 mt-2">
            Redirecting to your dashboard...
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8  ">
      <motion.div
        className="bg-white shadow-lg p-8 rounded-xl max-w-md w-full   "
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-8 ">
          <h2 className="text-xl font-bold text-gray-900 mb-2 ">
            Create Account
          </h2>
          <p className="text-sm text-gray-600 ">
            {" "}
            Join thousands of professionals findig there dream jobs
          </p>
        </div>

        {/* form  */}
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* full name*/}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name*
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5 " />
              <input
                type="text"
                name="fullName"
                placeholder="Enter Name"
                value={formData.fullName}
                onChange={handleInput}
                className={`w-full pl-10 pr-4 py-3 rounded-lg border ${formState.errors.fullName ? "border-red-500" : "border-gray-300"} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors `}
              />
            </div>
            {/* Niche error ke liye */}
            {formState.errors.fullName && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                {" "}
                <AlertCircle className="w-4 h-4 mr-1" />
                {formState.errors.fullName}
              </p>
            )}
          </div>

          {/*  email form  */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address*
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400  " />
              <input
                type="email"
                name="email"
                placeholder="Enter Email"
                value={formData.email}
                onChange={handleInput}
                className={`w-full pl-10 pr-4 py-3 rounded-lg border ${formState.errors.email ? "border-red-500" : "border-gray-300"} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors `}
              />
            </div>

            {/* niche  error ke liye h   */}
            {formState.errors.email && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                {" "}
                <AlertCircle className="w-4 h-4 mr-1" />
                {formState.errors.email}
              </p>
            )}
          </div>

          {/* password Box  */}

          <div>
            <label className=" text-sm  block mb-2 text-gray-700  font-medium">
              Password*
            </label>
            <div className="relative  ">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 text-gray-400 h-5 " />
              <input
                type={formState.showpassword ? "text" : "password"}
                name="password"
                placeholder="Create a Strong Password"
                value={formData.password}
                onChange={handleInput}
                className={`w-full pl-10 pr-4 py-3 rounded-lg border ${formState.errors.password ? "border-red-500" : "border-gray-300"} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors `}
              />

              <button
                className="absolute  right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                type="button"
                onClick={() =>
                  setFormState((prev) => ({
                    ...prev,
                    showpassword: !prev.showpassword,
                  }))
                }
              >
                {formState.showpassword ? (
                  <Eye className="w-5 h-5 " />
                ) : (
                  <EyeOff className="w-5 h-5" />
                )}{" "}
              </button>
            </div>
            {/* Niche error ke liye */}
            {formState.errors.password && (
              <p className="text-sm text-red-500 mt-1 flex items-center">
                {" "}
                <AlertCircle className="w-4 h-4 mr-1" />
                {formState.errors.password}
              </p>
            )}
          </div>

          {/* Avatar upload */}
          <div className="">
            <label className="text-sm font-medium text-gray-700 mb-2 block">Profile Picture(Optional)</label>
            <div className="flex items-center space-x-4 ">
              <div className="bg-gray-100 w-16 h-16 flex items-center justify-center rounded-full overflow-hidden">
                {formState.avatarPreveiew ? (
                  <img src={formState.avatarPreveiew} alt="AvatarImg" className="w-full h-full  object-cover" />
                ) : (
                  <User className="w-8 h-8 text-gray-400" />
                )}
              </div>
              <div className="flex-1">
                <input
                  type="file"
                  id="avatar"
                  accept=".jpg, .png, .jpeg "
                  onChange={handleAvatarChange}
                 className="hidden" />
                <label className="cursor-pointer bg-gray-50 border border-gray-300 rounded-lg px-4 py-2 flex items-center space-x-2 text-sm text-gray-900 font-medium hover:bg-gray-100 transition-all duration-0.6  " htmlFor="avatar">
                  {" "}
                  <Upload className="w-4 h-4" /> <span>Upload Photo</span>
                </label>
                <p className="text-xs mt-1 text-gray-500">JPG, PNG up to 5Mb</p>
              </div>
            </div>
            {formState.errors.avatar && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                {" "}
                <AlertCircle className="w-4 h-4 mr-1" /> {formState.errors.avatar}
              </p>
            )}
            
          </div>

          {/* Role Slecter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3 "> I am * </label>
            <div className="  grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => handleRoleChange("jobseeker")}
                className={`p-4 rounded-lg border-2  transition-all ${formData.role === "jobseeker" ? "border-blue-700 bg-blue-50 text-blue-700 " : "border-gray-200 hover:border-gray-300"}`}
              >
                <UserCheck className="w-8 h-8 mx-auto mb-2" />
                <div className="font-medium">Job Seeker</div>
                <div className="text-xs text-gray-500">Looking For Opportunities</div>
              </button>
              <button
                type="button"
                onClick={() => handleRoleChange("employer")}
                className={`p-4 rounded-lg  border-2 transition-all ${formData.role === "employer" ? "border-blue-500  bg-blue-50 text-blue-700 " : "border-gray-200 hover:border-gray-300"}`}
              >
                <Building2  className="w-8  h-8 mx-auto mb-2" />
                <div className="font-medium">Employer</div>
                <div className="text-xs text-gray-500">Hiring Talent</div>
              </button>
            </div>
            {formState.errors.role && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                {" "}
                <AlertCircle className="w-4 h-4 mr-1" />
                {formState.errors.role}
              </p>
            )}
            
          </div>
             {/* Submit Error */}
             {formState.errors.submit && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3"> 
                   <p className="text-red-500 text-sm flex items-center"><AlertCircle  className="w-4 h-4 mr-2" /> {formState.errors.submit} </p>
                 </div>
             )}

               {/* submit button */}
                 <button className="w-full bg-linear-to-r from-blue-600 to-purple-600 px-4 py-2 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300  disabled:opacity-50 disabled:cursor-not-allowed  flex items-center justify-center gap-1 " type="submit" disabled={formState.loading}>

                    {formState.loading ? (
                      <>
                        <Loader className="w-5 h-5 animate-spin" />
                        <span>Creating Account</span>

                      </>
                    ):(
                      <span>Create Account</span>
                    )}
                 </button>
                 {/* Login Link */}

                 <div className="text-center">
                  <p>Already have Account? {''}  <a className="text-blue-500 hover:text-blue-700 font-medium" href="/login"> Sign in here</a></p>
                 </div>
              
        </form>
      </motion.div>
    </div>
  );
};

export default SignUp;
