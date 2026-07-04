import { useParams, Link } from "react-router-dom";
import jobs from "../data/jobs";

import Container from "../components/common/Container";
import Button from "../components/common/Button";

const JobDetails = () => {
  const { id } = useParams();

  const job = jobs.find((job) => job.id === Number(id));

  if (!job) {
    return (
      <Container className="py-20">
        <div className="text-center">
          <h1 className="text-4xl font-bold">Job Not Found</h1>
          <p className="mt-4 text-slate-500">
            The job you're looking for doesn't exist.
          </p>

          <Link to="/jobs">
            <Button className="mt-6">Back to Jobs</Button>
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-16">
      <div className="rounded-2xl bg-white p-8 shadow-lg">

        {/* Header */}

        <div className="flex flex-col gap-6 md:flex-row md:items-center">
          <img
            src={job.logo}
            alt={job.company}
            className="h-20 w-20 object-contain"
          />

          <div>
            <h1 className="text-4xl font-bold">{job.title}</h1>

            <p className="mt-2 text-lg text-slate-500">
              {job.company}
            </p>
          </div>
        </div>

        {/* Details */}

        <div className="mt-10 grid gap-6 md:grid-cols-2">

          <div>
            <p className="font-semibold">📍 Location</p>
            <p>{job.location}</p>
          </div>

          <div>
            <p className="font-semibold">💰 Salary</p>
            <p>{job.salary}</p>
          </div>

          <div>
            <p className="font-semibold">💼 Experience</p>
            <p>{job.experience}</p>
          </div>

          <div>
            <p className="font-semibold">🕒 Job Type</p>
            <p>{job.type}</p>
          </div>

          <div>
            <p className="font-semibold">📅 Posted</p>
            <p>{job.posted}</p>
          </div>

        </div>

        {/* Skills */}

        <div className="mt-12">
          <h2 className="text-2xl font-bold">
            Required Skills
          </h2>

          <div className="mt-5 flex flex-wrap gap-3">
            {job.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Description */}

        <div className="mt-12">
          <h2 className="text-2xl font-bold">
            Job Description
          </h2>

          <p className="mt-4 leading-8 text-slate-600">
            We are looking for a passionate {job.title} to join our team.
            You will collaborate with talented engineers to build scalable,
            high-quality software products and deliver exceptional user
            experiences.
          </p>
        </div>

        {/* Responsibilities */}

        <div className="mt-12">
          <h2 className="text-2xl font-bold">
            Responsibilities
          </h2>

          <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-600">
            <li>Develop high-quality software solutions.</li>
            <li>Collaborate with cross-functional teams.</li>
            <li>Write clean and maintainable code.</li>
            <li>Participate in code reviews.</li>
            <li>Troubleshoot and fix production issues.</li>
          </ul>
        </div>

        {/* Apply */}

        <div className="mt-12 flex gap-4">
          <Button>
            Apply Now
          </Button>

          <Link to="/jobs">
            <Button variant="secondary">
              Back to Jobs
            </Button>
          </Link>
        </div>

      </div>
    </Container>
  );
};

export default JobDetails;