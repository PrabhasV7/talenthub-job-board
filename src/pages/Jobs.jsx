import { useMemo, useState } from "react";

import jobs from "../data/jobs";

import Container from "../components/common/Container";
import SectionTitle from "../components/common/SectionTitle";
import JobList from "../components/jobs/JobList";

const Jobs = () => {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(search.toLowerCase()) ||
        job.company.toLowerCase().includes(search.toLowerCase());

      const matchesType =
        type === "All" || job.type === type;

      return matchesSearch && matchesType;
    });
  }, [search, type]);

  return (
    <section className="py-20">
      <Container>
        <SectionTitle
          title="Browse Jobs"
          subtitle="Search and filter jobs from top companies."
        />

        <div className="mb-10 grid gap-4 md:grid-cols-2">
          <input
            type="text"
            placeholder="Search by title or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
          />

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
          >
            <option>All</option>
            <option>Full Time</option>
            <option>Remote</option>
            <option>Hybrid</option>
          </select>
        </div>
        {filteredJobs.length>0?(
            <JobList jobs={filteredJobs} />
          ):(
            <p className="py-10 text-center text-slate-500 text-lg">
              No jobs found
            </p>
          )
        }
      </Container>
    </section>
  );
};

export default Jobs;