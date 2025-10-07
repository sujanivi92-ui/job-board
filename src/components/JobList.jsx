import React from 'react';
import JobCard from './JobCard';

const JobList = () => {
  // Sample jobs data
  const jobs = [
    {
      id: 1,
      title: "Senior Frontend Developer",
      company: "TechCorp Inc.",
      location: "San Francisco, CA",
      isRemote: true,
      salary: 145000
    },
    {
      id: 2,
      title: "Backend Engineer",
      company: "DataSystems LLC",
      location: "New York, NY",
      isRemote: false,
      salary: 125000
    },
    {
      id: 3,
      title: "Full Stack Developer",
      company: "StartUpXYZ",
      location: "Austin, TX",
      isRemote: true,
      salary: 95000
    },
    {
      id: 4,
      title: "DevOps Engineer",
      company: "CloudTech Solutions",
      location: "Remote",
      isRemote: true,
      salary: 135000
    },
    {
      id: 5,
      title: "Junior Web Developer",
      company: "Local Business Co.",
      location: "Chicago, IL",
      isRemote: false,
      salary: 65000
    },
    {
      id: 6,
      title: "Product Manager",
      company: "Innovation Labs",
      location: "Boston, MA",
      isRemote: true,
      salary: 155000
    }
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ textAlign: 'center', color: '#1f2937' }}>
        Job Board - Find Your Dream Job
      </h1>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        {jobs.map(job => (
          <JobCard
            key={job.id}
            title={job.title}
            company={job.company}
            location={job.location}
            salary={job.salary}
            isRemote={job.isRemote}
          />
        ))}
      </div>
    </div>
  );
};

export default JobList;