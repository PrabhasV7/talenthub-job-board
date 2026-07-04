import { useEffect, useState } from "react";

import Container from "../components/common/Container";
import SectionTitle from "../components/common/SectionTitle";

import JobList from "../components/jobs/JobList";

import { getSavedJobs } from "../utils/localStorage";

const SavedJobs = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    setJobs(getSavedJobs());
  }, []);

  return (
    <section className="py-20">
      <Container>
        <SectionTitle
          title="Saved Jobs"
          subtitle="Your bookmarked opportunities."
        />

        {jobs.length > 0 ? (
          <JobList jobs={jobs} />
        ) : (
          <p className="text-center text-slate-500">
            No saved jobs yet.
          </p>
        )}
      </Container>
    </section>
  );
};

export default SavedJobs;