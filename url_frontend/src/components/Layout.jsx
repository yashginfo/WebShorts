import React from "react";
import Navbar from "./Navbar"; 
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <Navbar />
      <Outlet /> {/* This loads the page content */}
    </>
  );
}

export default Layout;
