import React from 'react'
import Logo from '../assets/logo.png'
import Sandwich from '../assets/6.png'
import Lupa from '../assets/bx_bx-search.png'
import Cart from '../assets/Cart.png'
import Menu from '../assets/Menu.png'
import ShowcaseImageRight from '../assets/showcase-right.png'
import o1 from '../assets/o1.png'
import smile from '../assets/smile.png'
import instagram from '../assets/instagram.png'
import facebook from '../assets/facebook.png'
import twitter from '../assets/twitter.png'
import ImageWithCetchup from '../assets/ImageWithCetchup.png'
const Navbar = () => {
  return (
    <div className=''>
      <nav className="fixed top-0 left-0 right-0 bg-white z-50 py-13 px-4">
        <div className="container max-w-[80%] mx-auto">
          <div className="flex justify-between items-center">
            <div className='flex gap-3'>
              <img src={Logo} alt="Logo" className="" />
              <p className='font-bold'>f.palace</p>
            </div>

            <div className="relative w-1/4 h-12">
              <img src={Sandwich} alt="Sandwich" className="absolute left-1/2 top-10 transform -translate-x-1/2 -translate-y-1/2" />
            </div>

            <div className="flex items-center space-x-8">
              <button className="p-2 hover:bg-gray-100 rounded-full">
                <img src={Lupa} alt="Search" className="w-6 h-6" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-full">
                <img src={Cart} alt="Cart" className="w-6 h-6" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-full">
                <img src={Menu} alt="Menu" className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className='showcase flex items-center justify-between mt-24 py-20 max-w-[80%] mx-auto'>
        <div className="flex flex-col gap-6 max-w-[600px]">
          <span className="text-[#FF9634] text-lg"><span className=''>__</span>Restaurant</span>
          <p className="text-7xl font-bold leading-tight flex ">
            Good F<span className='relative w-13 h-13'><img src={o1} alt="" className='absolute top-14 left-1/2 transform -translate-x-1/2 -translate-y-1/2' /></span><span className='relative w-13 h-13'><img src={o1} alt="" className='absolute top-14 left-1/2 transform -translate-x-1/2 -translate-y-1/2' /></span>d
          </p>
          <p className="text-7xl font-bold leading-tight flex ">
            Good M<span className='relative w-11 h-12'><img src={smile} alt="" className='absolute top-14 left-1/2 transform -translate-x-1/2 -translate-y-1/2' /></span> <span className='relative w-11 h-12'><img src={smile} alt="" className='absolute top-14 left-6 transform -translate-x-1/2 -translate-y-1/2' /></span> d
          </p>
          <p className="text-gray-600 text-lg max-w-[500px]">
            The food palace is an neighborhood restaurent serving
            seasonal global cuisine driven by the faire.
          </p>
          <button className="bg-[#FF9634] w-1/2 text-white px-8 py-4 rounded-full shadow-xl shadow-orange-300 ">
            Explore Food Menu
          </button>
          <div className="flex gap-6 mt-6">
            <a className='cursor-pointer'>
              <img src={facebook} alt="" />
            </a>
            <a className="cursor-pointer">
              <img src={instagram} alt="" />
            </a>
            <a className="cursor-pointer">
              <img src={twitter} alt="" />
            </a>
          </div>
        </div>
        <div>
          <picture>
            <img src={ShowcaseImageRight} alt="Showcase" className="pt-10 pl-10 h-auto" />
          </picture>
        </div>
      </div>

      <section  className='relative min-h-screen bg-gradient-to-b from-[#FFF6ED] to-white flex w-full items-center'>
        <div className="absolute top-1/2 right-0 w-[600px] h-[600px] rounded-full bg-gradient-radial from-[#FFE4CC] to-transparent opacity-60 blur-3xl" />
        <div className='w-full h-full'>
          <picture>
            <img src={ImageWithCetchup} alt="Showcase" className="pt-10 h-auto" />
          </picture>
        </div>
        <div className='w-1/2 h-full'>
          <div className="w-3/4 space-y-12">
            <span className="text-[#FF9634] text-lg font-bold">About us</span>
            <p className="text-[48px] font-bold leading-tight">
              Simple Way of<br />
              Eating Delicious
            </p>
            <p className="text-gray-600">
              Keep healthy food readily available. When you get hungry, you're more likely to eat the first thing you see on the counter or in the
            </p>
            <button className="bg-[#FF9634]  text-white px-8 py-4 rounded-full shadow-xl shadow-orange-300 ">
              Explore Food Menu
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Navbar