import React from "react";
import { Link, NavLink } from "react-router-dom";
import dark from "../assets/dark.png";
import bright from "../assets/brightness.png";
//Link is used in place of  a tag to a tag refresh the page that's why we use Link tag so that page will not refresh also Navlink tag is Used so that external feature can be added like isActive callback in className
import Search from "./Search";

function Header({ darkTheme, setDarkTheme }) {
  return (
    <div className="p-5 pb-0 flex flex-wrap sm:justify-between justify-center items-center border-b dark:border-gray-700 dark:bg-gray-900 border-gray-200 bg-blue-100">
      <div className="flex justify-between items-center space-x-5 w-screen ">
        <a href="/">
          <p className="text-2xl bg-blue-950 font-bold text-white py-1 px-2 rounded dark:bg-gray-50 dark:text-gray-900 flex items-center">
            Search{" "}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              x="0px"
              y="0px"
              width="20"
              height="20"
              viewBox="0 0 50 50"
            >
              <path d="M 21 3 C 11.621094 3 4 10.621094 4 20 C 4 29.378906 11.621094 37 21 37 C 24.710938 37 28.140625 35.804688 30.9375 33.78125 L 44.09375 46.90625 L 46.90625 44.09375 L 33.90625 31.0625 C 36.460938 28.085938 38 24.222656 38 20 C 38 10.621094 30.378906 3 21 3 Z M 21 5 C 29.296875 5 36 11.703125 36 20 C 36 28.296875 29.296875 35 21 35 C 12.703125 35 6 28.296875 6 20 C 6 11.703125 12.703125 5 21 5 Z"></path>
            </svg>
          </p>
        </a>
        <ul className="flex  mt-4 font-medium lg:flex-row lg:space-x-8 gap-8 lg:mt-0 dark:text-gray-200 font-serif">
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>Login</li>
          <li>
            <NavLink to="/signup">Sign Up</NavLink>
          </li>
        </ul>
        <button onClick={() => setDarkTheme(!darkTheme)}>
          {darkTheme ? (
            <img src={bright} width="30px" />
          ) : (
            <>
              <img src={dark} width="30px" />
            </>
          )}
        </button>
      </div>
      <Search />
    </div>
  );
}

export default Header;
