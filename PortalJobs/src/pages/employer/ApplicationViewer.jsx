import React, { useEffect, useMemo, useState } from 'react'
import {useLocation, useNavigate} from "react-router-dom"
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import DashboardLayout from '../../component/layout/DashboardLayout';
import { ArrowLeft, Briefcase, Calendar, Download, Eye, MapPin, Users } from 'lucide-react';
import { getInitials } from '../../utils/helper';
import moment from "moment"
import StatusBadge from '../../component/layout/StatusBadge';
import ApplicantsProfilePreview from '../../component/cards/ApplicantsProfilePreview';

const ApplicationViewer = () => {
   const location =useLocation();
  const jobId = location.state?.jobId || null;
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedApplicant,setSelectedApplicant]=useState(null)

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(
        API_PATHS.APPLICATIONS.GET_ALL_APPLICATIONS(jobId)
      );
      setApplications(response.data);
      console.log("DATA:", response.data);
    } catch (error) {
      console.log("Failed to fetch application");
    } finally {
      setLoading(false);
    }
  };

   useEffect(()=>{
    if(jobId) fetchApplications();
    else navigate("/manage-jobs");
   },[])

  //   group application  by job  
  const groupedApplications=useMemo(()=>{
    const filtered= applications.filter((app)=>app.job.title.toLowerCase());

    return filtered.reduce((acc,app)=>{
      const jobId=app.job._id;
      if(!acc[jobId]){
        acc[jobId]={
          job:app.job,
          applications:[],
        };
      }
      acc[jobId].applications.push(app);
      return acc;
    },{});
  },[applications]);

  // resume
  const handleDownResume=(resumeUrl)=>{
    window.open(resumeUrl,"_black");
  };
  return (
      <DashboardLayout activeMenu="manage-jobs"  >
        {loading && (
          <div  className='min-h-screen bg-gray-50'>
            <div className='text-center'>
              <div className='animate-spin rounded-full w-12 h-12 border-b-2 border-blue-600 mx-auto'></div>
              <p className='mt-4 text-gray-700'>Loading Appllications...</p>
            </div>
          </div>
        )} 
        <div className=' bg-gray-50  min-h-screen'>
          {/* header */}
          <div className=' mb-8'>
            <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between'>
              <div className='flex items-center gap-4 mb-4  sm:mb-0'>
                <button onClick={()=>navigate("/manage-jobs")} className='flex group  items-center space-x-2 px-3 py-2 text-sm font-medium text-gray-700 hover:text-white bg-white/50 hover:bg-linear-to-br hover:from-blue-600 to-blue-700 border border-gray-200 hover:border-transparent rounded-xl transition-all duration-200 shadow-lg   shadow-gray-100'>
                  <ArrowLeft className='w-4 h-4 transition-transform group:hover-translate-x-1' />
                  <span>Back</span>
                </button>
                <h1 className='text-xl sm:text-2xl font-semibold text-gray-900'>Applications OverView</h1>
              </div>
            </div>
          </div>
          {/* main content  */}
          <div className='max-w-7xl mx-auto  px-4 sm:px-6 lg:px-0 pb-8'>
             {Object.keys(groupedApplications).length ===0 ? (
              // empty state
              <div className='text-center py-16'>
                <Users  className='mx-auto h-24 w-24 text-gray-300' />
                <h3 className='mt-4 text-lg font-medium text-gray-900'>No Appications availabel</h3>
                <p className='mt-2 text-gray-500'>No Application Founded at the moment</p>
              </div>
             ):(
              // application by job 
              <div className='space-y-8'>
                {Object.values(groupedApplications).map(
                  ({job,applications})=>(
                    <div key={job._id} className='bg-white rounded-xl shadow-md overflow-hidden'>
                      {/* header */}
                      <div className='bg-linear-to-r from-blue-500 to-blue-600 px-6 py-4'>
                        <div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
                          <div>
                            <h2 className='text-lg text-white font-semibold'>{job.title}</h2>
                            <div className='flex flex-wrap items-center gap-4 mt-2 text-blue-100'>
                              <div className='flex items-center gap-1'>
                                <MapPin className='w-4 h-4' />
                                <span className=' text-sm '>{job.location}</span>
                              </div>
                              <div className='flex items-center gap-1'>
                                <Briefcase className='w-4 h-4' />
                                <span className='text-sm'>{job.type}</span>
                              </div>
                              <div className='flex items-center gap-1'>
                                <span className='text-sm'>{job.category}</span>
                              </div>
                            </div>
                          </div>
                          <div className='bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2'>
                            <span className='text-sm text-white font-medium'>
                              {applications.length} Application
                              {applications.length !== 1 ? "s":"" }
                            </span>
                          </div>
                        </div>
                      </div>
                         {/* Applications */}
                         <div className='p-6'>
                          <div  className='space-y-4 '>
                            {applications.map((application)=>(
                              <div key={application._id} className=' rounded-lg flex flex-col md:flex-row md:items-center justify-between p-4 border border-gray-200 hover:bg-gray-50 transition-colors'>
                                   <div className=' items-center gap-4 flex'>
                                    {/* avatar */}
                                    <div className='shrink-0'>
                                      {application.applicant.avatar ? (
                                        <img src={application.applicant.avatar} alt={application.applicant.name} className='h-12 w-12 rounded-full  object-cover' />
                                      ):(
                                        <div className='h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center'>
                                          <span className='text-blue-600 font-semibold'>
                                            {getInitials(application.applicant.name)}
                                          </span>
                                        </div>
                                      )}
                                    </div>
                                    {/* applications info */}
                                    <div className='flex-1'>
                                      <h3 className='text-gray-900 font-semibold'>{application.applicant.name}</h3>
                                      <p className='text-sm text-gray-600'>{application.applicant.email}</p>
                                      <div  className='flex items-center gap-1 mt-1 text-gray-500 text-xs'>
                                        <Calendar  className='w-3 h-3'/>
                                        <span> Applied{" "} {moment(application.createdAt)?.format(
                                          "Do MM YYYY"
                                        )} 
                                        </span>
                                      </div>
                                    </div>
                                   </div>
                                   {/* Action */}
                                   <div className='flex items-center gap-3 mt-4 md:m-0'>
                                    <StatusBadge  status={application.status} />
                                    <button onClick={()=>handleDownResume(application.applicant.resume)} className='inline-flex items-center gap-2 px-3 py-2 bg-blue-600 text-white text-sm rounded-lg  font-medium hover:bg-blue-700 transition-all duration-300'>
                                        <Download className='h-4 w-4' />
                                        Resume
                                    </button>
                                    <button onClick={()=>setSelectedApplicant(application)} className='inline-flex items-center gap-2 px-3 py-2 border border-gray-300 bg-gray-100 text-gray-700 text-sm rounded-lg hover:bg-gray-200 transition-all font-medium duration-300 '>
                                      <Eye className='w-4 h-4' />
                                      view Profile
                                    </button>
                                   </div>
                              </div>
                            ))}
                          </div>
                         </div>
                    </div>
                  )
                )}

              </div>
             )}
             {selectedApplicant && (
              <ApplicantsProfilePreview
              selectedApplicant={selectedApplicant}
              setSelectedApplicant={setSelectedApplicant}
              handleDownResume={handleDownResume}
              handleClose={()=>{ setSelectedApplicant(null);
                fetchApplications();
               }}
               />
              
             )}
          </div>

        </div>
      </DashboardLayout>
  )
}

export default ApplicationViewer
