import { useState } from 'react'
import { Link } from "react-router-dom";
import Navbar from '../components/navbar.jsx'

import photo from '../assets/bg-photo.png'

function LandingPage() {
  return (
    <>
    <Navbar />
    <section className="pt-40 flex justify-center flex-col items-center gap-2 text-center">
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
        <div className="w-[80%] mt-20">
          <img src={photo} alt="" />
        </div>
    </section>

    <section className="w-full pt-50 flex justify-center">
      <div className="w-[80%] flex justify-center items-center flex-col gap-12">
        <div className="w-full text-center flex flex-col gap-4">
          <h1 className="text-[48px] font-medium leading-12 text-[#D1CFC0]">Design Less. Launch More.</h1>
          <p className="text-[16px] leading-[24px] font-normal max-w-[60%] self-center text-[#8E8A83]">Explore thoughtfully designed templates built with modern technologies, refined aesthetics, and production-ready code—so you can focus on building your product, not redesigning the basics.</p>
        </div>
        <div className="w-full gap-6 flex flex-col">
          <div className="flex justify-between">
            <div className="w-[32%] py-25 bg-[#222222] rounded-lg"></div>
            <div className="w-[32%] py-25 bg-[#222222] rounded-lg"></div>
            <div className="w-[32%] py-25 bg-[#222222] rounded-lg"></div>
          </div>
          <div className="flex justify-between">
            <div className="w-[49%]  bg-[#222222] py-25 rounded-lg"></div>
            <div className="w-[49%]  bg-[#222222] py-25 rounded-lg"></div>
          </div>
        </div>
      </div>
    </section>
    
    <section className="w-full pt-50 pb-30 flex justify-center">
      <div className="w-[80%] flex justify-center items-center flex-col gap-12">
        <div className="w-full text-center flex flex-col gap-4">
          <h1 className="text-[48px] font-medium leading-14 text-[#D1CFC0]">Build Without Starting<br/> From Scratch</h1>
          <p className="text-[16px] leading-[24px] font-normal max-w-[60%] self-center text-[#8E8A83]">Beautifully designed, fully responsive templates built with clean code, scalable architecture, and a focus on user experience.</p>
        </div>
        <div className="flex justify-between gap-1 w-full py-10">
          <div className="w-[25%] rounded-lg flex gap-2 flex-col">
            <h2 className="text-[16px] leading-5 font-medium text-[#D1CFC0]">Create Your Account</h2>
            <p className="text-[14px] leading-5 font-normal text-[#8E8A83]">Sign up in minutes with a simple onboarding process and secure verification.</p>
          </div>
          <div className="w-[25%] rounded-lg flex gap-2 flex-col">
            <h2 className="text-[16px] leading-5 font-medium text-[#D1CFC0]">Create Your Account</h2>
            <p className="text-[14px] leading-5 font-normal text-[#8E8A83]">Sign up in minutes with a simple onboarding process and secure verification.</p>
          </div>
          <div className="w-[25%] rounded-lg flex gap-2 flex-col">
            <h2 className="text-[16px] leading-5 font-medium text-[#D1CFC0]">Create Your Account</h2>
            <p className="text-[14px] leading-5 font-normal text-[#8E8A83]">Sign up in minutes with a simple onboarding process and secure verification.</p>
          </div>
          <div className="w-[25%] rounded-lg flex gap-2 flex-col">
            <h2 className="text-[16px] leading-5 font-medium text-[#D1CFC0]">Create Your Account</h2>
            <p className="text-[14px] leading-5 font-normal text-[#8E8A83]">Sign up in minutes with a simple onboarding process and secure verification.</p>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

export default LandingPage
