import React from "react";
import { useNavigate } from "react-router-dom";
import { useDataContext } from "../context/contextApi";
// import { categories } from "../utils/constants.js";
import { SidebarMenuItem } from "./index.js";
import { categories } from "../utils/constants.jsx";

function Sidebar() {
  const { mobileMenu, selectedCategory, setSelectedCategory } =
    useDataContext();
  const navigate = useNavigate();
  const clickHandler = (name, type) => {
    console.log(name);
    console.log(type);
    switch (type) {
      case "category":
        return setSelectedCategory(name);

      case "home":
        return setSelectedCategory(name);
      case "menu":
        return false;
      default:
        break;
    }
  };

  return (
    <div
      className={`md:block w-[240px] fixed top-0  left-0 overflow-y-auto h-full py-4 bg-black    z-10 md:relative md:translate-x-0 transition-all ${
        mobileMenu
          ? "translate-x-0 transition-all ease-in-out duration-300"
          : "translate-x-[-240px]"
      }`}
    >
      {console.log(mobileMenu)}
      <div className="flex px-6 flex-col">
        {categories.map((item) => {
          return (
            <div key={item.name}>
              <SidebarMenuItem
                text={item.type === "home" ? "Home" : item.name}
                icon={item.icon}
                action={() => {
                  clickHandler(item.name, item.type);

                  navigate("/");
                }}
                className={`${
                  selectedCategory === item.name ? "bg-white/[0.15]" : ""
                }`}
              />
              {item.divider && <hr className="my-5 border-white/[0.2] " />}
            </div>
          );
        })}
        <hr className="my-5 border-white/[0.2]" />
        <div className="my-4 text-white/[0.5] text-[15px]">
          About Press Copyright <br />
          Contact us Creator Advertise <br />
          Developers <br />
          Terms Privacy Policy & Safety <br />
          How YouTube works <br />
          Test new features
        </div>
        <div className="text-white/[0.5] text-[12px]">
          Copyright &copy; zikra
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
