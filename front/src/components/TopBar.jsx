import React from "react";

function TopBar() {
  return (
    <header className="flex justify-center items-center px-5 py-2 w-full border-b border-solid border-b-black border-b-opacity-10 shadow-[0_1px_6px_rgba(0,0,0,0.02)]">
      <div className="flex gap-2 items-center text-sm text-zinc-600">
        <span className="font-medium tracking-wide text-violet-900 transition-all duration-[0.3s] ease-[ease]">
          Bienvenue chez Salambo
        </span>
        <span className="mx-4 my-0 text-purple-500">|</span>
        <span className="flex gap-1.5 items-center">
          <i className="ti ti-phone text-purple-500" />
          <span className="font-semibold text-yellow-500">+216 56 313 058</span>
        </span>
      </div>
    </header>
  );
}

export default TopBar;
