// import { useState } from "react";


// function FooterPage() {
//     return(
//         <footer className="w-full py-20 bg-amber-700 flex justify-center text-white">
//             <div className="w-[85%] flex bg-black py-20 flex-col gap-10">
//                 <div className="">
//                     <h1 className="">DashUI</h1>
//                     <div className="">
//                         <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-1 h-1 fill=[red] text-1">
//                             <path d="M453.2 112L523.8 112L369.6 288.2L551 528L409 528L297.7 382.6L170.5 528L99.8 528L264.7 339.5L90.8 112L236.4 112L336.9 244.9L453.2 112zM428.4 485.8L467.5 485.8L215.1 152L173.1 152L428.4 485.8z"/>
//                         </svg>
//                         <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" w-3 h-3 fill="red" text-1> 
//                             <path d="M512 96L127.9 96C110.3 96 96 110.5 96 128.3L96 511.7C96 529.5 110.3 544 127.9 544L512 544C529.6 544 544 529.5 544 511.7L544 128.3C544 110.5 529.6 96 512 96zM231.4 480L165 480L165 266.2L231.5 266.2L231.5 480L231.4 480zM198.2 160C219.5 160 236.7 177.2 236.7 198.5C236.7 219.8 219.5 237 198.2 237C176.9 237 159.7 219.8 159.7 198.5C159.7 177.2 176.9 160 198.2 160zM480.3 480L413.9 480L413.9 376C413.9 351.2 413.4 319.3 379.4 319.3C344.8 319.3 339.5 346.3 339.5 374.2L339.5 480L273.1 480L273.1 266.2L336.8 266.2L336.8 295.4L337.7 295.4C346.6 278.6 368.3 260.9 400.6 260.9C467.8 260.9 480.3 305.2 480.3 362.8L480.3 480z"/>
//                         </svg>
//                     </div>
//                 </div>
//                 <hr className="w-full h-[1.5px] bg-amber-50" />
//                 <div className="flex justify-between">
//                     <span className="">
//                         <p className=""> © {new Date().getFullYear()} DashUI</p>
//                         <p className="">All rights reserved</p>
//                     </span>
//                     <div className="">
//                         <ul className=" gap-8 flex">
//                             <li>
//                                 <Link to="/" className="text-[14px] leading-5 font-medium text-[#D1CFC0]">Home</Link>
//                             </li>
//                             <li>
//                                 <Link to="/" className="text-[14px] leading-5 font-medium text-[#7e7b76]">Features</Link>
//                             </li>
//                             <li>
//                                 <Link to="/" className="text-[14px] leading-5 font-medium text-[#7e7b76]">Pricing</Link>
//                             </li>
//                             <li>
//                                 <Link to="/" className="text-[14px] leading-5 font-medium text-[#7e7b76]">Contact</Link>
//                             </li>
//                         </ul>
//                     </div>
//                 </div>
//             </div>
//         </footer>
//     )
// }


// export default FooterPage






import { Link } from "react-router-dom";

function FooterPage() {
    return(
        <footer className="w-full py-20 bg-[#101010] flex justify-center text-white">
            <div className="w-[85%] flex flex-col gap-4">
                <div className="flex justify-between items-center ">
                    <h1 className="text-[14px] font-medium">DashUI</h1>
                    <div className="flex gap-2">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 640 640"
                            className="w-6 h-6 fill-current text-white hover:text-[#D1CFC0] transition-colors cursor-pointer"
                        >
                            <path d="M453.2 112L523.8 112L369.6 288.2L551 528L409 528L297.7 382.6L170.5 528L99.8 528L264.7 339.5L90.8 112L236.4 112L336.9 244.9L453.2 112zM428.4 485.8L467.5 485.8L215.1 152L173.1 152L428.4 485.8z"/>
                        </svg>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 640 640"
                            className="w-6 h-6 fill-current text-white hover:text-[#D1CFC0] transition-colors cursor-pointer"
                        >
                            <path d="M512 96L127.9 96C110.3 96 96 110.5 96 128.3L96 511.7C96 529.5 110.3 544 127.9 544L512 544C529.6 544 544 529.5 544 511.7L544 128.3C544 110.5 529.6 96 512 96zM231.4 480L165 480L165 266.2L231.5 266.2L231.5 480L231.4 480zM198.2 160C219.5 160 236.7 177.2 236.7 198.5C236.7 219.8 219.5 237 198.2 237C176.9 237 159.7 219.8 159.7 198.5C159.7 177.2 176.9 160 198.2 160zM480.3 480L413.9 480L413.9 376C413.9 351.2 413.4 319.3 379.4 319.3C344.8 319.3 339.5 346.3 339.5 374.2L339.5 480L273.1 480L273.1 266.2L336.8 266.2L336.8 295.4L337.7 295.4C346.6 278.6 368.3 260.9 400.6 260.9C467.8 260.9 480.3 305.2 480.3 362.8L480.3 480z"/>
                        </svg>
                    </div>
                </div>
                <hr className="w-full border-0 h-[0.5px] bg-amber-50" />
                <div className="flex justify-between">
                    <span className="flex flex-col gap-1">
                        <p className="text-[#D1CFC0] text-[12px] text-normal"> © {new Date().getFullYear()} DashUI</p>
                        <p className="text-[#7e7b76] text-[13px] text-normal">All rights reserved</p>
                    </span>
                    <div className="flex flex-col gap-1">
                        <ul className=" gap-3 flex">
                            <li>
                                <Link to="/" className="text-[12px] leading-5 font-normal text-[#D1CFC0]">Home</Link>
                            </li>
                            <li>
                                <Link to="/features" className="text-[12px] leading-5 font-normal text-[#D1CFC0]">Features</Link>
                            </li>
                            <li>
                                <Link to="/pricing" className="text-[12px] leading-5 font-normal text-[#D1CFC0]">Pricing</Link>
                            </li>
                            <li>
                                <Link to="/contact" className="text-[12px] leading-5 font-normal text-[#D1CFC0]">Contact</Link>
                            </li>
                        </ul>
                        <span className="self-end gap-2 flex">
                            <Link to="/contact" className="text-[12px] leading-5 font-normal text-[#7e7b76]">Privacy</Link>
                            <Link to="/contact" className="text-[12px] leading-5 font-normal text-[#7e7b76]">Terms</Link>
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default FooterPage