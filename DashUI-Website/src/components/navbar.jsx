import { useState } from 'react'
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header id='nav-header' className="w-full flex justify-center items-center fixed top-0 z-3000 bg-[#141414] border-t-0 border-b border-l-0 border-r-0 border-solid border-[#2C2C2C]">
        <nav className='mx-auto my-0 w-[93%] py-3 px-0 flex flex-row justify-between items-center'>

            <Link to="/" className="">
                <h1 className="text-[23px] leading-7 tracking-[.5px] font-normal text-[#D9CFC2]">DashUI</h1>
            </Link>

            <ul className=" gap-8 flex">
                <li>
                    <Link to="/" className="text-[14px] leading-5 font-medium text-[#D1CFC0]">Home</Link>
                </li>
                <li>
                    <Link to="/" className="text-[14px] leading-5 font-medium text-[#7e7b76]">Features</Link>
                </li>
                <li>
                    <Link to="/" className="text-[14px] leading-5 font-medium text-[#7e7b76]">Pricing</Link>
                </li>
                <li>
                    <Link to="/" className="text-[14px] leading-5 font-medium text-[#7e7b76]">Contact</Link>
                </li>
            </ul>

            <div className="flex gap-3 justify-center items-center md:flex">
                <Link to="/register" className="flex gap justify-center items-center text-[14px] py-1.5 px-5 rounded-lg leading-5 font-medium text-[#2C2C2C] bg-[#D1CFC0]">Register</Link>
                <Link to="/login" className="flex gap justify-center items-center text-[.8rem] py-1.5 px-5 rounded-lg leading-5 font-medium text-[#D1CFC0] border-[.3px] border-solid border-[#D1CFC0]">Login</Link>
            </div>
        </nav>
    </header>
  )
}

export default Navbar