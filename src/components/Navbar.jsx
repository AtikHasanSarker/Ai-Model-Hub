import React from 'react';
import logo from "../assets/logo.png"

const Navbar = () => {
    return (
      <div className="flex justify-between text-xl items-center p-4">
        <div className="flex gap-4 items-center">
          <img src={logo} alt="" className="w-12" />
          <p className="font-bold">Ai Hub</p>
        </div>
        <ul className="hidden lg:flex gap-10">
          <li className='hover:bg-gray-200 p-3 rounded-md'>
            <a href="/">Home</a>
          </li>
          <li className='hover:bg-gray-200 p-3 rounded-md'>
            <a href="/">About</a>
          </li>
          <li className='hover:bg-gray-200 p-3 rounded-md'>
            <a href="/">Services</a>
          </li>
          <li className='hover:bg-gray-200 p-3 rounded-md'>
            <a href="/">Contact</a>
          </li>
        </ul>
        <div className="flex gap-6 items-center">
          <div className="text-[#fa2d37] text-[16px] rounded-[50%] cursor-pointer px-2 py-1.5 hover:bg-gray-200 border">
            <i className="fa-solid fa-cart-shopping"></i>
          </div>
          <button className="btn bg-[#fa2d37] text-white font-semibold rounded-full p-4">
            Get Started
          </button>
        </div>
      </div>
    );
};

export default Navbar;