// import { createRoot } from 'react-dom/client'
import React from "react";
import ReactDOM from "react-dom/client";
import './index.css'
import App from './App'
import Header from './components/Header';
import { Outlet, createBrowserRouter, RouterProvider } from "react-router-dom";
import CardDetails from "./components/CardDetails";
import Profile from "./components/Profile";
import UserProvider from "./utils/UserProvider";


const AppLayout = () => {

  return (
    <React.Fragment>
      <UserProvider>
        <Header />
        <Outlet />
      </UserProvider>
    </React.Fragment>
  );
};

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    // errorElement: <Error />,
    children: [
      {
        path: "/",
        element: <App />,
      },
      {
        path: "/job/:id",
        element: <CardDetails />,
      },
      {
        path: "/profile",
        element: <Profile />,
      },
    ],
  },
]);

let root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={appRouter} />);

