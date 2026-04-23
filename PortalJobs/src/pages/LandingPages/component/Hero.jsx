import React from 'react'
import { ArrowRight, Building2, Search, TrendingUp, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {motion} from "framer-motion"
import { useAuth } from '../../../context/AuthContext';

const Hero = () => {
 const {user,isAuthenticated}= useAuth();
  const navigate= useNavigate();
   
  const state=[
    {icon:User,label:"Active Users",value:"2.4M+"},
    {icon:Building2,label:"Companies",value:"50k"},
    {icon:TrendingUp,label:"Jobs Posted",value:"150k"}
  ];

  return (
  <section className='pt-24 pb-16   min-h-screen flex items-center '>
    <div className='container px-4  mx-auto'>
      <div className='max-w-4xl mx-auto text-center'>
        {/*   Main Heading */}
        <motion.h1 className='text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6  leading-tight pt-10 ' initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.8}} >
         Find Your Dream Job For <span className=' block bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mt-2'>Perfect Hire</span>
        </motion.h1>

        {/* Subheading */}

        <motion.p className='text-xl md:text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed' initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:0.2,duration:0.8}} >Connect talented professionals with innvative companies. Your next career move or perfect candidate is just one click away.</motion.p>
          
        {/* cta buttons */}
          <motion.div className='flex flex-col sm:flex-row gap-4 mb-16  items-center justify-center' initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:0.4,duration:0.8}}>
            <motion.button  onClick={()=>navigate("/find-jobs")} className='group bg-linear-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold text-lg hover:from-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl  hover:to-purple-700  flex items-center  space-x-2 ' whileHover={{scale:1.02}} whileTap={{scale:0.98}} >
              <Search className='w-5 h-5' />
              <span>Find Jobs</span>
              <ArrowRight className='w-5 h-5 group-hover:translate-x-3 transition-transform' />
            </motion.button>
              

          <motion.button className='bg-white border-2 border-gray-200 text-gray-700 px-8 py-3 rounded-lg font-semibold text-lg hover:border-gray-300 hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-sm' whileHover={{scale:1.02}} whileTap={{scale:0.98}}  onClick={()=>{navigate(isAuthenticated && user?.role === "employer"? "/employer-dashboard":"/login")}}>Post  a Job</motion.button>

          </motion.div>

          {/* State */}

          <motion.div className='grid grid-cols-1 gap-8 max-w-2xl mx-auto md:grid-cols-3' initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:0.6,duration:0.8}} >
            {state.map((state,index)=>(
              <motion.div className='flex flex-col items-center space-y-2 p-4 rounded-xl hover:bg-gray-50 transition-colors duration-300 ' key={index} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.8 + index *0.1,duration:0.6}}>
                <div className='w-12 h-12 bg-linear-to-r from-blue-100 to-purple-100 rounded-xl flex items-center justify-center mb-2'>
                  <state.icon className='w-6 h-6 text-blue-600' />
                </div>
                <div className='text-2xl font-bold text-gray-900'>{state.value}</div>
                <div className='text-sm font-medium  text-gray-600'>{state.label}</div>
              </motion.div>
            ))}
          </motion.div>
          </div>
          </div>

          {/* Subtle Background  element */}

          <div className='absolute inset-0 overflow-hidden pointer-events-none'>
            <div className='absolute top-20 left-10 w-32 h-32 bg-blue-100 rounded-full blur-3xl opacity-30'  />
            <div className='absolute bottom-20 right-10 w-40 h-40 bg-purple-100 rounded-full blur-3xl opacity-30 '  />
            <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-linear-to-r from-blue-50 to-purple-50 rounded-full blur-3xl opacity-20'  />
          </div>
          
        
     
  </section>
  )
}

export default Hero
