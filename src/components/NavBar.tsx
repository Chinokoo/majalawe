import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";

const NavBar = () => {
  // state for opening and closing mobile nav links
  const [isOpen, setIsOpen] = useState(false);
  const mobileNavRef = useRef<HTMLDivElement>(null);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        mobileNavRef.current &&
        !mobileNavRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <>
      <div className="">
        <div className="flex justify-between items-center bg-gray-700 backdrop-filter backdrop-blur-sm p-small w-full h-min">
          {/* logo */}
          <Link to="/" className="py-2 pl-2 size-12 md:size-15">
            <img
              src="/navbar/logo.webp"
              alt="logo"
              className="pb-2 size-12 object-contain"
            />
          </Link>
          {/* nav links */}
          <div className="hidden lg:flex gap-5 p-small text-white-color">
            <Link to="/" className="hover:border-white-color hover:border-b-2">
              Home
            </Link>
            <Link
              to="/about"
              className="hover:border-white-color hover:border-b-2"
            >
              About
            </Link>
            <Link
              to="/services"
              className="hover:border-white-color hover:border-b-2"
            >
              Services
            </Link>
            <Link
              to="/portfolio"
              className="hover:border-white-color hover:border-b-2"
            >
              Portfolio
            </Link>
          </div>

          {/* contact */}
          <div className="flex items-center gap-5 pr-2">
            {/* todo: fix email */}
            <a href="mailto:georgechinoko@gmail.com">
              <img
                src="/navbar/email.webp"
                alt="email"
                className="size-5 md:size-6 lg:size-7 hover:scale-110"
              />
            </a>
            <a href="https://wa.me//+27787006169">
              <img
                src="/navbar/whatsapp.webp"
                alt="email"
                className="size-5 md:size-6 lg:size-7 hover:scale-110"
              />
            </a>
            <a href="tel:+27787006169">
              <img
                src="/navbar/phone.webp"
                alt="email"
                className="size-5 md:size-6 lg:size-7 hover:scale-110"
              />
            </a>
            {/* hamburger menu */}

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden w-9 h-9"
            >
              <img
                src="/navbar/menu.png"
                alt="menu"
                className="size-5 md:size-6 lg:size-7 hover:scale-110"
              />
            </button>
          </div>
        </div>
      </div>
      {/* mobile nav links */}
      {isOpen && (
        <div
          ref={mobileNavRef}
          className="top-12 right-0 z-50 fixed flex flex-col gap-5 bg-gray-700/30 backdrop-filter backdrop-blur-sm p-small w-1/2 text-white-color"
        >
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="px-5 py-3 hover:border-white-color hover:border-b-2"
          >
            Home
          </Link>
          <Link
            to="/about"
            onClick={() => setIsOpen(false)}
            className="px-5 py-3 hover:border-white-color hover:border-b-2"
          >
            About
          </Link>
          <Link
            to="/services"
            onClick={() => setIsOpen(false)}
            className="px-5 py-3 hover:border-white-color hover:border-b-2"
          >
            Services
          </Link>
          <Link
            to="/portfolio"
            onClick={() => setIsOpen(false)}
            className="px-5 py-3 hover:border-white-color hover:border-b-2"
          >
            Portfolio
          </Link>
        </div>
      )}
    </>
  );
};

export default NavBar;
