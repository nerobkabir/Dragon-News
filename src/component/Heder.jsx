import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom'; 
import user_img from "../assets/user.png";
import { AuthContext } from '../page/AuthProvider';

const Header = () => {
  const { user, logout_user } = useContext(AuthContext); 

  const handle_button = () => {
    logout_user()
  };

  return (
    <div className="flex items-center justify-between px-6 py-4 bg-gray-100 w-11/12 mx-auto my-3">
      <div className="w-1/3"></div>

      <div className="flex gap-8 justify-center w-1/3">
        <NavLink to="/" className="text-blue-600 font-medium" end>
          Home
        </NavLink>
        <NavLink to="/about" className="text-blue-600 font-medium">
          About
        </NavLink>
        <NavLink to="/career" className="text-blue-600 font-medium">
          Career
        </NavLink>
      </div>

      <div className="flex items-center gap-3 justify-end w-1/3">
        <img src={user ? user.photoURL : user_img} alt="User" className="w-8 h-8 rounded-full" />
        {user ? (
          <button
            onClick={handle_button}
            className="btn bg-blue-500 text-white px-4 py-1 rounded"

          >
            LogOut
          </button>
        ) : (
          <Link
            to="/auth/login"
            className="btn bg-blue-500 text-white px-4 py-1 rounded"
          >
            Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Header;
