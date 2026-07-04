export const getSavedJobs = () => {
  return JSON.parse(localStorage.getItem("savedJobs")) || [];
};

export const saveJob = (job) => {
  const jobs = getSavedJobs();

  if (!jobs.find((item) => item.id === job.id)) {
    jobs.push(job);
    localStorage.setItem("savedJobs", JSON.stringify(jobs));
  }
};

export const removeJob = (id) => {
  const jobs = getSavedJobs().filter((job) => job.id !== id);

  localStorage.setItem("savedJobs", JSON.stringify(jobs));
};