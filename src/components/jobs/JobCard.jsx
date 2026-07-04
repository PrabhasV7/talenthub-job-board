import {
  Bookmark,
  Briefcase,
  MapPin,
  Wallet,
} from "lucide-react";
import toast from "react-hot-toast";

import {
  getSavedJobs,
  saveJob,
  removeJob,
} from "../../utils/localStorage";

import Button from "../common/Button";
import { useNavigate } from "react-router-dom";

const JobCard = ({ job }) => {
    const navigate = useNavigate();
      const saved = getSavedJobs().some(
        (item) => item.id === job.id
      );

      const handleSave = () => {
        if (saved) {
          removeJob(job.id);
          toast.success("Removed from Saved Jobs");
        } else {
          saveJob(job);
          toast.success("Saved Successfully");
        }

        window.location.reload();
      };

    const handleApply = () => {
        toast.success("Application feature coming soon!");
        };
  return (
    <div className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl">
      <div className="flex items-start justify-between">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm">
          <img
            src={job.logo}
            alt={job.company}
            className="h-10 w-10 object-contain"
          />
        </div>
        
         <div className="flex items-start justify-between">

            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
              {job.type}
            </span>

            <Bookmark
              size={20}
              onClick={handleSave}
              fill={saved ? "currentColor" : "none"}
              className={`cursor-pointer transition ${
                saved ? "text-blue-600" : "text-slate-400 hover:text-blue-600"
              }`}
            />

          </div>

        
      </div>

          <h3 className="mt-5 text-2xl font-bold leading-tight text-slate-900">
            {job.title}
          </h3>

      <div className="mt-2 flex items-center gap-2 text-slate-500">
        <span className="font-medium">{job.company}</span>

        <span>•</span>

        <span>{job.location}</span>
      </div>

      <div className="mt-5 space-y-2 text-sm text-slate-600">
        <div className="flex items-center gap-2">
          <MapPin size={16} />
          {job.location}
        </div>

        <div className="flex items-center gap-2">
          <Wallet size={16} />
          {job.salary}
        </div>

        <div className="flex items-center gap-2">
          <Briefcase size={16} />
          {job.experience}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {job.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700"
          >
            {skill}
          </span>
        ))}
      </div>

       <div className="mt-6 flex items-center border-t border-slate-100 pt-5">
          <span className="text-sm text-slate-500">
            Posted {job.posted}
          </span>
        </div>

       <div className="mt-6 flex gap-3">
           <Button
              variant="secondary"
              className="flex-1"
              onClick={() => navigate(`/jobs/${job.id}`)}
            >
              View Details
            </Button>

            <Button
              className="flex-1"
              onClick={handleApply}
            >
              Apply Now
            </Button>
        </div>
    </div>
  );
};

export default JobCard;