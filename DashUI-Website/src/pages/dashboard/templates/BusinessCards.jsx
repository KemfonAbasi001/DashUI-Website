// // import { useState } from 'react'
// // import { Link } from "react-router-dom";

// // function BusinessCards() {
// //   return (
// //     <div className="min-h-full flex justify-center py-10.5">
// //       <div className="w-[93%] flex flex-col gap-6">
// //           <Link to="/">
// //             <p className="text-[14px] font-normal text-[#D1CFC0] flex items-center gap-2">
// //                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-move-left-icon lucide-move-left h-4 w-4">
// //                     <path d="M6 8L2 12L6 16"/>
// //                     <path d="M2 12H22"/>
// //                 </svg>
// //                 Back to Dashboard
// //             </p>
// //           </Link>
// //           <div className="flex justify-between items-center">
// //             <div className="">
// //                 <h1 className="text-[1.8rem] text-[#D1CFC0]">Business Cards</h1>
// //                 <p className="text-[#AFAFAF]">Pick a template from the 12 available to start editing.</p>
// //             </div>
// //             <div className="flex  gap-2 w-fit p-1 rounded-[5px] border-[0.75px] border-solid border-[#D1CFC0]">
// //                 <button className="py-2 px-3 rounded-[5px] bg-[#D1CFC0] text-[#101010]">
// //                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layout-grid-icon lucide-layout-grid w-4.25 h-4.25">
// //                         <rect width="7" height="7" x="3" y="3" rx="1"/>
// //                         <rect width="7" height="7" x="14" y="3" rx="1"/>
// //                         <rect width="7" height="7" x="14" y="14" rx="1"/>
// //                         <rect width="7" height="7" x="3" y="14" rx="1"/>
// //                     </svg>
// //                 </button>
// //                 <button className="py-2 px-3 rounded-[5px]">
// //                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#D1CFC0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-list-icon lucide-list w-4.25 h-4.25">
// //                         <path d="M3 5h.01"/>
// //                         <path d="M3 12h.01"/>
// //                         <path d="M3 19h.01"/>
// //                         <path d="M8 5h13"/>
// //                         <path d="M8 12h13"/>
// //                         <path d="M8 19h13"/>
// //                     </svg>
// //                 </button>
// //             </div>
// //           </div>
// //           <div className="grid grid-cols-3 gap-5 mt-2">
// //             <div className="py-25 bg-black rounded-xl"></div>
// //             <div className="py-25 bg-black rounded-xl"></div>
// //             <div className="py-25 bg-black rounded-xl"></div>
// //             <div className="py-25 bg-black rounded-xl"></div>
// //             <div className="py-25 bg-black rounded-xl"></div>
// //             <div className="py-25 bg-black rounded-xl"></div>
// //           </div>
// //         {/* <h1 className="text-[1.8rem] text-[#D1CFC0]">Business Cards</h1>
// //         <p className="text-[#AFAFAF]">Pick a template to start editing.</p> */}

// //         {/* your actual business card templates / editor go here */}
// //       </div>
// //     </div>
// //   );
// // }

// // export default BusinessCards;




// import { useState } from 'react'
// import { Link } from "react-router-dom";

// import BusinessOne from '../../../assets/imageNine.png'
// import BusinessTwo from '../../../assets/imageTen.png'
// import BusinessThree from '../../../assets/imageEleven.png'
// import BusinessFour from '../../../assets/imageTwelve.png'
// import BusinessFive from '../../../assets/imageThirteen.png'
// import BusinessSix from '../../../assets/imageForteen.png'
// import BusinessSeven from '../../../assets/imageFifteen.png'
// import BusinessEight from '../../../assets/imageSixteen.png'

// function BusinessCards() {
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
//                 <h1 className="text-[1.8rem] text-[#D1CFC0]">Business Card</h1>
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

//             <Link to="/dashboard/templates/business-cards/collage-one">
//                 <img src={BusinessOne} alt="" className="w-75 rounded-lg border border-solid border-[#D1CFC0]" />
//             </Link>

//             <Link to="/dashboard/templates/photo-collages/collage-two">
//                 <img src={BusinessTwo} alt="" className="w-75 rounded-lg border border-solid border-[#D1CFC0]" />
//             </Link>

//             <Link to="/dashboard/templates/photo-collages/collage-three">
//                 <img src={BusinessThree} alt="" className="w-75 rounded-lg border border-solid border-[#D1CFC0]" />
//             </Link>

//             <Link to="/dashboard/templates/photo-collages/collage-four">
//                 <img src={BusinessFour} alt="" className="w-75 rounded-lg border border-solid border-[#D1CFC0]" />
//             </Link>

//             <Link to="/dashboard/templates/photo-collages/collage-five">
//                 <img src={BusinessFive} alt="" className="w-75 rounded-lg border border-solid border-[#D1CFC0]" />
//             </Link>

//             <Link to="/dashboard/templates/photo-collages/collage-six" className='justify-end items-start flex'>
//                 <img src={BusinessSix} alt="" className="w-75 rounded-lg border border-solid border-[#D1CFC0]" />
//             </Link>

//             <Link to="/dashboard/templates/photo-collages/collage-six" className='justify-end items-start flex'>
//                 <img src={BusinessSeven} alt="" className="w-75 rounded-lg border border-solid border-[#D1CFC0]" />
//             </Link>

//             <Link to="/dashboard/templates/photo-collages/collage-six" className='justify-end items-start flex'>
//                 <img src={BusinessEight} alt="" className="w-75 rounded-lg border border-solid border-[#D1CFC0]" />
//             </Link>

//           </div>

//       </div>
//     </div>
//   );
// }

// export default BusinessCards;












import { useState } from 'react'
import { Link } from "react-router-dom";

import BusinessOne from '../../../assets/imageNine.png'
import BusinessTwo from '../../../assets/imageTen.png'
import BusinessThree from '../../../assets/imageEleven.png'
import BusinessFour from '../../../assets/imageTwelve.png'
import BusinessFive from '../../../assets/imageThirteen.png'
import BusinessSix from '../../../assets/imageForteen.png'
import BusinessSeven from '../../../assets/imageFifteen.png'
import BusinessEight from '../../../assets/imageSixteen.png'

function BusinessCards() {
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
                <h1 className="text-[1.8rem] text-[#D1CFC0]">Business Card</h1>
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

            <Link to="/dashboard/templates/business-cards/business-one">
                <img src={BusinessOne} alt="" className="w-75 rounded-lg border border-solid border-[#D1CFC0]" />
            </Link>

            <Link to="/dashboard/templates/business-cards/business-two">
                <img src={BusinessTwo} alt="" className="w-75 rounded-lg border border-solid border-[#D1CFC0]" />
            </Link>

            <Link to="/dashboard/templates/business-cards/business-three">
                <img src={BusinessThree} alt="" className="w-75 rounded-lg border border-solid border-[#D1CFC0]" />
            </Link>

            <Link to="/dashboard/templates/business-cards/business-four">
                <img src={BusinessFour} alt="" className="w-75 rounded-lg border border-solid border-[#D1CFC0]" />
            </Link>

            <Link to="/dashboard/templates/business-cards/business-five">
                <img src={BusinessFive} alt="" className="w-75 rounded-lg border border-solid border-[#D1CFC0]" />
            </Link>

            <Link to="/dashboard/templates/business-cards/business-six" className='justify-end items-start flex'>
                <img src={BusinessSix} alt="" className="w-75 rounded-lg border border-solid border-[#D1CFC0]" />
            </Link>

            <Link to="/dashboard/templates/business-cards/business-seven" className='justify-end items-start flex'>
                <img src={BusinessSeven} alt="" className="w-75 rounded-lg border border-solid border-[#D1CFC0]" />
            </Link>

            <Link to="/dashboard/templates/business-cards/business-eight" className='justify-end items-start flex'>
                <img src={BusinessEight} alt="" className="w-75 rounded-lg border border-solid border-[#D1CFC0]" />
            </Link>

          </div>

      </div>
    </div>
  );
}

export default BusinessCards;