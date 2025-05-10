"use client";
import React from "react";
import { Header } from "./Header";
import { LoginForm } from "./LoginForm";
import Footer from "../../components/Footer";


function SeConnecter() {
  return (
    <div className="overflow-hidden h-screen bg-white bg-opacity-70">
      <div className="flex relative flex-col pt-16 w-full h-full max-md:max-w-full">
        <main className="overflow-hidden relative self-center px-0.5 pt-2 ml-9 max-w-full bg-white w-[565px]">
          <div className="pb-20 w-full bg-white rounded-3xl max-md:max-w-full shadow-lg">
            <Header />
            <LoginForm />
          </div>
        </main>
      </div>
    </div>
  );
}

export default SeConnecter;
