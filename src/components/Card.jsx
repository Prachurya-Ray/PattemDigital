// components/Card.jsx
import React, { useContext } from "react";
import UserContext from "../utils/UserContext";

const Card = ({ data }) => {
  const { title, company, location, salary, description, id } = data;
  const { applyJob, applications } = useContext(UserContext);

  const alreadyApplied = applications.includes(id);

  return (
    <div className="p-4 border-1 border-gray-300 m-4 rounded">
      <h1 className="text-xl font-bold">{title}</h1>
      <h2>{company}</h2>
      <h2>{location}</h2>
      <h2>{salary}</h2>
      <p>{description}</p>
      <button
        onClick={(e) => {
          e.preventDefault(); 
          applyJob(id);
        }}
        className={`px-2 py-1 rounded text-white ${
          alreadyApplied ? "bg-gray-400" : "bg-blue-500"
        }`}
        disabled={alreadyApplied}
      >
        {alreadyApplied ? "Applied" : "Apply"}
      </button>
    </div>
  );
};

export default Card;
