import React, { useState } from "react";
import Daisynav from "../daisynav/Daisynav";
import { MdMenu } from "react-icons/md";
import { IoIosCloseCircleOutline } from "react-icons/io";
import Link from "../link/Link";

const navigation = [
  {
    id: 1,
    name: "Home",
    url: "/home",
  },
  {
    id: 2,
    name: "About",
    url: "/about",
  },
  {
    id: 3,
    name: "Services",
    url: "/services",
  },
  {
    id: 4,
    name: "Contact",
    url: "/contact",
  },
  {
    id: 5,
    name: "Blog",
    url: "/blog",
  },
];
const Navbar = () => {
  const [open, setOpen] = useState(false);
  const links = navigation.map((route) => {
    return <Link route={route} kye={route.id}></Link>;
  });
  return (
    <nav className="flex justify-between mx-5 ">
      <span className="flex gap-2 items-center" onClick={() => setOpen(!open)}>
        {" "}
        {open ? <IoIosCloseCircleOutline /> : <MdMenu className="md:hidden" />}
        <ul
          className={`md:hidden absolute top-12 duration-1000 bg-sky-300 rounded-md ${
            open ? "left-2" : "-left-30"
          }`}
        >
          {links}
        </ul>
        <h3 className="text-xl font-bold text-green-500">
          <span className="text-orange-400">AB</span> SHOP
        </h3>
      </span>

      <ul className="hidden md:flex">{links}</ul>
      <button className="rounded-sm  py-1 px-4 bg-blue-400 mt-2 text-white">
        Login
      </button>
    </nav>
  );
};

export default Navbar;
