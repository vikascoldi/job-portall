import { useEffect, useState } from "react";
import { MapPin, Briefcase, Eye, Send } from "lucide-react";

import { useLocation, useNavigate } from "react-router-dom";
import { CATEGORIES, JOB_TYPES } from "../../utils/data";
import DashboardLayout from "../../component/layout/DashboardLayout";
import InputField from "../../component/input/InputField";
import SelectField from "../../component/input/SelectField";
import TextareaField from "../../component/input/TextareaField";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";

import toast from "react-hot-toast";
import JobPostingPreview from "../../component/cards/JobPostingPreview";

const JobPostingForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const jobId = location.state?.jobId || null;

  const [formData, setFormData] = useState({
    jobTitle: "",
    location: "",
    category: "",
    jobType: "",
    description: "",
    requirements: "",
    salaryMin: "",
    salaryMax: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPreview, setIsPreview] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.jobTitle) newErrors.jobTitle = "Job title is required";
    if (!formData.category) newErrors.category = "Select category";
    if (!formData.jobType) newErrors.jobType = "Select job type";
    if (!formData.description) newErrors.description = "Description required";
    if (!formData.requirements)
      newErrors.requirements = "Requirements required";

    if (!formData.salaryMin || !formData.salaryMax) {
      newErrors.salary = "Salary required";
    } else if (Number(formData.salaryMin) > Number(formData.salaryMax)) {
      newErrors.salary = "Min > Max not allowed";
    }

    return newErrors;
  };

  const isFormValid = () => {
    return Object.keys(validateForm()).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error("Please fix form errors ❌");
      return;
    }

    setIsSubmitting(true);

    const JobPayload = {
      title: formData.jobTitle,
      description: formData.description,
      requirements: formData.requirements,
      location: formData.location,
      category: formData.category,
      type: formData.jobType,
      salaryMin: formData.salaryMin,
      salaryMax: formData.salaryMax,
    };

    try {
      const response = jobId
        ? await axiosInstance.put(API_PATHS.JOBS.UPDATE_JOB(jobId), JobPayload)
        : await axiosInstance.post(API_PATHS.JOBS.POST_JOB, JobPayload);

      if (response.status === 200 || response.status === 201) {
        toast.success(
          jobId ? "Job Updated Successfully 🎉" : "Job Posted Successfully 🎉",
        );

        setFormData({
          jobTitle: "",
          location: "",
          category: "",
          jobType: "",
          description: "",
          requirements: "",
          salaryMin: "",
          salaryMax: "",
        });

        navigate("/employer-dashboard");
        return;
      }
      console.error("unexpected response", response);
      toast.error("something went wrong,Please try  again.");
      console.log("Payload:", JobPayload);
    } catch (error) {
      if (error.response?.data?.message) {
        console.error("Api  Error", error.response.data.message);
        toast.error(error.response.data.message);
      } else {
        console.error("Unexpected error", error);
        toast.error("Failed To Post/update job.Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const fetchJobDetails = async () => {
      if (jobId) {
        try {
          const response = await axiosInstance.get(
            API_PATHS.JOBS.GET_JOB_BY_ID(jobId),
          );
          const jobData = response.data;
          if (jobData) {
            setFormData({
              jobTitle: jobData.title,
              location: jobData.location,
              category: jobData.category,
              jobType: jobData.type,
              description: jobData.description,
              requirements: jobData.requirements,
              salaryMin: jobData.salaryMin,
              salaryMax: jobData.salaryMax,
            });
          }
        } catch (error) {
          console.error("Error fetching Job details")
          if(error.response){
            console.error("Api Error",error.response.data.message)
          }
        }
      }

    };
    fetchJobDetails();
  },[]);

  if (isPreview) {
    return (
      <DashboardLayout activeMenu="post-job">
        <JobPostingPreview formData={formData} setIsPreview={setIsPreview} />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout activeMenu="post-job">
      <div className="min-h-screen py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white shadow-xl rounded-2xl p-6">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-bold">Post a New Job</h2>
                <p className="text-sm text-gray-500">Fill out the form below</p>
              </div>

              <button
                type="button"
                onClick={() => setIsPreview(true)}
                disabled={!isFormValid()}
                className="group flex items-center space-x-2 px-5 py-2 border rounded-lg hover:bg-gray-100 disabled:opacity-50"
              >
                <Eye className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
                <span>Preview</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <InputField
                label="Job Title"
                id="jobTitle"
                placeholder="e.g. Senior Frontend Developer"
                value={formData.jobTitle}
                onChange={(e) => handleInputChange("jobTitle", e.target.value)}
                error={errors.jobTitle}
                required
                icon={Briefcase}
              />

              <InputField
                label="Location"
                id="location"
                placeholder="e.g. Delhi, Mumbai, Remote"
                value={formData.location}
                onChange={(e) => handleInputChange("location", e.target.value)}
                icon={MapPin}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
                <SelectField
                  label="Category"
                  placeholder="Select category"
                  value={formData.category}
                  onChange={(e) =>
                    handleInputChange("category", e.target.value)
                  }
                  options={CATEGORIES}
                  error={errors.category}
                />

                <SelectField
                  label="Job Type"
                  value={formData.jobType}
                  placeholder="Select job type"
                  onChange={(e) => handleInputChange("jobType", e.target.value)}
                  options={JOB_TYPES}
                  error={errors.jobType}
                />
              </div>

              <TextareaField
                label="Job Description"
                placeholder="Describe the role, responsibilities, and expectations..."
                value={formData.description}
                onChange={(e) =>
                  handleInputChange("description", e.target.value)
                }
                error={errors.description}
              />

              <TextareaField
                label="Requirements"
                value={formData.requirements}
                placeholder="List required skills, experience, and qualifications..."
                onChange={(e) =>
                  handleInputChange("requirements", e.target.value)
                }
                error={errors.requirements}
              />

              <div className="space-y-2">
                <label>
                  Salary Range <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-3 mt-2">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-gray-500 text-sm">₹</span>
                    </div>

                    <input
                      type="number"
                      placeholder="Min"
                      value={formData.salaryMin}
                      onChange={(e) =>
                        handleInputChange("salaryMin", e.target.value)
                      }
                      className="border p-2 pl-8 rounded w-full"
                    />
                  </div>

                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-gray-500 text-sm">₹</span>
                    </div>

                    <input
                      type="number"
                      placeholder="Max"
                      value={formData.salaryMax}
                      onChange={(e) =>
                        handleInputChange("salaryMax", e.target.value)
                      }
                      className="border p-2 pl-8 rounded w-full"
                    />
                  </div>
                </div>

                {errors.salary && (
                  <p className="text-red-500 text-sm">{errors.salary}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 text-white py-3 rounded-lg flex justify-center items-center gap-2"
              >
                {isSubmitting ? (
                  "Publishing..."
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Publish Job
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default JobPostingForm;
