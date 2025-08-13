import React from "react";
import { sampleJobs } from "../config";

const useFindJobDetails = (id) => {

  let data = sampleJobs.filter((datas) => datas.id == id);

  return data;
};

export default useFindJobDetails;
