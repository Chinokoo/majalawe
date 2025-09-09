import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div className="flex flex-col sm:flex-row justify-between gap-5 bg-black-color px-1 py-10 text-white-color">
      {/* image */}
      <div className="hidden md:block w-32">
        <img src="/navbar/logo.webp" alt="logo" className="object-cover" />
      </div>
      {/* quick links */}
      <div className="flex flex-col gap-5">
        <h2 className="font-bold">Quick Links</h2>
        <Link to={"/"} className="hover:text-gold-color uppercase">
          Home
        </Link>
        <Link to={"/about"} className="hover:text-gold-color uppercase">
          About Us
        </Link>
        <Link to={"/services"} className="hover:text-gold-color uppercase">
          Services
        </Link>
        <Link to={"/portfolio"} className="hover:text-gold-color uppercase">
          Portfolio
        </Link>
      </div>
      {/* contact links */}
      {/* TODO: fix email */}
      <div className="flex flex-col gap-5">
        <h2 className="font-bold">Contact Us</h2>
        <a
          href="mailto:georgechinoko@gmail.com"
          className="hover:text-gold-color uppercase"
        >
          Email
        </a>
        <a
          href="https://wa.me//+27787006169"
          className="hover:text-gold-color uppercase"
        >
          Whatsapp
        </a>
        <a href="tel:+27787006169" className="hover:text-gold-color uppercase">
          Phone
        </a>
      </div>

      <div className="flex flex-col gap-5">
        <h2 className="font-bold">CopyRight</h2>
        <p>© Majalawe builders 2025</p>
        tel: +27787006169
      </div>

      <div className="hidden md:block w-32">
        <img src="/navbar/logo.webp" alt="logo" className="object-cover" />
      </div>
    </div>
  );
};

export default Footer;
