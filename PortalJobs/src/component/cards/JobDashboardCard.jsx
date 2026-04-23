import { Briefcase } from "lucide-react";
import moment from "moment";

const JobDashboardCard = ({ job }) => {
  return (
    <div className="flex items-center mb-3 justify-between p-4 rounded-xl border border-gray-400 hover:bg-blue-50 transition-all duration-300">
      
      <div  className="flex mt-1  items-center gap-3">
        
        <div className="bg-blue-100 p-2 rounded-xl flex items-center justify-center">
          <Briefcase className="w-5 h-5 text-gray-600" />
        </div>

        <div>
          <h4 className="text-sm font-semibold text-gray-900">
            {job?.title || "No Title"}
          </h4>
          <p className="text-xs text-gray-500">
            {job?.location || "N/A"} • {moment(job?.createdAt).format("Do MMM YYYY")}
          </p>
        </div>

      </div>

      <div>
        <span
          className={`px-3 py-1 text-xs font-medium rounded-full ${
            !job?.isClosed
              ? "bg-green-100 text-green-700"
              : "bg-gray-100 text-gray-600"
          }`}
        >
          {job?.isClosed ? "Closed" : "Active"}
        </span>
      </div>

    </div>
  );
};

export default JobDashboardCard;