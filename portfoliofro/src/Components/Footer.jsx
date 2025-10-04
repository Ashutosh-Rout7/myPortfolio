import React from "react";
import { FaFacebook } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";

function Footer()
{
    return(
      <div className="bg-sky-900 border border-2 h-28 w-full">
         <div className="flex justify-evenly relative top-5">
          <div>
            <FaFacebook className="text-white relative top-5 right-6"/>
            <a href="" className=" text-white">facebook</a>
        </div>

          <div>
            <FaSquareXTwitter className="text-white relative top-5 right-6"/>
            <a href="" className=" text-white">Twitter</a>
        </div>

          <div>
            <FaLinkedin className="text-white relative top-5 right-6"/>
            <a href="" className=" text-white">Linkedin</a>
        </div>

          <div>
            <FaInstagram className="text-white relative top-5 right-6"/>
            <a href="" className=" text-white">Instagram</a>
        </div>
      </div>
        <div className="flex flex-row gap-2 justify-center relative top-10">
          <p className="text-white">2025 Copyright</p>
          <p className="text-white">Terms</p>
          <p className="text-white">Privacy</p>
        </div>

     </div>
  );
}
export default Footer;