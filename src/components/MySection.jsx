import React from "react";
import image1 from "../assets/2.png";
import image2 from "../assets/food.png";
import image3 from "../assets/mouth.png";
import image4 from "../assets/truck.png";
import image5 from "../assets/3.png";
import image6 from "../assets/1 (1).png";
import image7 from "../assets/Rectangle 30.png";
import image8 from "../assets/Star 1.png";
import image9 from "../assets/Rectangle 31.png";
import image10 from "../assets/Rectangle 32.png";

const MySection = () => {
  return (
    <main className="relative py-16 overflow-hidden bg-[#FFF8F1]">
 
      <img
        className="absolute top-0 left-0 w-[180px] md:w-[250px] opacity-60"
        src={image1}
        alt=""
      />
      <img
        className="absolute top-0 right-0 w-[180px] md:w-[250px] opacity-60"
        src={image5}
        alt=""
      />

      <section className="relative z-10 text-center container max-w-[90%] md:max-w-[75%] mx-auto mt-10">
        <p className="text-[18px] md:text-[20px] font-medium text-[#FF9401] mb-2">
          Features
        </p>
        <h2 className="text-[30px] md:text-[48px] font-bold text-[#2E2E2E] mb-12">
          Our Awesome Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 justify-items-center">
    
          <div className="text-center bg-white rounded-2xl shadow-md p-6 max-w-[360px] hover:shadow-lg transition-all duration-300">
            <img src={image2} alt="Quality Food" className="mx-auto mb-4 w-[90px]" />
            <p className="text-[22px] font-semibold mb-3 text-[#2E2E2E]">
              Quality Food
            </p>
            <p className="text-[16px] text-gray-600">
              Keep healthy food readily available. When you get hungry, you’re
              more likely to choose nutritious options.
            </p>
          </div>

        
          <div className="text-center bg-white rounded-2xl shadow-md p-6 max-w-[360px] hover:shadow-lg transition-all duration-300">
            <img src={image3} alt="Super Taste" className="mx-auto mb-4 w-[90px]" />
            <p className="text-[22px] font-semibold mb-3 text-[#2E2E2E]">
              Super Taste
            </p>
            <p className="text-[16px] text-gray-600">
              Keep healthy food readily available. When you get hungry, you’re
              more likely to choose nutritious options.
            </p>
          </div>

  
          <div className="text-center bg-white rounded-2xl shadow-md p-6 max-w-[360px] hover:shadow-lg transition-all duration-300">
            <img src={image4} alt="Fast Delivery" className="mx-auto mb-4 w-[90px]" />
            <p className="text-[22px] font-semibold mb-3 text-[#2E2E2E]">
              Fast Delivery
            </p>
            <p className="text-[16px] text-gray-600">
              Keep healthy food readily available. When you get hungry, you’re
              more likely to choose nutritious options.
            </p>
          </div>
        </div>
      </section>

  
      <section className="relative z-10 mt-[150px]">
        <div className="container max-w-[90%] md:max-w-[75%] mx-auto text-center">
          <p className="text-[18px] md:text-[20px] font-medium text-[#FF9401] mb-2">
            Recipes
          </p>

          <div className="relative flex justify-center items-center mb-12">
            <h2 className="text-[30px] md:text-[48px] font-bold text-[#2E2E2E]">
              Most Popular Items
            </h2>
            <figure className="absolute right-[10%] top-[-30px] hidden md:block">
              <img className="w-[70px] h-[70px]" src={image6} alt="" />
            </figure>
          </div>

      
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          
            <div className="bg-white rounded-2xl shadow-md p-4 w-full max-w-[364px] hover:scale-105 hover:shadow-lg transition-all duration-300">
              <figure className="w-full h-[230px]">
                <img
                  src={image7}
                  alt="Flame-boiled dish"
                  className="rounded-xl w-full h-full object-cover"
                />
              </figure>

              <div className="flex items-center justify-between mt-3">
                <p className="text-[18px] font-medium">Flame-boiled dish</p>
                <div className="flex items-center space-x-1">
                  <img src={image8} alt="star" className="h-[12px] w-[12px]" />
                  <p className="text-[#818181] text-[14px]">8.5</p>
                </div>
              </div>

              <div className="flex items-center justify-between mt-3">
                <button className="bg-[#ECECEC] text-[#818181] text-[13px] px-4 py-1 rounded-full">
                  ADD TO CART
                </button>
                <p className="text-[#FF8A00] font-semibold text-[16px]">$19.99</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-md p-4 w-full max-w-[364px] hover:scale-105 hover:shadow-lg transition-all duration-300">
              <figure className="w-full h-[230px]">
                <img
                  src={image9}
                  alt="Peach Melba dish"
                  className="rounded-xl w-full h-full object-cover"
                />
              </figure>

              <div className="flex items-center justify-between mt-3">
                <p className="text-[18px] font-medium">Peach Melba dish</p>
                <div className="flex items-center space-x-1">
                  <img src={image8} alt="star" className="h-[12px] w-[12px]" />
                  <p className="text-[#818181] text-[14px]">9.5</p>
                </div>
              </div>

              <div className="flex items-center justify-between mt-3">
                <button className="bg-[#ECECEC] text-[#818181] text-[13px] px-4 py-1 rounded-full">
                  ADD TO CART
                </button>
                <p className="text-[#FF8A00] font-semibold text-[16px]">$20.99</p>
              </div>
            </div>

           
            <div className="bg-white rounded-2xl shadow-md p-4 w-full max-w-[364px] hover:scale-105 hover:shadow-lg transition-all duration-300">
              <figure className="w-full h-[230px]">
                <img
                  src={image10}
                  alt="Delmonico Steak dish"
                  className="rounded-xl w-full h-full object-cover"
                />
              </figure>

              <div className="flex items-center justify-between mt-3">
                <p className="text-[18px] font-medium">Delmonico Steak dish</p>
                <div className="flex items-center space-x-1">
                  <img src={image8} alt="star" className="h-[12px] w-[12px]" />
                  <p className="text-[#818181] text-[14px]">8.0</p>
                </div>
              </div>

              <div className="flex items-center justify-between mt-3">
                <button className="bg-[#ECECEC] text-[#818181] text-[13px] px-4 py-1 rounded-full">
                  ADD TO CART
                </button>
                <p className="text-[#FF8A00] font-semibold text-[16px]">$18.99</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center mt-12">
            <button className="w-[180px] md:w-[224px] h-[55px] md:h-[62px] rounded-[32px] bg-[#FF9401] text-white font-medium hover:bg-[#e88400] transition-all duration-300">
              See More Recipes
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default MySection;
