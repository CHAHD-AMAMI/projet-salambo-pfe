"use client";
import React from "react";
import MainContent from "./MainContent";
import OwnerHeader from "./OwnerHeader";
import OwnerSidebar from "./OwnerSidebar";
const OwnerDashboard = () => {
  return (
    <div className="overflow-hidden bg-zinc-100">
      <OwnerHeader/>
      <div className="z-10 w-full max-w-[1386px] max-md:max-w-full">
        <div className="flex gap-5 max-md:flex-col max-md:">
          <div className="w-[18%] max-md:ml-0 max-md:w-full">
            <OwnerSidebar />
          </div>
          <section className="ml-3 w-[90%] max-md:ml-0 max-md:w-full mr-0 mr-3 pt-0">
            <MainContent />
          </section>
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;