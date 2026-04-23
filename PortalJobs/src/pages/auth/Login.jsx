import React, { useState } from 'react';
import { motion } from "framer-motion";

import {
  AlertCircle,
  CheckCircle,
  Eye,
  EyeOff,
  Loader,
  Lock,
  Mail
} from "lucide-react";

import { validateEmail } from '../../utils/helper';
import axiosInstance from '../../utils/axiosInstance';
import { useAuth } from '../../context/AuthContext';
import { API_PATHS } from '../../utils/apiPaths';

const Login = () => {
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: ""
  });

  const [formState, setFormState] = useState({
    loading: false,
    errors: {},
    showPassword: false,
    success: false
  });

  // Password validation
  const validatePassword = (password) => {
    if (!password.trim()) return "Password is required";
    if (password.length < 6) return "Password must be at least 6 characters";
    return "";
  };

  // Handle input
  const handleInput = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (formState.errors[name]) {
      setFormState(prev => ({
        ...prev,
        errors: { ...prev.errors, [name]: '' }
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const errors = {
      email: validateEmail(formData.email),
      password: validatePassword(formData.password)
    };

    Object.keys(errors).forEach(key => {
      if (!errors[key]) delete errors[key];
    });

    setFormState(prev => ({ ...prev, errors }));

    return Object.keys(errors).length === 0;
  };

  // 🔥 FINAL LOGIN HANDLER
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setFormState(prev => ({ ...prev, loading: true }));

    try {
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
        email: formData.email,
        password: formData.password,
        rememberMe: formData.rememberMe
      });

      // 🔥 STRICT CHECK
      if (!response || response.status !== 200 || !response.data?.token) {
        throw new Error("Login failed");
      }

      const { token, role, ...user } = response.data;

      // Save auth
      login(user, token);

      setFormState(prev => ({
        ...prev,
        loading: false,
        success: true,
        errors: {}
      }));

      setTimeout(() => {
        window.location.href =
          role === "employer" ? "/employer-dashboard" : "/find-jobs";
      }, 1500);

    } catch (error) {
      console.log("LOGIN ERROR:", error);

      setFormState(prev => ({
        ...prev,
        loading: false,
        errors: {
          submit:
            error.response?.data?.message ||
            error.message ||
            "Login failed. Please try again"
        }
      }));
    }
  };

  // Success UI
  if (formState.success) {
    return (
      <div className='min-h-screen flex items-center justify-center bg-gray-50 px-4'>
        <motion.div
          className='bg-white p-8 rounded-xl shadow-lg max-w-md w-full text-center'
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <CheckCircle className='w-16 h-16 text-green-500 mx-auto mb-4' />
          <h2 className='text-2xl font-bold text-gray-900 mb-2'>
            Welcome Back
          </h2>
          <p className='text-gray-600'>
            You have been successfully logged in.
          </p>
          <div className='w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full mx-auto animate-spin mt-4' />
          <p className='text-sm text-gray-600 mt-2'>
            Redirecting to your dashboard...
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-50 px-4'>
      <motion.div
        className='bg-white p-8 max-w-md w-full rounded-xl shadow-lg'
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className='text-center mb-8'>
          <h2 className='text-xl font-bold mb-2 text-gray-900'>
            Welcome Back
          </h2>
          <p className='text-gray-600'>
            Sign in to your Job portal account
          </p>
        </div>

        <form className='space-y-6' onSubmit={handleSubmit}>

          {/* Email */}
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-2'>
              Email Address
            </label>
            <div className='relative'>
              <Mail className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5' />
              <input
                type="email"
                name='email'
                value={formData.email}
                onChange={handleInput}
                className={`w-full pl-10 pr-4 py-3 rounded-lg border ${
                  formState.errors.email ? "border-red-500" : "border-gray-300"
                }`}
                placeholder='Enter your email'
              />
            </div>

            {formState.errors.email && (
              <p className='text-red-500 text-sm mt-1 flex items-center'>
                <AlertCircle className='w-4 h-4 mr-1' />
                {formState.errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-2'>
              Password
            </label>
            <div className='relative'>
              <Lock className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5' />
              <input
                type={formState.showPassword ? "text" : "password"}
                name='password'
                value={formData.password}
                onChange={handleInput}
                placeholder='Enter password'
                className={`w-full pl-10 pr-4 py-3 rounded-lg border ${
                  formState.errors.password ? "border-red-500" : "border-gray-300"
                }`}
              />
              <button
                type='button'
                onClick={() =>
                  setFormState(prev => ({
                    ...prev,
                    showPassword: !prev.showPassword
                  }))
                }
                className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400'
              >
                {formState.showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>

            {formState.errors.password && (
              <p className='text-red-500 text-sm mt-1 flex items-center'>
                <AlertCircle className='w-4 h-4 mr-1' />
                {formState.errors.password}
              </p>
            )}
          </div>

          {/* Submit error */}
          {formState.errors.submit && (
            <div className='bg-red-50 border border-red-200 rounded-lg p-3'>
              <p className='text-red-700 text-sm flex items-center'>
                <AlertCircle className='w-4 h-4 mr-2' />
                {formState.errors.submit}
              </p>
            </div>
          )}

          {/* Button */}
          <button
            type='submit'
            disabled={formState.loading}
            className='w-full bg-blue-600 text-white py-3 rounded-lg'
          >
            {formState.loading ? "Signing In..." : "Sign In"}
          </button>

        </form>
      </motion.div>
    </div>
  );
};

export default Login;