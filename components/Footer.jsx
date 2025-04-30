import React from "react";
import { assets } from "@/assets/assets";
import Image from "next/image";

const Footer = () => {
  return (
    <footer>
      <div className="flex flex-col items-center justify-center px-6 md:px-16 lg:px-32 gap-10 py-14 border-b border-gray-500/30 text-gray-500 text-center">
        <div className="w-4/5">
          <h2 className="font-bold text-blue-600 text-lg">SUPPLY CHAIN</h2>
          <p className="mt-2 text-sm">
            This is an e-commerce website that has been integrated with Robotic Process Automation (RPA) to automate the supply chain process and an IoT dashboard to display real-time data of orders placed by customers. The website is built using Next.js, React, Leaflet.js and Tailwind CSS. 
          </p>
        </div>
      </div>
      <p className="py-4 text-center text-xs md:text-sm">
        Copyright 2025 © Jordan's Final Year Project.
      </p>
    </footer>
  );
};

export default Footer;