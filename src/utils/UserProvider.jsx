
import React, { useReducer } from "react";
import UserContext from "./UserContext";

const initialState = {
  user: {
    name: "Prachurya Ray",
    email: "prachurya@example.com",
    skills: ["React", "Node"],
  },
  applications: [], 
};

function reducer(state, action) {
  switch (action.type) {
    case "APPLY_JOB":
      if (state.applications.includes(action.payload)) return state;
      return {
        ...state,
        applications: [...state.applications, action.payload],
      };

    default:
      return state;
  }
}

export default function UserProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const applyJob = (jobId) => {
    dispatch({ type: "APPLY_JOB", payload: jobId });
  };

  return (
    <UserContext.Provider
      value={{
        user: state.user,
        applications: state.applications,
        applyJob,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
