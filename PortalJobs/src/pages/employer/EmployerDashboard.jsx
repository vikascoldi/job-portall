import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import DashboardLayout from "../../component/layout/DashboardLayout";
import LoadingSpinner from "../../component/LoadingSpinner";
import {
  Briefcase,
  Building2,
  CheckCircle2,
  Plus,
  TrendingUp,
  Users,
} from "lucide-react";
import JobDashboardCard from "../../component/cards/JobDashboardCard";

import ApplicantDashboardCard from "../../component/cards/ApplicantDashboardCard";
import moment from "moment";

const Card = ({ title, headerAction, subtitle, className, children }) => {
  return (
    <div
      className={`bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200 ${className}`}
    >
      {(title || headerAction) && (
        <div className="flex items-center justify-between p-6 pb-4">
          <div>
            {title && (
              <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            )}
            {subtitle && (
              <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
            )}
          </div>
          {headerAction}
        </div>
      )}
      <div className={title ? "px-6 pb-6" : "p-6"}>{children}</div>
    </div>
  );
};

const StatCard = ({
  title,
  value,
  icon: Icon,
  trend,
  trendValue,
  color = "blue",
}) => {
  const colorClasses = {
    blue: "from-blue-500 to-blue-600",
    green: "from-emerald-500 to-emerald-600",
    purple: "from-violet-500 to-violet-600",
    orange: "from-orange-500 to-orange-600",
  };

  return (
    <Card
      className={`bg-linear-to-br ${colorClasses[color]} text-white border-0`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-white/80 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold mt-1">{value}</p>
          {trend && (
            <div className="flex items-center mt-2 text-sm">
              <TrendingUp className="w-4 h-4 mr-1" />
              <span className="font-medium">{trendValue}</span>
            </div>
          )}
        </div>
        <div className="bg-white/10 p-3 rounded-xl">
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </Card>
  );
};

const EmployerDashboard = () => {
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const getDashboardOverview = async () => {
    try {
      const response = await axiosInstance.get(API_PATHS.DASHBOARD.OVERVIEW);
      if (response.status === 200) {
        console.log("API DATA 👉", response.data); // debug
        setDashboardData(response.data);
      }
    } catch (error) {
      console.log("Dashboard API Error:", error);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);

      await new Promise((resolve) => setTimeout(resolve, 1000)); // 3 sec delay

      await getDashboardOverview(); // wait for API

      setIsLoading(false);
    };

    loadData();
  }, []);

  return (
    <div>
      <DashboardLayout activeMenu="employer-dashboard">
        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <StatCard
                title="Active Jobs"
                value={dashboardData?.counts?.totalActiveJobs || 0}
                icon={Briefcase}
                trend={true}
                trendValue={`${dashboardData?.counts?.trends?.activeJobs || 0}%`}
                color="blue"
              />

              <StatCard
                title="Total Applicants"
                value={dashboardData?.counts?.totalApplications || 0}
                icon={Users}
                trend={true}
                trendValue={`${dashboardData?.counts?.trends?.totalApplicants || 0}%`}
                color="green"
              />

              <StatCard
                title="Hired"
                value={dashboardData?.counts?.totalHired || 0}
                icon={CheckCircle2}
                trend={true}
                trendValue={`${dashboardData?.counts?.trends?.totalHired || 0}%`}
                color="purple"
              />
            </div>

            {/* Recent Jobs */}
            <div className="flex flex-col gap-4">
              <Card
                title="Recent Job Posts"
                subtitle="Your latest job postings"
                headerAction={
                  <button onClick={() => navigate("/manage-jobs")}>
                    View all
                  </button>
                }
              >
                <div>
                  {dashboardData?.data?.recentJobs?.length > 0 ? (
                    dashboardData.data.recentJobs
                      .slice(0, 3)
                      .map((job, index) => (
                        <JobDashboardCard key={index} job={job} />
                      ))
                  ) : (
                    <p className="text-gray-500 text-sm">No jobs found</p>
                  )}
                </div>
              </Card>
              {/* RAECENT APPLICATION */}
              <Card
                title="Recent Applications"
                subtitle="Latest candidate applications"
                headerAction={
                  <button
                    className="text-sm font-medium text-blue-600 hover:text-blue-700 "
                    onClick={() => navigate("/manage-jobs")}
                  >
                    View all
                  </button>
                }
              >
                <div className="space-y-3">
                  {dashboardData?.data?.recentApplications?.length > 0 ? (
                    dashboardData.data.recentApplications
                      .slice(0, 3)
                      .map((data, index) => (
                        <ApplicantDashboardCard
                          key={index}
                          applicant={data?.applicant || ""}
                          position={data?.job?.title || ""}
                          time={moment(data?.updatedAt).fromNow()}
                        />
                      ))
                  ) : (
                    <p className="text-gray-500 text-sm">No applications yet</p>
                  )}
                </div>
              </Card>
            </div>

            {/* Quick Action */}
            <Card
              title="Quick Actions"
              subtitle="Common tasks to get you started"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" >
                {[
                  {
                    title: "Post New Jobs",
                    icon: Plus,
                    color: "bg-blue-50 text-blue-700",
                    path: "/post-job",
                  },
                  {
                    title: "Review Applications",
                    icon: Users,
                    color: "bg-green-50 text-green-700",
                    path: "/manage-jobs",
                  },
                  {
                    title: "Company Settings",
                    icon: Building2,
                    color: "bg-orange-50 text-orange-700",
                    path: "/company-profile",
                  },
                ].map((action, index) => (
                  <button className=" flex items-center  space-x-3 p-4 rounded-xl border   border-gray-400 hover:border-gray-200 hover:shadow-sm transition-all duration-300" key={index} onClick={() => navigate(action.path)}>
                    <div className={`p-2 rounded-lg ${action.color}`}>
                      <action.icon />
                    </div>
                    <span className="text-gray-900  font-medium">{action.title}</span>
                  </button>
                ))}
              </div>
            </Card>
          </div>
        )}
      </DashboardLayout>
    </div>
  );
};

export default EmployerDashboard;
