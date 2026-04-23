import { Clock } from "lucide-react";
import React from "react";

const ApplicantDashboardCard = ({ applicant, position, time }) => {
  return (
    <div className="flex items-center justify-between p-4 rounded-xl border border-gray-400 hover:border-gray-600 hover:bg-blue-50 transition-all duration-300">
      
      <div className="flex items-center space-x-4 ">
        
        <div className="h-10 w-10 bg-linear-to-br from-indigo-400 to-indigo-500 flex items-center justify-center rounded-xl">
          <span className="text-white">
            {applicant?.name?.[0]?.toUpperCase() || "?"}
          </span>
        </div>

        <div>
          <h4 className="text-gray-900 text-[15px] font-medium ">
            {applicant?.name || "Unknown"}
          </h4>
          <p className="text-xs text-gray-500">{position}</p>
        </div>

      </div>

      <div className="flex items-center space-x-3">
        <div className="flex items-center text-xs text-gray-500">
          <Clock className="h-3 w-3 mr-1 " />
          {time}
        </div>
      </div>

    </div>
  );
};

export default ApplicantDashboardCard;