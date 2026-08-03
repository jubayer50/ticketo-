import React from "react";

const DashboardLayout = ({ children }) => {
  return (
    <div className="flex gap-5">
      <div className="w-64">sidebar</div>

      <div>{children}</div>
    </div>
  );
};

export default DashboardLayout;
