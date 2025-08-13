import React from 'react'
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <div className="flex justify-between my-8 mx-16">
      <h1 className="font-bold text-2xl">JobBoardly</h1>
      <ul className="menu flex gap-4">
        <Link to={"/"}>
          <li className="cursor-pointer font-semibold">Jobs</li>
        </Link>
        <Link to={"/profile"}>
          <li className="cursor-pointer font-semibold">Profile</li>
        </Link>
      </ul>
    </div>
  );
}

export default Header