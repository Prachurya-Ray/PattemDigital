
import React, { useContext } from "react";
import UserContext from "../utils/UserContext";
import { sampleJobs } from "../config";

export default function Profile() {
  const { user, applications } = useContext(UserContext);

  const appliedJobsList = sampleJobs.filter((job) =>
    applications.includes(job.id)
  );

  return (
    <div className="p-8 border-1 border-gray-300 mx-8 rounded">
      <h1 className="text-3xl font-bold">Profile</h1>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Skills: {user.skills.join(", ")}</p>

      <h2>Applied Jobs</h2>
      {appliedJobsList.length > 0 ? (
        <ul>
          {appliedJobsList.map((job) => (
            <li key={job.id}>
              {job.title} - {job.company}
            </li>
          ))}
        </ul>
      ) : (
        <p>No jobs applied yet.</p>
      )}
    </div>
  );
}
