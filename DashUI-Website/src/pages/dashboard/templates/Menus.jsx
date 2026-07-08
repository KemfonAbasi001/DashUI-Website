import { useState } from 'react'
import { Link } from "react-router-dom";

import MenuOne from '../../../assets/menuone.png'
import MenuTwo from '../../../assets/menutwo.png'
import MenuThree from '../../../assets/menuthree.png'
import MenuFour from '../../../assets/menufour.png'
import MenuFive from '../../../assets/menufive.png'

function Menus() {
  return (
    <div className="min-h-full flex justify-center py-12.5">
      <div className="w-[93%] flex flex-col gap-6">
          <Link to="/dashboard">
            <p className="text-[14px] font-normal text-[#D1CFC0] flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-move-left-icon lucide-move-left h-4 w-4">
                    <path d="M6 8L2 12L6 16"/>
                    <path d="M2 12H22"/>
                </svg>
                Back to Dashboard
            </p>
          </Link>
          <div className="flex justify-between items-center">
            <div className="">
                <h1 className="text-[1.8rem] text-[#D1CFC0]">Menu</h1>
                <p className="text-[#AFAFAF]">Pick a template from the 5 available to start editing.</p>
            </div>
            <div className="flex  gap-2 w-fit p-1 rounded-[5px] border-[0.75px] border-solid border-[#D1CFC0]">
                <button className="py-2 px-3 rounded-[5px] bg-[#D1CFC0] text-[#101010]">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layout-grid-icon lucide-layout-grid w-4.25 h-4.25">
                        <rect width="7" height="7" x="3" y="3" rx="1"/>
                        <rect width="7" height="7" x="14" y="3" rx="1"/>
                        <rect width="7" height="7" x="14" y="14" rx="1"/>
                        <rect width="7" height="7" x="3" y="14" rx="1"/>
                    </svg>
                </button>
                <button className="py-2 px-3 rounded-[5px]">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#D1CFC0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-list-icon lucide-list w-4.25 h-4.25">
                        <path d="M3 5h.01"/>
                        <path d="M3 12h.01"/>
                        <path d="M3 19h.01"/>
                        <path d="M8 5h13"/>
                        <path d="M8 12h13"/>
                        <path d="M8 19h13"/>
                    </svg>
                </button>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-10 mt-2 ">

            <Link to="/dashboard/templates/menus/menus-one">
                <img src={MenuOne} alt="" className="w-75 rounded-lg border border-solid border-[#D1CFC0]" />
            </Link>

            <Link to="/dashboard/templates/menus/menus-two">
                <img src={MenuTwo} alt="" className="w-75 rounded-lg border border-solid border-[#D1CFC0]" />
            </Link>

            <Link to="/dashboard/templates/menus/menus-three">
                <img src={MenuThree} alt="" className="w-75 rounded-lg border border-solid border-[#D1CFC0]" />
            </Link>

            <Link to="/dashboard/templates/menus/menus-four">
                <img src={MenuFour} alt="" className="w-75 rounded-lg border border-solid border-[#D1CFC0]" />
            </Link>

            <Link to="/dashboard/templates/menus/menus-five">
                <img src={MenuFive} alt="" className="w-75 rounded-lg border border-solid border-[#D1CFC0]" />
            </Link>


          </div>

      </div>
    </div>
  );
}

export default Menus;