import { Search, MapPin } from "lucide-react";
import Button from "../common/Button";

const HeroSearch = () => {
  return (
    <div className="mx-auto mt-14 max-w-5xl rounded-2xl bg-white p-5 shadow-xl">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="flex items-center gap-3 rounded-xl border px-4 py-3">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            type="text"
            placeholder="Job title or keyword"
            className="w-full outline-none"
          />
        </div>

        <div className="flex items-center gap-3 rounded-xl border px-4 py-3">
          <MapPin className="h-5 w-5 text-slate-400" />
          <input
            type="text"
            placeholder="Location"
            className="w-full outline-none"
          />
        </div>

        <Button className="w-full">
          Search Jobs
        </Button>
      </div>
    </div>
  );
};

export default HeroSearch;