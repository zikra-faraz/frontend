import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import "../App.css";

function Layout() {
  const [darkTheme, setDarkTheme] = useState(false);
  return (
    <>
      <div className={darkTheme ? "dark" : ""}>
        {" "}
        <Header setDarkTheme={setDarkTheme} darkTheme={darkTheme} />
        <Outlet />
        <Footer />
      </div>
    </>
  );
}

export default Layout;
