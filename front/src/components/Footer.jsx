import React from "react";

function Footer() {
  return (
    <footer className="bg-violet-950 box-border overflow-hidden relative px-5 pt-16 pb-8 w-screen text-white ml-[calc(-50vw_+_50%)] mr-[calc(-50vw_+_50%)] max-md:px-8 max-md:pt-12 max-md:pb-6 max-sm:px-5 max-sm:pt-10 max-sm:pb-5">
      <div className="grid gap-10 mb-16 grid-cols-[repeat(4,1fr)] max-md:grid-cols-[repeat(2,1fr)] max-sm:gap-8 max-sm:grid-cols-[1fr]">
        <div>
          <img
            src="https://cdn.builder.io/api/v1/image/assets/TEMP/fa61662d60c2d6362309ebe9b1721462c142a636"
            alt="Footer Logo"
            className="mb-5 h-auto w-[200px]"
          />
          <p className="mb-5 text-sm leading-relaxed text-white text-opacity-80">
            Votre partenaire de confiance pour la gestion comptable digitale.
          </p>
        </div>
        <div>
          <h3 className="mb-5 text-lg font-semibold text-purple-500">
            Liens Rapides
          </h3>
          <ul className="p-0 m-0">
            <li className="mb-3">
              <a
                href="#"
                className="no-underline transition-all duration-[0.3s] ease-[ease] text-white text-opacity-80"
              >
                Accueil
              </a>
            </li>
            <li className="mb-3">
              <a
                href="#"
                className="no-underline transition-all duration-[0.3s] ease-[ease] text-white text-opacity-80"
              >
                Services
              </a>
            </li>
            <li className="mb-3">
              <a
                href="#"
                className="no-underline transition-all duration-[0.3s] ease-[ease] text-white text-opacity-80"
              >
                Packs
              </a>
            </li>
            <li>
              <a
                href="#"
                className="no-underline transition-all duration-[0.3s] ease-[ease] text-white text-opacity-80"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="mb-5 text-lg font-semibold text-purple-500">
            Contact
          </h3>
          <div className="flex gap-2.5 items-start mb-4">
            <i className="ti ti-map-pin text-purple-500" />
            <span className="text-white text-opacity-80">
              1 Rue Abdelaziz Elaroui 2083, ariana
            </span>
          </div>
          <div className="flex gap-2.5 items-center mb-4">
            <i className="ti ti-phone text-purple-500" />
            <span className="text-white text-opacity-80">+216 56 313 058</span>
          </div>
          <div className="flex gap-2.5 items-center">
            <i className="ti ti-mail text-purple-500" />
            <span className="text-white text-opacity-80">
              info@salambo-proserv.com
            </span>
          </div>
        </div>
        <div>
          <h3 className="mb-5 text-lg font-semibold text-purple-500">
            Newsletter
          </h3>
          <p className="mb-5 text-sm leading-relaxed text-white text-opacity-80">
            Inscrivez-vous pour recevoir nos dernières actualités
          </p>
          <div className="relative">
            <button className="absolute top-2 px-5 py-2 text-sm text-white bg-purple-500 rounded-3xl transition-all -translate-y-2/4 cursor-pointer border-[none] duration-[0.3s] ease-[ease] left-[13px] right-[5px] w-[148px]">
              contactez-nous
            </button>
          </div>
        </div>
      </div>
      <div className="flex justify-between items-center pt-8 border-t border-solid border-t-white border-t-opacity-10 max-sm:flex-col max-sm:gap-5 max-sm:text-center">
        <div className="text-sm text-white text-opacity-60">
          © 2024 Salambo. Tous droits réservés.
        </div>
        <div className="flex gap-5">
          <a
            href="#"
            className="transition-all duration-[0.3s] ease-[ease] text-white text-opacity-60"
          >
            <i className="ti ti-brand-facebook text-xl" />
          </a>
          <a
            href="#"
            className="transition-all duration-[0.3s] ease-[ease] text-white text-opacity-60"
          >
            <i className="ti ti-brand-twitter text-xl" />
          </a>
          <a
            href="#"
            className="transition-all duration-[0.3s] ease-[ease] text-white text-opacity-60"
          >
            <i className="ti ti-brand-linkedin text-xl" />
          </a>
          <a
            href="#"
            className="transition-all duration-[0.3s] ease-[ease] text-white text-opacity-60"
          >
            <i className="ti ti-brand-instagram text-xl" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
