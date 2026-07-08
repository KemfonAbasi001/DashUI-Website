// import { useState } from 'react'
// import { Link } from "react-router-dom";

// import collageOne from '../../../assets/collage-one.png'
// import collageTwo from '../../../assets/collage-two.png'
// import collageThree from '../../../assets/collage-three.png'
// import collageFour from '../../../assets/collage-four.png'
// import collageFive from '../../../assets/collage-five.png'

// function PhotoCollages() {
//   return (
//     <div className="min-h-full flex justify-center py-12.5">
//       <div className="w-[93%] flex flex-col gap-6">
//           <Link to="/dashboard">
//             <p className="text-[14px] font-normal text-[#D1CFC0] flex items-center gap-2">
//                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-move-left-icon lucide-move-left h-4 w-4">
//                     <path d="M6 8L2 12L6 16"/>
//                     <path d="M2 12H22"/>
//                 </svg>
//                 Back to Dashboard
//             </p>
//           </Link>
//           <div className="flex justify-between items-center">
//             <div className="">
//                 <h1 className="text-[1.8rem] text-[#D1CFC0]">Photo Collages</h1>
//                 <p className="text-[#AFAFAF]">Pick a template from the 12 available to start editing.</p>
//             </div>
//             <div className="flex  gap-2 w-fit p-1 rounded-[5px] border-[0.75px] border-solid border-[#D1CFC0]">
//                 <button className="py-2 px-3 rounded-[5px] bg-[#D1CFC0] text-[#101010]">
//                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layout-grid-icon lucide-layout-grid w-4.25 h-4.25">
//                         <rect width="7" height="7" x="3" y="3" rx="1"/>
//                         <rect width="7" height="7" x="14" y="3" rx="1"/>
//                         <rect width="7" height="7" x="14" y="14" rx="1"/>
//                         <rect width="7" height="7" x="3" y="14" rx="1"/>
//                     </svg>
//                 </button>
//                 <button className="py-2 px-3 rounded-[5px]">
//                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#D1CFC0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-list-icon lucide-list w-4.25 h-4.25">
//                         <path d="M3 5h.01"/>
//                         <path d="M3 12h.01"/>
//                         <path d="M3 19h.01"/>
//                         <path d="M8 5h13"/>
//                         <path d="M8 12h13"/>
//                         <path d="M8 19h13"/>
//                     </svg>
//                 </button>
//             </div>
//           </div>
//           <div className="grid grid-cols-3 gap-10 mt-2 ">

//             <Link to="/dashboard/templates/photo-collages/collage-one">
//                 <img src={collageOne} alt="" className="w-58 rounded-lg border border-solid border-[#D1CFC0]" />
//             </Link>

//             <Link to="/dashboard/templates/photo-collages/collage-two">
//                 <img src={collageTwo} alt="" className="w-65 rounded-lg border border-solid border-[#D1CFC0]" />
//             </Link>

//             <Link to="/dashboard/templates/photo-collages/collage-three">
//                 <img src={collageThree} alt="" className="w-75 rounded-lg border border-solid border-[#D1CFC0]" />
//             </Link>

//             <Link to="/dashboard/templates/photo-collages/collage-four">
//                 <img src={collageFour} alt="" className="w-65 rounded-lg border border-solid border-[#D1CFC0]" />
//             </Link>

//             <Link to="/dashboard/templates/photo-collages/collage-five " >
//                 <img src={collageFive} alt="" className="w-75 rounded-lg border border-solid border-[#D1CFC0]" />
//             </Link>

//             <Link to="/dashboard/templates/photo-collages/collage-six" className='justify-end items-start flex'>
//                 <img src={collageFour} alt="" className="w-65 rounded-lg border border-solid border-[#D1CFC0]" />
//             </Link>
//             {/* <div className="py-25 bg-black rounded-xl"></div>
//             <div className="py-25 bg-black rounded-xl"></div>
//             <div className="py-25 bg-black rounded-xl"></div>
//             <div className="py-25 bg-black rounded-xl"></div>
//             <div className="py-25 bg-black rounded-xl"></div> */}
//           </div>

//       </div>
//     </div>
//   );
// }

// export default PhotoCollages;






import { useState } from 'react'
import { Link } from "react-router-dom";

import collageOne from '../../../assets/collage-one.png'
import collageTwo from '../../../assets/collage-two.png'
import collageThree from '../../../assets/collage-three.png'
import collageFour from '../../../assets/collage-four.png'
import collageFive from '../../../assets/collage-five.png'

function PhotoCollages() {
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
                <h1 className="text-[1.8rem] text-[#D1CFC0]">Photo Collages</h1>
                <p className="text-[#AFAFAF]">Pick a template from the 12 available to start editing.</p>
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

            <Link to="/dashboard/templates/photo-collages/collage-one">
                <img src={collageOne} alt="" className="w-58 rounded-lg border border-solid border-[#D1CFC0]" />
            </Link>

            <Link to="/dashboard/templates/photo-collages/collage-two">
                <img src={collageTwo} alt="" className="w-65 rounded-lg border border-solid border-[#D1CFC0]" />
            </Link>

            <Link to="/dashboard/templates/photo-collages/collage-three">
                <img src={collageThree} alt="" className="w-75 rounded-lg border border-solid border-[#D1CFC0]" />
            </Link>

            <Link to="/dashboard/templates/photo-collages/collage-four">
                <img src={collageFour} alt="" className="w-65 rounded-lg border border-solid border-[#D1CFC0]" />
            </Link>

            <Link to="/dashboard/templates/photo-collages/collage-five">
                <img src={collageFive} alt="" className="w-75 rounded-lg border border-solid border-[#D1CFC0]" />
            </Link>

            <Link to="/dashboard/templates/photo-collages/collage-six" className='justify-end items-start flex'>
                <img src={collageFour} alt="" className="w-65 rounded-lg border border-solid border-[#D1CFC0]" />
            </Link>
            {/* <div className="py-25 bg-black rounded-xl"></div>
            <div className="py-25 bg-black rounded-xl"></div>
            <div className="py-25 bg-black rounded-xl"></div>
            <div className="py-25 bg-black rounded-xl"></div>
            <div className="py-25 bg-black rounded-xl"></div> */}
          </div>

      </div>
    </div>
  );
}

export default PhotoCollages;