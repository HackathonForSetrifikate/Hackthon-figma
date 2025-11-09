import React from "react";
import ketchup from "../assets/ketchup.png";
import tel from "../assets/tel.png";
import pizza from "../assets/pizza.png";
import cola from "../assets/cola.png";
import apple from "../assets/apple.png";

const Section = () => {
  return (
    <div className="container max-w-[80%] mx-auto relative">
      <img
        className="absolute top-[-90px] ml-[-150px] w-[200px] md:w-[250px] "
        src={cola}
        alt=""
      />
      <img
        className="absolute top-[-80px] transform -translate-x-1/2 left-[1240px] w-[200px] md:w-[250px] "
        src={pizza}
        alt=""
      />

      <section className="">
        <div className="flex justify-between items-center gap-40  mx-auto mt-20 ">
          <img width={500} src={tel} alt="" />
          <div className="max-w-[330px]">
            <span className="text-[#FF9401] text-2xl font-[600]">
              Take away
            </span>
            <h1 className="text-4xl font-[700] my-5">
              Simple Way To Order Your Food
            </h1>
            <p className="mb-5">
              Keep healthy food readily available. When you get hungry, you’re
              more likely to eat the first thing you see on the counter or in
              the cupboard
            </p>
            <p></p>
            

            <img src={apple} alt="" />
          </div>
        </div>
      </section>

      <div className="flex justify-between items-center gap-40  mx-auto mt-20">
        <div className="max-w-[330px]">
          <span className="text-[#FF9401] text-2xl font-[600]">
            Testimonial
          </span>
          <h1 className="text-4xl font-[700] my-5">
            That’s what our Client Says
          </h1>
          <p className="mb-5">
            “Food palace is an awesome place. Food is everything we are. It’s an
            extension of nationalist feeling, ethnic feeling, your personal
            history, your province”
          </p>
          <h3 className="font-[600] text-2xl mb-2">Jessica Parker</h3>
          <span>Product Designer @ Kitty</span>
        </div>

        <img width={600} src={ketchup} alt="" />
      </div>
    </div>
  );
};

export default Section;
