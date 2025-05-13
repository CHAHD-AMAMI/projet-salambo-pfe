"use client";
import React from "react";
import { useNavigate } from "react-router-dom"; // ✅ React Router DOM
import { FaFolder } from 'react-icons/fa';
import { MdFolder } from 'react-icons/md';
import { HiOutlineFolder } from "react-icons/hi";

const NavSection = ({ children }) => {
    return (
        <div className="flex gap-8 items-center text-base max-md:flex-wrap max-md:gap-4">
            {children}
        </div>
    );
};

const NavBar = () => {
    const navigate = useNavigate(); // ✅ React Router DOM

    return (
        <nav className="flex justify-between items-center px-6 py-4 font-medium text-black bg-gray-100 shadow-[0_2px_4px_rgba(0,0,0,0.1)]">
            <NavSection>
                <button
                    onClick={() => navigate("/collaborateur")}
                    className="flex gap-1.5 items-center self-stretch text-black whitespace-nowrap"
                >
                    <img
                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/038ac8a0ec506ea5d9f4b616aeee3cc04ebb055a?placeholderIfAbsent=true"
                        className="object-contain overflow-hidden shrink-0 aspect-square w-[33px]"
                    />
                    <span className="my-auto text-base">Accueil</span>
                </button>

                <button
                    onClick={() => navigate("/dossier")}
                    className="self-stretch my-auto basis-auto text-base flex items-center gap-2"
                >
                    <HiOutlineFolder className="w-[33px] h-[33px] text-black" />
                    Dossier client
                </button>

                <button
                    onClick={() => navigate("/suivie")}
                    className="flex gap-3 items-center self-stretch text-base"
                >
                    <img
                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/da7d85d36b19c710faffee2788ee91468fd64d14?placeholderIfAbsent=true"
                        className="object-contain overflow-hidden shrink-0 aspect-square w-[27px]"
                    />
                    <span>Suivie fichier</span>
                </button>

                <button
                    onClick={() => navigate("/statistique")}
                    className="flex gap-3 items-center self-stretch text-base whitespace-nowrap"
                >
                    <img
                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/a53243ca7b3922a08d0e33afe0970435e7b90325?placeholderIfAbsent=true"
                        className="object-contain overflow-hidden shrink-0 aspect-square w-[25px]"
                    />
                    <span>Statistique</span>
                </button>
            </NavSection>

            <NavSection>
                <button
                    onClick={() => navigate("/messagerie")}
                    className="flex gap-1.5 items-center"
                >
                    <img
                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/7f33ef670f7b579e10e7c01179e3f9b8984a0157?placeholderIfAbsent=true"
                        className="object-contain overflow-hidden shrink-0 self-start w-6 aspect-square"
                    />
                    <span style={{ fontSize: "16px" }}>Messagerie</span>
                </button>

                <button
                    onClick={() => navigate("/reclamation")}
                    className="flex items-center self-stretch text-base whitespace-nowrap"
                >
                    <img
                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/4c3930537fce5c191e18372369872e387cfc4124?placeholderIfAbsent=true"
                        className="object-contain overflow-hidden shrink-0 aspect-square w-[29px]"
                    />
                    <span className="self-start text-base">Reclamation</span>
                </button>

                <button
                    onClick={() => navigate("/corbeille")}
                    className="flex gap-1 text-base items-center"
                >
                    <img
                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/0d039d81443e678fbf3e75375162145b9b1a85e2?placeholderIfAbsent=true"
                        className="object-contain overflow-hidden shrink-0 w-5 aspect-square"
                    />
                    <span className="self-start text-base">Corbeille</span>
                </button>

                <button
                    onClick={() => navigate("/historique")}
                    className="flex gap-1 items-center"
                >
                    <img
                        src="https://cdn.builder.io/api/v1/image/assets/TEMP/29bada1acbb6d3b65cc5278a56683cd8776e790b?placeholderIfAbsent=true"
                        className="object-contain overflow-hidden shrink-0 self-start w-5 aspect-square"
                    />
                    <span style={{ fontSize: "16px" }}>Historique</span>
                </button>
            </NavSection>
        </nav>
    );
};

export default NavBar;
