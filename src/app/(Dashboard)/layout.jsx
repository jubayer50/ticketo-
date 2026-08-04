import SideBar from "@/Components/Dashboard/SideBar/SideBar";
import React from "react";

const DashboardLayout = ({ children }) => {
  return (
    <div className="flex flex-col md:flex-row gap-5">
      <SideBar></SideBar>

      <div className="flex-1 px-3 mt-4">{children}</div>
    </div>
  );
};

export default DashboardLayout;
