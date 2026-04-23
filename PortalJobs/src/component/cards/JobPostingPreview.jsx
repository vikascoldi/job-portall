import React from "react";
import { useAuth } from "../../context/AuthContext";
import { ArrowLeft, Building2, Clock, MapPin, Users } from "lucide-react";
import { CATEGORIES, JOB_TYPES } from "../../utils/data";

const JobPostingPreview = ({ formData, setIsPreview }) => {
  const { user } = useAuth();
  const currencies = [{ value: "rupees", label: "₹" }];
  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50/30 to-purple-50/20  py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl  mx-auto">
        {/* header with glassmorphism effect */}
        <div className="mb-8 backdrop-blur-sm bg-white/80 border border-white/20 shadow-xl rounded-lg px-6 pt-3">
          <div className="flex justify-between">
            <div className="flex items-center space-x-3">
              <h2 className="text-lg md:text-xl font-bold text-gray-900">
                Job Preview
              </h2>
            </div>
            <button
              className=" group items-center space-x-2 px-6 py-3 text-xs md:text-sm flex font-medium text-gray-600 hover:text-white bg-white/50 hover:bg-linear-to-br hover:from-blue-500 hover:to-blue-600 border border-gray-200 rounded-xl transition-all duration-300 shadow-lg shadow-gray-100 hover:shadow-xl transform hover:translate-y-0.5 "
              onClick={() => setIsPreview(false)}
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              <span>Back to Edit</span>
            </button>
          </div>
          {/* main content card */}
          <div className="">
            {/* hero section with clen bg */}
            <div className="relative bg-white px-0 pb-8 mt-8 border-b border-gray-100">
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-0">
                  <div className="flex-1">
                    <h1 className="text-lg lg:text-xl font-semibold mb-2 leading-tight text-gray-900 ">
                      {formData.jobTitle}
                    </h1>
                    <div className="flex   items-center text-gray-600 space-x-4">
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4 " />
                        <span className="text-sm font-medium">
                          {formData.isRemote ? "Remote" : formData.location}
                        </span>
                        {formData.isRemote && formData.location && (
                          <span className="text-sm text-gray-600">
                            {" "}
                            .{formData.location}{" "}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  {user?.companyLogo ? (
                    <img
                      src={user.companyLogo}
                      alt="Company Logo"
                      className="h-16 md:h-20 w-16 md:w-20 object-cover rounded-2xl border-4 border-white/20 "
                    />
                  ) : (
                    <div className="h-20 w-20  bg-gray-50 border-2 border-gray-200 rounded-2xl flex items-center justify-center">
                      <Building2 className="h-8 w-8 text-gray-600" />
                    </div>
                  )}
                </div>
                {/* tags */}
                {/* Tags */}
                <div className="flex flex-wrap gap-3 mt-6 md:mt-0">
                  <span className="px-4 py-2 bg-blue-50 text-sm text-blue-700 font-semibold rounded-full border border-blue-200">
                    {
                      CATEGORIES.find((c) => c.value === formData.category)
                        ?.label
                    }
                  </span>

                  <span className="bg-purple-50 px-4 py-2 text-sm font-semibold text-purple-700 rounded-full border border-purple-200">
                    {JOB_TYPES.find((j) => j.value === formData.jobType)?.label}
                  </span>

                  <div className="flex items-center space-x-1 px-4 py-2 bg-gray-50 text-sm text-gray-700 font-semibold rounded-full border border-gray-200">
                    <Clock className="h-4 w-4" />
                    <span>Posted today</span>
                  </div>
                </div>
              </div>
            </div>
            {/* content sectION */}
            <div className="px-0 pb-8 space-y-8">
              {/* salary section */}
              <div className="relative overflow-hidden bg-linear-to-br from-emerald-50 to-teal-50 border border-emerald-100 p-6 rounded-2xl">
                <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-emerald-400/10 to-teal-400/10 rounded-full -translate-y-16 translate-x-16 "></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 flex items-center justify-center bg-linear-to-br from-emerald-500 to-teal-500 rounded-xl">
                        <span className="w-4 md:w-6 h-4 md:h-6 flex items-center justify-center text-white">
                          ₹
                        </span>
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-gray-900 mb-1">
                          Compensation
                        </h3>
                        <div className="text-sm flex items-center md:text-lg font-bold text-gray-900">
                          {
                            currencies.find(
                              (c) => c.value === formData.currency,
                            )?.label
                          }
                          {formData.salaryMin.toLocaleString()}-{" "}
                          {
                            currencies.find(
                              (c) => c.value === formData.currency,
                            )?.label
                          }
                          {formData.salaryMax.toLocaleString()}
                          <span className="text-sm md:text-lg text-gray-600 font-normal ml-2 ">
                            per year
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="hidden md:flex items-center space-x-2 text-sm text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                      <Users className="h-4 w-4" />
                      <span>Competitive</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* job desription */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-900 flex items-center space-x-3">
                  <div className="w-1 h-8 bg-linear-to-br from-blue-500 to-purple-600 rounded-full"></div>
                  <span className="text-base md:text-lg">About This Role</span>
                </h3>
                <div className="bg-gray-50 border border-gray-100 rounded-xl p-6">
                  <div className="text-sm text-gray-700 leading-relaxed  whitespace-pre-wrap  ">
                    {formData.description}
                  </div>
                </div>
              </div>
               {/* requiremt */}
               <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-900 flex items-center space-x-3">
                  <div className="w-1 h-8 bg-linear-to-br from-purple-500 to-pink-600 rounded-full">
                  </div>
                  <span className="text-base md:text-lg">What We're Looking For</span>
                </h3>
                <div className="bg-linear-to-br from-purple-50 t-pink-50 border border-purple-100 rounded-xl p-6">
                  <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {formData.requirements  }
                  </div>
                </div>


               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobPostingPreview;
