import React from "react";
import Card from "./components/Card";
import { sampleJobs } from "./config";
import { Link } from "react-router-dom";

const App = () => {
  return (
    <div class="grid grid-cols-10 grid-rows-2 gap-4 mx-16">
      <div class="col-span-7 row-span-2 p-4 border-1 border-gray-300 flex flex-col">
        <input
          type="text"
          name=""
          id=""
          placeholder="Search Jobs"
          className="border-1 border-gray-300 rounded px-4 py-2"
        />
        <div className="cards grid grid-cols-1 md:grid-cols-3 ">
          {sampleJobs.map((data) => {
            return (
              <Link key={data.id} to={"/job/" + data.id}>
                <Card data={data} />
              </Link>
            );
          })}
        </div>
      </div>

      <div className="col-span-3 p-4 border-1 border-gray-300">
        User 
      </div>

      <div className="col-span-3 p-4 border-1 border-gray-300">
        To Be Used
      </div>
    </div>
  );
};

export default App;
