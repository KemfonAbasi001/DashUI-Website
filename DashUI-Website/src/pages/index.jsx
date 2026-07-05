import { useState } from 'react'
import { Link } from "react-router-dom";
import Navbar from '../components/navbar.jsx'

function LandingPage() {
  return (
    <>
    <Navbar />
    <section className="pt-36 flex justify-center flex-col items-center gap-2 text-center">
        <div className="flex gap-7 text-white">
            <h1 className="text-[57px] leading-17 font-medium text-[#D9CFC2]">Browse.</h1>
            <h1 className="text-[57px] leading-17 font-medium text-[#686661]">Build.</h1>
            <h1 className="text-[57px] leading-17 font-medium text-[#D9CFC2]">Own.</h1>
        </div>
        <p className="text-[17px] leading-7 font-normal text-[#D9CFC2] max-w-200">Your identity, built faster. Browse ready-made templates for everyday tools, personalize every detail to match you, and own the result — free to start, no credit card required.</p>
        <div className="flex gap-5 justify-center items-center mt-3">
          <Link to="/register" className="flex gap justify-center items-center text-[14px] py-2 px-7 rounded-lg leading-5 font-medium text-[#2C2C2C] bg-[#D1CFC0]">Register</Link>
          <Link to="/login" className="flex gap justify-center items-center text-[.8rem] py-2 px-7 rounded-lg leading-5 font-medium text-[#D1CFC0] border-[.3px] border-solid border-[#D1CFC0]">Login</Link>
        </div>
    </section>
    </>
  )
}

export default LandingPage
