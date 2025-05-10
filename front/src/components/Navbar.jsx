import React from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate

function Navbar() {
  return (
    <>
      <header className="flex flex-col items-center px-5 py-3 bg-rose-50 border-b border-solid border-b-rose-50 border-b-opacity-20 shadow-[0_2px_8px_rgba(255,236,236,0.15)]">
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center">
            <img
              src="https://cdn.builder.io/api/v1/image/assets/TEMP/62ea452c3e3e69a202bb75d7dd85e1988705cdda?quality=100&format=webp&width=1500"
              alt="Logo"
              className="object-contain max-w-full h-auto w-[200px]"
            />
          </div>
          <div className="flex gap-4 items-center">
          <LoginButton />
          <div className="flex gap-4 items-center">
    
      </div>
            
          </div>
        </div>
      </header>

      <nav className="flex gap-11 justify-center items-center px-0 py-0 w-full bg-pink-50 border-b border-solid border-b-white border-b-opacity-10 shadow-[0_4px_12px_rgba(186,104,200,0.25)]">
        <NavLink text="Acceuil" active={true} />
        <NavLink text="Packs" />
        <NavLink text="Services" />
        <NavLink text="Contactez-nous" />
        <SearchBar />
      </nav>
    </>
  );
}

function LanguageSelector() {
  return (
    <div className="flex items-center gap-0 px-3 py-1.5 bg-gray-50 rounded transition-all cursor-pointer">
      <div>
        <div
          dangerouslySetInnerHTML={{
            __html:
              "<svg id=&quot;46:93&quot; layer-name=&quot;Flags/France&quot; width=&quot;22&quot; height=&quot;17&quot; viewBox=&quot;0 0 22 17&quot; fill=&quot;none&quot; xmlns=&quot;http://www.w3.org/2000/svg&quot; class=&quot;flag-icon&quot; style=&quot;width: 22px; height: 17px;&quot;> <path fill-rule=&quot;evenodd&quot; clip-rule=&quot;evenodd&quot; d=&quot;M0 2.125H22V14.875H0V2.125Z&quot; fill=&quot;white&quot;></path> <path fill-rule=&quot;evenodd&quot; clip-rule=&quot;evenodd&quot; d=&quot;M0 2.125H7.33219V14.875H0V2.125Z&quot; fill=&quot;#002654&quot;></path> <path fill-rule=&quot;evenodd&quot; clip-rule=&quot;evenodd&quot; d=&quot;M14.6677 2.125H21.9999V14.875H14.6677V2.125Z&quot; fill=&quot;#CE1126&quot;></path> <path fill-rule=&quot;evenodd&quot; clip-rule=&quot;evenodd&quot; d=&quot;M21.3583 2.62083H0.641667V14.3792H21.3583V2.62083ZM0 2.125V14.875H22V2.125H0Z&quot; fill=&quot;#DFDFDF&quot;></path> </svg> ",
          }}
        />
      </div>
      <span className="text-xs text-black">france</span>
    </div>
  );
}

function LoginButton() {
  const navigate = useNavigate(); // Initialize navigate

  const handleRedirect = () => {
    navigate("/seConnecter"); // Redirect to the SeConnecter page
  };

  return (
    <button
      onClick={handleRedirect}
      className="px-4 py-2 text-sm font-semibold text-white bg-purple-600 rounded-full shadow-md hover:bg-purple-700"
    >
      Se connecter
    </button>
  );
}

function NavLink({ text, active = false }) {
  return (
    <a
      href="#"
      className={`nav-link ${active ? "relative" : ""} px-${active ? "5" : "4"} py-2 m-0 text-sm font-semibold ${active ? "text-center" : ""} rounded-3xl transition-all cursor-pointer duration-[0.3s] ease-[ease] text-zinc-800 ${active ? "z-[1]" : ""}`}
    >
      {text}
    </a>
  );
}

function SearchBar() {
  return (
    <div className="flex items-center px-5 py-0 ml-auto">
      <span className="text-sm text-neutral-950">
        Search for a location ...
      </span>
      <div>
      <svg
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  style={{ width: '24px', height: '24px', marginLeft: '8px' }}
>
  <path
    d="M21.71 20.29L18 16.61C19.4401 14.8144 20.1375 12.5353 19.9488 10.2413C19.7601 7.94731 18.6997 5.81279 16.9855 4.27665C15.2714 2.74051 13.0338 1.91951 10.7329 1.98247C8.43203 2.04543 6.24272 2.98756 4.61514 4.61514C2.98756 6.24272 2.04543 8.43203 1.98247 10.7329C1.91951 13.0338 2.74051 15.2714 4.27665 16.9855C5.81279 18.6997 7.94731 19.7601 10.2413 19.9488C12.5353 20.1375 14.8144 19.4401 16.61 18L20.29 21.68C20.383 21.7737 20.4936 21.8481 20.6154 21.8989C20.7373 21.9497 20.868 21.9758 21 21.9758C21.132 21.9758 21.2627 21.9497 21.3846 21.8989C21.5064 21.8481 21.617 21.7737 21.71 21.68C21.8037 21.587 21.8781 21.4764 21.9289 21.3546C21.9797 21.2327 22.0058 21.102 22.0058 20.97C22.0058 20.838 21.9797 20.7073 21.9289 20.5854C21.8781 20.4636 21.8037 20.353 21.71 20.26V20.29ZM11 18C9.61553 18 8.26216 17.5895 7.11101 16.8203C5.95987 16.0511 5.06266 14.9579 4.53285 13.6788C4.00303 12.3997 3.86441 10.9922 4.13451 9.63437C4.4046 8.27653 5.07129 7.02922 6.05026 6.05026C7.02922 5.07129 8.27653 4.4046 9.63437 4.13451C10.9922 3.86441 12.3997 4.00303 13.6788 4.53285C14.9579 5.06266 16.0511 5.95987 16.8203 7.11101C17.5895 8.26216 18 9.61553 18 11C18 12.8565 17.2625 14.637 15.9497 15.9497C14.637 17.2625 12.8565 18 11 18Z"
    fill="#000000"
  />
</svg>

      </div>
    </div>
  );
}

export default Navbar;
