import React from "react";

export const Header = () => {
  return (
    <header className="flex flex-wrap gap-5 justify-between items-start max-w-full text-2xl text-center text-black whitespace-nowrap w-[528px]">
      <img
        src="https://cdn.builder.io/api/v1/image/assets/TEMP/bf7d54a46ad61e15fe8ec1cf9913a944d3eba18c?placeholderIfAbsent=true&apiKey=53212a0527cb43bf872e350dfbfb19b3"
        alt="Logo"
        className="object-contain shrink-0 max-w-full aspect-[3.1] w-[130px]"
      />
      <nav className="flex flex-col">
        <a href="/" className="self-start">
          Acceuil
        </a>
        <img
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/7a0ee274e21b65e727ef90cd79f754889aab0ba9?placeholderIfAbsent=true&apiKey=53212a0527cb43bf872e350dfbfb19b3"
          alt="Navigation decoration"
          className="object-contain self-end shadow-[0px_2px_2px_rgba(0,0,0,0.2)] w-[57px]"
        />
      </nav>
    </header>
  );
};
