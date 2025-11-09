import React from "react";
import logo from "../assets/logo.png";
import gmail from "../assets/gmail.png";
import yer from "../assets/yer.png";
import ananas from '../assets/8.png'
const Footer = () => {
  return (
    <div className=" bg-[#fff5e7]/60 py-10">
      <footer className="container max-w-[80%] mx-auto flex items-center justify-between">
        <div className="">
          <figure className="relative ">
            <img className="absolute right-[200px] top-[-60px] w-[400px] " src={ananas} alt="" />
          </figure>
          <h2 className="flex font-[600px] gap-2 my-5">
            {" "}
            <img src={logo} alt="" /> F.palace
          </h2>
          <a className="flex gap-2 my-5" href="">
            {" "}
            <img width={25} src={gmail} alt="" /> info@food_palace.com
          </a>
          <a className="flex gap-2" href="">
            {" "}
            <img width={25} src={yer} alt="" /> Www.Food_palace.com
          </a>
        </div>

        <div className="">
          <h2>Our menu</h2>
          <h2 className="my-5 text-[#6A5C5C]">Breakfast</h2>
          <h2 className="my-5 text-[#6A5C5C]">Lunch</h2>
          <h2 className="text-[#6A5C5C]">Dinner</h2>
        </div>

        <div>
          <h2>Information</h2>
          <h2 className="my-5 text-[#6A5C5C]">about us</h2>
          <h2 className="my-5 text-[#6A5C5C]">testimonial</h2>
          <h2 className="text-[#6A5C5C]">event</h2>
        </div>

        <div>
          <h2>useful links</h2>
          <h2 className="my-5 text-[#6A5C5C]">services</h2>
          <h2 className="my-5 text-[#6A5C5C]">support</h2>
          <h2 className="text-[#6A5C5C]">conditions</h2>
        </div>

        <div>
          <h2>Social Handles</h2>
          <h2 className="my-5 text-[#6A5C5C]">facebook</h2>
          <h2 className="my-5 text-[#6A5C5C]">twitter</h2>
          <h2 className="text-[#6A5C5C]">youtube</h2>
        </div>

      </footer>

      <a className="block text-center mt-7 text-[#685D5D]" href="">Created with      by  Sajib Das Supriyo for Twinkle Creative. All rights reserved</a>
    </div>
  );
};

export default Footer;
