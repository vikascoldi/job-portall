import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import toast from 'react-hot-toast';
import Navbar from '../../component/layout/Navbar';
import { ArrowLeft, Bookmark, Grid, List } from 'lucide-react';
import JobCard from '../../component/cards/JobCard';

const SavedJobs = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [savedJobList, setSavedJobList] = useState([]);
  const [viewMode, setViewMode] = useState("grid");

  const getSavedJobs = async () => {
    try {
      const response = await axiosInstance.get(API_PATHS.JOBS.GET_SAVED_JOBS);
      setSavedJobList(response.data);
    } catch (error) {
      console.error("Error fetching job details", error);
    }
  };

  const handleUnSavedJObs = async (jobId) => {
    try {
      await axiosInstance.delete(API_PATHS.JOBS.UNSAVE_JOB(jobId));
      toast.success("Job removed successfully!");
      getSavedJobs();
    } catch (error) {
      toast.error("Something went wrong Try again later");
    }
  };

  useEffect(() => {
    if (user) {
      getSavedJobs();
    }
  }, [user]);

  return (
    <div>
      <Navbar />

      <div>
        <div>

          {/* HEADER */}
          <div>
            <button onClick={() => navigate(-1)}>
              <ArrowLeft />
            </button>
            <h1>Saved Jobs</h1>
          </div>

          {/* VIEW TOGGLE */}
          <div>
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-lg ${
                viewMode === "grid"
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Grid />
            </button>

            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-lg ${
                viewMode === "list"
                  ? "bg-blue-600 text-white"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <List />
            </button>
          </div>

          {/* CONTENT */}
          <div>
            {savedJobList.length === 0 ? (
              <div>
                <Bookmark />

                <h3>You have not saved any jobs yet</h3>
                <p>Start saving jobs interest you to view them later.</p>

                <button onClick={() => navigate("/find-jobs")}>
                  Browse Jobs
                </button>
              </div>
            ) : (
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-4 lg:gap-6"
                    : "space-y-4 lg:space-y-6"
                }
              >
                {savedJobList
                  .filter((savedJob) => savedJob?.job) // ✅ prevent crash
                  .map((savedJob) => (
                    <JobCard
                      key={savedJob._id}
                      job={savedJob.job}
                      onClick={() =>
                        navigate(`/job/${savedJob.job._id}`)
                      }
                      onToggleSave={() =>
                        handleUnSavedJObs(savedJob.job._id)
                      }
                      saved
                    />
                  ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default SavedJobs;