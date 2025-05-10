"use client";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

// Helper function to extract userId from JWT
const getUserIdFromToken = () => {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split(".")[1])); // Decode JWT payload
    return payload.userId; // Assumes token contains userId field
  } catch (err) {
    console.error("Failed to decode token", err);
    return null;
  }
};

function OwnerHeader() {
  const navigate = useNavigate();
  const ownerId = getUserIdFromToken();
  const [user, setUser] = useState({ name: "", lastName: "", avatar: "", loading: true });

  useEffect(() => {
    const fetchUserData = async () => {
      if (!ownerId) {
        setUser({ name: "", lastName: "", avatar: "", loading: false });
        return;
      }
      try {
        const res = await axios.get(`http://localhost:3001/users/user/${ownerId}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        console.log("Fetched user data for header:", res.data);
        const avatarUrl = res.data.user.avatar
          ? res.data.user.avatar.startsWith("http")
            ? res.data.user.avatar
            : `http://localhost:3001${res.data.user.avatar}`
          : "https://cdn.builder.io/api/v1/image/assets/4fff758b7eb94a7ea1b08fc10991cf10/ea62358650a95f19873fb9c6b03e295e68a4cad3?placeholderIfAbsent=true";
        setUser({
          name: res.data.user.name || "",
          lastName: res.data.user.lastName || "",
          avatar: avatarUrl,
          loading: false,
        });
      } catch (err) {
        console.error("Error fetching user data:", err);
        setUser({
          name: "",
          lastName: "",
          avatar: "https://cdn.builder.io/api/v1/image/assets/4fff758b7eb94a7ea1b08fc10991cf10/ea62358650a95f19873fb9c6b03e295e68a4cad3?placeholderIfAbsent=true",
          loading: false,
        });
      }
    };

    fetchUserData();
  }, [ownerId]);

  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:3001/auth/logout", {}, { withCredentials: true });
      localStorage.removeItem("token");
      navigate("/seconnecter");
    } catch (error) {
      console.error("Error during logout:", error);
      alert("An error occurred while logging out. Please try again.");
    }
  };

  return (
    <header className="overflow-hidden py-2 pr-5 pl-14 w-full bg-white max-md:pl-5 max-md:max-w-full">
      <div className="flex gap-5 max-md:flex-col">
        <div className="w-2/5 max-md:ml-0 max-md:w-full pt-5">
          <div className="max-md:mt-10">
            <div className="flex gap-5 max-md:flex-col">
              <div className="w-[38%] max-md:ml-0 max-md:w-full pb-1">
                <figure
                  className="grow text-base font-bold text-black max-md:mt-10 cursor-pointer"
                  onClick={() => navigate(`/editProfile/${ownerId}`)}
                >
                  <img
                    src={user.avatar}
                    alt="User avatar"
                    className="object-cover overflow-hidden ml-3 aspect-square w-[76px] rounded-full max-md:ml-2.5"
                    onError={(e) => {
                      e.target.src = "https://cdn.builder.io/api/v1/image/assets/4fff758b7eb94a7ea1b08fc10991cf10/ea62358650a95f19873fb9c6b03e295e68a4cad3?placeholderIfAbsent=true";
                    }}
                  />
                  <figcaption className="mt-5">{user.loading ? "Loading..." : `${user.name} ${user.lastName}` || "foulen ben foulen"}</figcaption>
                </figure>
              </div>
              <div className="ml-5 w-[62%] max-md:ml-0 max-md:w-full">
                <h1 className="mt-3.5 text-2xl font-bold text-black max-md:mt-10">
                  Tableau de bord administrateur
                </h1>
              </div>
            </div>
          </div>
        </div>
        <div className="ml-5 w-[35%] max-md:ml-0 max-md:w-full">
          <div className="flex gap-10 mt-14 text-xs text-slate-400 max-md:mt-10">
            <div className="flex flex-auto gap-2.5 px-5 py-3 my-auto bg-slate-100 rounded-[40px]">
              <img
                src="https://cdn.builder.io/api/v1/image/assets/4fff758b7eb94a7ea1b08fc10991cf10/b68f40c7a6be277e30f4f8e58fe704fc1f0101fd?placeholderIfAbsent=true"
                alt="Search icon"
                className="object-contain overflow-hidden shrink-0 w-4 aspect-square"
              />
              <input
                type="text"
                placeholder="Recherche"
                className="basis-auto bg-transparent outline-none text-slate-400"
              />
            </div>
            <img
              src="https://cdn.builder.io/api/v1/image/assets/4fff758b7eb94a7ea1b08fc10991cf10/25dd4833ee60c4aa591b33ac80474a9b2b20d23c?placeholderIfAbsent=true"
              alt="Notifications"
              className="object-contain overflow-hidden shrink-0 aspect-square w-[66px]"
            />
          </div>
        </div>
        <div className="ml-5 w-3/12 max-md:ml-0 max-md:w-full">
          <div className="flex gap-10 mt-14 text-sm text-center text-white max-md:mt-10">
            <img
              src="https://cdn.builder.io/api/v1/image/assets/4fff758b7eb94a7ea1b08fc10991cf10/8d7f3b7ada920debd0e4b26e83ca66fa86231102?placeholderIfAbsent=true"
              alt="User avatar"
              className="object-contain overflow-hidden shrink-0 aspect-square w-[67px]"
            />
            <button
              onClick={handleLogout}
              className="flex overflow-hidden flex-col justify-center px-4 py-2.5 my-auto bg-neutral-900 rounded-[32px]"
              aria-label="Se déconnecter"
            >
              <span className="gap-2 self-stretch">se déconnecter</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default OwnerHeader;