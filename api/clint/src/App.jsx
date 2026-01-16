import React from "react";

import { Header } from "./components";
import { Outlet } from "react-router-dom";

function App() {
  return (
    <div className="flex flex-col h-full  text-white bg-black">
      <Header />
      <Outlet />
    </div>
  );
}

export default App;
