import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import useFindJobDetails from "../utils/useFindJobDetails";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";
import UserContext from "../utils/UserContext";

const CardDetails = () => {
  const { id } = useParams();
  const data = useFindJobDetails(id);

  const { title, company, location, salary, description, requirements } =
    data[0];
  const { applyJob, applications } = useContext(UserContext);
  const alreadyApplied = applications.includes(id);
  return (
    <div className="p-8 border-1 border-gray-300 mx-8 rounded">
      <Link to={"/"}>
        <button className="flex gap-2 items-center mb-4 cursor-pointer">
          <FaArrowLeft />
          Back
        </button>
      </Link>
      <h1 className="text-4xl">{title}</h1>
      <h2 className="text-2xl">{company}</h2>
      <h3>{location}</h3>
      <h3>{salary}</h3>
      <h3>{description}</h3>
      <h3 className="font-bold">Requirements</h3>
      <ul className="list-disc list-inside">
        {requirements.map((req, index) => (
          <li key={index}>{req}</li>
        ))}
      </ul>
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

export default CardDetails;
