import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

import JobList from "../jobs/JobList";

import jobs from "../../data/jobs";

const FeaturedJobs = () => {
  const featuredJobs = jobs.filter(
    (job) => job.featured
  );

  return (
    <section className="py-24">
      <Container>
        <SectionTitle
          title="Featured Jobs"
          subtitle="Handpicked opportunities from leading companies."
        />

        <JobList jobs={featuredJobs} />
      </Container>
    </section>
  );
};

export default FeaturedJobs;