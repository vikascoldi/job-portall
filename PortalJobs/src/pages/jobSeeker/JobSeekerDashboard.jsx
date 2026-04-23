import React, { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import LoadingSpinner from "../../component/LoadingSpinner";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import { Filter, Grid, List, Search, X } from "lucide-react";
import FilterContent from "./component/FilterContent";
import toast from "react-hot-toast";
import SearchHeader from "./component/SearchHeader";
import Navbar from "../../component/layout/Navbar";
import JobCard from "../../component/cards/JobCard";

const JobSeekerDashboard = () => {
  const { user } = useAuth();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState("grid");
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  // filters state
  const [filters, setFilters] = useState({
    keyword: "",
    location: "",
    category: "",
    type: "",
    minSalary: "",
    maxSalary: "",
  });

  // sidebar collapse
  const [expandedSections, setExpandedSections] = useState({
    jobType: true,
    salary: true,
    category: true,
  });

  // fetch jobs
  const fetchJobs = async (filterParams = {}) => {
    try {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams();

      if (filterParams.keyword) params.append("keyword", filterParams.keyword);
      if (filterParams.location) params.append("location", filterParams.location);
      if (filterParams.minSalary) params.append("minSalary", filterParams.minSalary);
      if (filterParams.maxSalary) params.append("maxSalary", filterParams.maxSalary);
      if (filterParams.type) params.append("type", filterParams.type);
      if (filterParams.category) params.append("category", filterParams.category);
      if (user) params.append("userId", user?._id);

      const response = await axiosInstance.get(
        `${API_PATHS.JOBS.GET_ALL_JOBS}?${params.toString()}`
      );

      const jobsData = Array.isArray(response.data)
        ? response.data
        : response.data.jobs || [];

      setJobs(jobsData);
    } catch (error) {
      console.error("Error fetching jobs:", error);
      setError("Failed to fetch jobs. Please try again later");
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  // debounce filter
  useEffect(() => {
    const timeOutId = setTimeout(() => {
      const apiFilters = {
        keyword: filters.keyword,
        location: filters.location,
        minSalary: filters.minSalary,
        maxSalary: filters.maxSalary,
        category: filters.category,
        type: filters.type,
      };

      const hasFilters = Object.values(apiFilters).some(
        (value) =>
          value !== "" &&
          value !== false &&
          value !== null &&
          value !== undefined
      );

      if (hasFilters) {
        fetchJobs(apiFilters);
      } else {
        fetchJobs();
      }
    }, 500);

    return () => clearTimeout(timeOutId);
  }, [filters, user]);

  const handleFiltersChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const clearAllFilters = () => {
    setFilters({
      keyword: "",
      location: "",
      category: "",
      type: "",
      minSalary: "",
      maxSalary: "",
    });
  };

  // mobile filter UI
  const mobileFiltersOverlay = () => (
    <div
      className={`fixed inset-0 z-50 lg:hidden ${
        showMobileFilters ? "" : "hidden"
      }`}
    >
      <div
        className="fixed inset-0 bg-black/50"
        onClick={() => setShowMobileFilters(false)}
      />
      <div className="fixed inset-y-0 right-0 w-full max-w-sm bg-white shadow-xl">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-gray-900 font-bold text-lg">Filters</h3>
          <button
            onClick={() => setShowMobileFilters(false)}
            className="p-2 hover:bg-gray-100 rounded-xl"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto h-full pb-20">
          <FilterContent
            toggleSection={toggleSection}
            clearAllFilters={clearAllFilters}
            expandedSections={expandedSections}
            filters={filters}
            handleFiltersChange={handleFiltersChange}
          />
        </div>
      </div>
    </div>
  );

  const toggleSaveJob = async (jobId, isSaved) => {
    try {
      if (isSaved) {
        await axiosInstance.delete(API_PATHS.JOBS.UNSAVE_JOB(jobId));
        toast.success("Job removed successfully");
      } else {
        await axiosInstance.post(API_PATHS.JOBS.SAVE_JOB(jobId));
        toast.success("Job saved successfully!");
      }
      fetchJobs();
    } catch (error) {
      toast.error("Something went wrong! Try again later");
    }
  };

  const applyToJob = async (jobId) => {
    try {
      await axiosInstance.post(
        API_PATHS.APPLICATIONS.APPLY_TO_JOB(jobId)
      );
      toast.success("Applied to job successfully!");
      fetchJobs();
    } catch (error) {
      const errorMsg = error?.response?.data?.message;
      toast.error(errorMsg || "Something went wrong. Please try again");
    }
  };

  // loading fix
  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="bg-linear-to-r from-blue-50 via-white to-purple-50">
      <Navbar />

      <div className="min-h-screen mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-8">
          {/* search */}
          <SearchHeader
            filters={filters}
            handleFiltersChange={handleFiltersChange}
          />

          <div className="flex gap-6 lg:gap-8">
            {/* sidebar */}
            <div className="hidden lg:block w-80 shrink-0">
              <div className="bg-white/80 backdrop-blur-xl rounded-lg shadow-lg  border border-gray-300 p-6 sticky top-20">
                <h3 className="font-bold text-gray-900 text-xl mb-6">
                  Filter Jobs
                </h3>

                <FilterContent
                  toggleSection={toggleSection}
                  clearAllFilters={clearAllFilters}
                  expandedSections={expandedSections}
                  filters={filters}
                  handleFiltersChange={handleFiltersChange}
                />
              </div>
            </div>

            {/* main */}
            <div className="flex-1">
              <div className="flex justify-between mb-6 gap-4">
                <p className="text-gray-600">
                  Showing{" "}
                  <span className="font-bold text-gray-900">
                    {jobs.length}
                  </span>{" "}
                  jobs
                </p>

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowMobileFilters(true)}
                    className="lg:hidden flex items-center gap-2 bg-white px-4 py-2 rounded-xl border"
                  >
                    <Filter className="w-4 h-4" />
                    Filters
                  </button>

                  <div className="flex border border-gray-300 rounded-xl p-1 bg-white">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`p-2 ${
                        viewMode === "grid" ? "bg-blue-600 rounded-lg text-white" : ""
                      }`}
                    >
                      <Grid className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => setViewMode("list")}
                      className={`p-2 ${
                        viewMode === "list" ? "bg-blue-600 rounded-lg text-white" : ""
                      }`}
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* no jobs */}
              {jobs.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-2xl">
                  <Search className="w-16 h-16 mx-auto text-gray-400" />
                  <h3 className="text-xl font-bold mt-4">No Jobs Found</h3>
                  <p className="text-gray-600">
                    Try adjusting your search criteria or filters.
                  </p>
                  <button
                    onClick={clearAllFilters}
                    className="bg-blue-600 text-white px-6 py-3 mt-4 rounded-xl"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <div
                  className={
                    viewMode === "grid"
                      ? "grid grid-cols-1 lg:grid-cols-2 gap-6"
                      : "space-y-4"
                  }
                >
                  {jobs.map((job) => (
                    <JobCard
                      key={job._id}
                      job={job}
                      onClick={() => navigate(`/job/${job._id}`)}
                      onToggleSave={() =>
                        toggleSaveJob(job._id, job.isSaved)
                      }
                      onApply={() => applyToJob(job._id)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* mobile filters */}
        {mobileFiltersOverlay()}
      </div>
    </div>
  );
};

export default JobSeekerDashboard;