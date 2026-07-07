// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";

// const dashboardsvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/>
//     <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
//   </svg>
// );

// const profilesvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" fill="currentColor" className="w-4 h-4">
//     <path d="M240 192C240 147.8 275.8 112 320 112C364.2 112 400 147.8 400 192C400 236.2 364.2 272 320 272C275.8 272 240 236.2 240 192zM448 192C448 121.3 390.7 64 320 64C249.3 64 192 121.3 192 192C192 262.7 249.3 320 320 320C390.7 320 448 262.7 448 192zM144 544C144 473.3 201.3 416 272 416L368 416C438.7 416 496 473.3 496 544L496 552C496 565.3 506.7 576 520 576C533.3 576 544 565.3 544 552L544 544C544 446.8 465.2 368 368 368L272 368C174.8 368 96 446.8 96 544L96 552C96 565.3 106.7 576 120 576C133.3 576 144 565.3 144 552L144 544z"/>
//   </svg>
// );

// const analyticssvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M3 13a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"></path>
//     <path d="M15 9a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"></path>
//     <path d="M9 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"></path>
//     <path d="M4 20h14"></path>
//   </svg>
// );

// const connectsvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
//     <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
//   </svg>
// );

// const teamsvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"></path>
//     <path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"></path>
//     <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
//     <path d="M21 21v-2a4 4 0 0 0 -3 -3.85"></path>
//   </svg>
// );

// const securitysvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>
//     <path d="m9 12 2 2 4-4"/>
//   </svg>
// );

// const activitysvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" fill="currentColor" className="w-4 h-4">
//     <path d="M128 128C128 110.3 113.7 96 96 96C78.3 96 64 110.3 64 128L64 464C64 508.2 99.8 544 144 544L544 544C561.7 544 576 529.7 576 512C576 494.3 561.7 480 544 480L144 480C135.2 480 128 472.8 128 464L128 128zM534.6 214.6C547.1 202.1 547.1 181.8 534.6 169.3C522.1 156.8 501.8 156.8 489.3 169.3L384 274.7L326.6 217.4C314.1 204.9 293.8 204.9 281.3 217.4L185.3 313.4C172.8 325.9 172.8 346.2 185.3 358.7C197.8 371.2 218.1 371.2 230.6 358.7L304 285.3L361.4 342.7C373.9 355.2 394.2 355.2 406.7 342.7L534.7 214.7z"/>
//   </svg>
// );

// const deploymentsvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M12 13m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"></path>
//     <path d="M13.45 11.55l2.05 -2.05"></path>
//     <path d="M6.4 20a9 9 0 1 1 11.2 0z"></path>
//   </svg>
// );

// const moresvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M5 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"></path>
//     <path d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"></path>
//     <path d="M19 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"></path>
//   </svg>
// );

// const helpsvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"></path>
//     <path d="M12 17l0 .01"></path>
//     <path d="M12 13.5a1.5 1.5 0 0 1 1 -1.5a2.6 2.6 0 1 0 -3 -4"></path>
//   </svg>
// );

// const settingssvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z"></path>
//     <path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"></path>
//   </svg>
// );

// const searchsvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"></path>
//     <path d="M21 21l-6 -6"></path>
//   </svg>
// );

// const logoutsvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="m16 17 5-5-5-5"/>
//     <path d="M21 12H9"/>
//     <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
//   </svg>
// );

// function Sidebaritems({ svgcode, text, to, active = false }) {
//   return (
//     <Link
//       to={to}
//       className={
//         "flex gap-2.75 items-center py-1.75 px-2 text-[15px] font-normal leading-5 rounded-md transition-colors " +
//         (active
//           ? "bg-[#D1CFC0] text-[#171717]"
//           : "text-[#D1CFC0] hover:bg-[#404040]")
//       }
//     >
//       {svgcode}
//       {text}
//     </Link>
//   );
// }

// function DashboardPage() {
//   const [firstName, setFirstName] = useState("");
//   const [lastName, setLastName] = useState("");
//   const [email, setEmail] = useState("");

//   useEffect(() => {
//     setFirstName(localStorage.getItem("userFirstName") || "");
//     setLastName(localStorage.getItem("userLastName") || "");
//     setEmail(localStorage.getItem("userEmail") || "");
//   }, []);

//   return (
//     <div className="flex h-screen overflow-hidden font-geist">
//       <aside className="w-67.5 shrink-0 flex flex-col border-r border-white/10">
//         {/* Logo */}
//         <div className="py-5 px-5.5 flex gap-1.5 items-center">
//           <Link to="/">
//             <h1 className="text-[15px] font-semibold text-[#D1CFC0]">DashUI</h1>
//           </Link>
//         </div>

//         {/* Nav */}
//         <nav id="sidebar-nav" className="flex-1 my-2.5 px-3.5 flex flex-col gap-6 overflow-y-auto">
//           <div className="w-full flex flex-col gap-1.75">
//             <Sidebaritems svgcode={dashboardsvg} text="Dashboard" to="/dashboard" active />
//             <Sidebaritems svgcode={profilesvg} text="Profile" to="/profile" />
//             <Sidebaritems svgcode={analyticssvg} text="Analytics" to="/analytics" />
//             <Sidebaritems svgcode={connectsvg} text="Connect" to="/connect" />
//             <Sidebaritems svgcode={teamsvg} text="Team" to="/team" />
//           </div>

//           <div className="w-full flex flex-col gap-1.5">
//             <p className="text-xs font-medium text-[#AFAFAF] px-2">Dashboard</p>
//             <Sidebaritems svgcode={securitysvg} text="Security" to="/security" />
//             <Sidebaritems svgcode={activitysvg} text="Activity" to="/activity" />
//             <Sidebaritems svgcode={deploymentsvg} text="Deployment" to="/deployment" />
//             <Sidebaritems svgcode={moresvg} text="More" to="/more" />
//           </div>

//           <div className="w-full flex flex-col gap-1.5">
//             <Sidebaritems svgcode={helpsvg} text="Get Help" to="/help" />
//             <Sidebaritems svgcode={settingssvg} text="Settings" to="/settings" />
//             <Sidebaritems svgcode={searchsvg} text="Search" to="/search" />
//           </div>

//           <Sidebaritems svgcode={logoutsvg} text="Log Out" to="/login" />
//         </nav>

//         {/* User footer */}
//         <div className="p-3.5 border-t border-white/10 flex gap-1.5 items-center">
//           <div className="w-6.75 h-6.75 border-[0.7px] border-solid border-[#AFAFAF] flex justify-center items-center rounded-full shrink-0">
//             {profilesvg}
//           </div>
//           <div className="flex flex-col gap-0.75">
//             <p className="text-[11px] font-semibold leading-tight text-[#D1CFC0]">{firstName} {lastName}</p>
//             <p className="font-normal text-[#AFAFAF] text-[11px] leading-tight">{email}</p>
//           </div>
//         </div>
//       </aside>

//       {/* Main content area — replace with your dashboard content */}
//       <main  id="main-content" class="flex-1 flex justify-center py-12.5 overflow-y-auto">
//         <div class="w-[93%] flex flex-col gap-9">
//             <div class="w-full flex justify-between">
//                 <div class="flex gap-o.75 flex-col">
//                     <h1 class="text-[1.8rem] text-[#D1CFC0]">Welcome back, {firstName}</h1>
//                     <p class="text-[#AFAFAF] ">Here's what's happening with your account today</p>
//                 </div>

//                 <div class="flex gap-5">
//                     <input type="text" name="" className="w-full box-border py-2 px-3.75 h-fit text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal" placeholder="Search..."/>
//                     <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-8.75 h-8.75 lucide lucide-bell-icon lucide-bell">
//                         <path d="M10.268 21a2 2 0 0 0 3.464 0"/>
//                         <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>
//                     </svg>
//                     <div class="h-11.5 w-17.75 border border-solid border-[#363636] rounded-[100%]"></div>
//                 </div>

//             </div>
//             <div className="w-full flex flex-col gap-4">
//                 <div className="flex justify-between">
//                     <div className="w-[49%] bg-[#222222] rounded-lg flex flex-col ">
//                       <span className="pt-3 pb-1 px-4 flex justify-between text-[#5f5f5f]">
//                         <h1 className="text-[14px] font-medium">Security Status</h1>
//                       </span>
//                       <span className="py-3 px-4 flex justify-between">
//                         <div className="flex gap-2 justify-center items-center">
//                           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#016630" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide w-4.25 h-4.25 lucide-scan-face-icon lucide-scan-face"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01"/><path d="M15 9h.01"/></svg>
//                           <p className="text-[14px] text-[#D1CFC0]">Profile Photo Upload</p> 
//                         </div>
//                         <p className="text-[14px] text-green-800">Uploaded</p> 
//                       </span>
//                       <span className="py-3 px-4 flex justify-between border-r-0 border-l-0 border-t-[.2px] border-b-[0.2px] border-solid border-[#2C2C2C]">
//                         <div className="flex gap-2 justify-center items-center">
//                           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#016630" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide w-4.25 h-4.25 lucide-mail-check-icon lucide-mail-check">
//                             <path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8"/>
//                             <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
//                             <path d="m16 19 2 2 4-4"/>
//                           </svg>
//                           <p className="text-[14px] text-[#D1CFC0]">Email Verification</p> 
//                         </div>
//                         <p className="text-[14px] text-green-800">Verify</p> 
//                       </span>
//                       <span className="py-3 px-4 flex justify-between">
//                         <div className="flex gap-2 justify-center items-center">
//                           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#016630" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide w-4.25 h-4.25 lucide-lock-keyhole-icon lucide-lock-keyhole">
//                           <circle cx="12" cy="16" r="1"/>
//                           <rect x="3" y="10" width="18" height="12" rx="2"/>
//                           <path d="M7 10V7a5 5 0 0 1 10 0v3"/>
//                           </svg>
//                           <p className="text-[14px] text-[#D1CFC0]">Password Strength</p> 
//                         </div>
//                         <p className="text-[14px] text-green-800">Strong</p> 
//                       </span>
//                     </div>
//                     <div className="w-[49%] bg-[#222222] rounded-lg flex flex-col ">
//                       <span className="pt-3 pb-1 px-4 flex justify-between text-[#5f5f5f]">
//                         <h1 className="text-[14px] font-medium">Recent Activity</h1>
//                       </span>
//                       <span className="py-3 px-4 flex justify-between text-[#D1CFC0]">
//                         <p className="text-[14px]">Successful login</p> 
//                         <p className="text-[14px]">10:30pm</p> 
//                       </span>
//                       <span className="py-3 px-4 flex justify-between text-[#D1CFC0] border-r-0 border-l-0 border-t-[.2px] border-b-[0.2px] border-solid border-[#2C2C2C]">
//                         <p className="text-[14px]">Password Change</p> 
//                         <p className="text-[14px]">Yesterday</p> 
//                       </span>
//                       <span className="py-3 px-4 flex justify-between text-[#D1CFC0]">
//                         <p className="text-[14px]">Profile updated</p> 
//                         <p className="text-[14px]">May 18th, 2024</p> 
//                       </span>
//                     </div>
//                 </div>
//                 <div className=" grid grid-cols-3 gap-4 w-full">
//                   <div className="py-23 rounded-2xl bg-[#222222]"></div>
//                   <div className="py-23 rounded-2xl bg-[#222222]"></div>
//                   <div className="py-23 rounded-2xl bg-[#222222]"></div>
//                   <div className="py-23 rounded-2xl bg-[#222222]"></div>
//                   <div className="py-23 rounded-2xl bg-[#222222]"></div>
//                   <div className="py-23 rounded-2xl bg-[#222222]"></div>
//                 </div>
//             </div>
//         </div>
//       </main>
//     </div>
//   );
// }

// export default DashboardPage;













// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";

// const dashboardsvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/>
//     <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
//   </svg>
// );

// const profilesvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" fill="currentColor" className="w-4 h-4">
//     <path d="M240 192C240 147.8 275.8 112 320 112C364.2 112 400 147.8 400 192C400 236.2 364.2 272 320 272C275.8 272 240 236.2 240 192zM448 192C448 121.3 390.7 64 320 64C249.3 64 192 121.3 192 192C192 262.7 249.3 320 320 320C390.7 320 448 262.7 448 192zM144 544C144 473.3 201.3 416 272 416L368 416C438.7 416 496 473.3 496 544L496 552C496 565.3 506.7 576 520 576C533.3 576 544 565.3 544 552L544 544C544 446.8 465.2 368 368 368L272 368C174.8 368 96 446.8 96 544L96 552C96 565.3 106.7 576 120 576C133.3 576 144 565.3 144 552L144 544z"/>
//   </svg>
// );

// const analyticssvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M3 13a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"></path>
//     <path d="M15 9a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"></path>
//     <path d="M9 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"></path>
//     <path d="M4 20h14"></path>
//   </svg>
// );

// const connectsvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
//     <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
//   </svg>
// );

// const teamsvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"></path>
//     <path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"></path>
//     <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
//     <path d="M21 21v-2a4 4 0 0 0 -3 -3.85"></path>
//   </svg>
// );

// const securitysvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>
//     <path d="m9 12 2 2 4-4"/>
//   </svg>
// );

// const activitysvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" fill="currentColor" className="w-4 h-4">
//     <path d="M128 128C128 110.3 113.7 96 96 96C78.3 96 64 110.3 64 128L64 464C64 508.2 99.8 544 144 544L544 544C561.7 544 576 529.7 576 512C576 494.3 561.7 480 544 480L144 480C135.2 480 128 472.8 128 464L128 128zM534.6 214.6C547.1 202.1 547.1 181.8 534.6 169.3C522.1 156.8 501.8 156.8 489.3 169.3L384 274.7L326.6 217.4C314.1 204.9 293.8 204.9 281.3 217.4L185.3 313.4C172.8 325.9 172.8 346.2 185.3 358.7C197.8 371.2 218.1 371.2 230.6 358.7L304 285.3L361.4 342.7C373.9 355.2 394.2 355.2 406.7 342.7L534.7 214.7z"/>
//   </svg>
// );

// const deploymentsvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M12 13m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"></path>
//     <path d="M13.45 11.55l2.05 -2.05"></path>
//     <path d="M6.4 20a9 9 0 1 1 11.2 0z"></path>
//   </svg>
// );

// const moresvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M5 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"></path>
//     <path d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"></path>
//     <path d="M19 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"></path>
//   </svg>
// );

// const helpsvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"></path>
//     <path d="M12 17l0 .01"></path>
//     <path d="M12 13.5a1.5 1.5 0 0 1 1 -1.5a2.6 2.6 0 1 0 -3 -4"></path>
//   </svg>
// );

// const settingssvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z"></path>
//     <path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"></path>
//   </svg>
// );

// const searchsvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"></path>
//     <path d="M21 21l-6 -6"></path>
//   </svg>
// );

// const logoutsvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="m16 17 5-5-5-5"/>
//     <path d="M21 12H9"/>
//     <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
//   </svg>
// );

// function Sidebaritems({ svgcode, text, to, active = false }) {
//   return (
//     <Link
//       to={to}
//       className={
//         "flex gap-2.75 items-center py-1.75 px-2 text-[15px] font-normal leading-5 rounded-md transition-colors " +
//         (active
//           ? "bg-[#D1CFC0] text-[#171717]"
//           : "text-[#D1CFC0] hover:bg-[#404040]")
//       }
//     >
//       {svgcode}
//       {text}
//     </Link>
//   );
// }

// function DashboardPage() {
//   const [firstName, setFirstName] = useState("");
//   const [lastName, setLastName] = useState("");
//   const [email, setEmail] = useState("");

//   useEffect(() => {
//     setFirstName(localStorage.getItem("userFirstName") || "");
//     setLastName(localStorage.getItem("userLastName") || "");
//     setEmail(localStorage.getItem("userEmail") || "");
//   }, []);

//   return (
//     <div className="flex h-screen overflow-hidden font-geist">
//       <aside className="w-67.5 shrink-0 flex flex-col border-r border-white/10">
//         {/* Logo */}
//         <div className="py-5 px-5.5 flex gap-1.5 items-center">
//           <Link to="/">
//             <h1 className="text-[15px] font-semibold text-[#D1CFC0]">DashUI</h1>
//           </Link>
//         </div>

//         {/* Nav */}
//         <nav id="sidebar-nav" className="flex-1 my-2.5 px-3.5 flex flex-col gap-6 overflow-y-auto">
//           <div className="w-full flex flex-col gap-1.75">
//             <Sidebaritems svgcode={dashboardsvg} text="Dashboard" to="/dashboard" active />
//             <Sidebaritems svgcode={profilesvg} text="Profile" to="/profile" />
//             <Sidebaritems svgcode={analyticssvg} text="Analytics" to="/analytics" />
//             <Sidebaritems svgcode={connectsvg} text="Connect" to="/connect" />
//             <Sidebaritems svgcode={teamsvg} text="Team" to="/team" />
//           </div>

//           <div className="w-full flex flex-col gap-1.5">
//             <p className="text-xs font-medium text-[#AFAFAF] px-2">Dashboard</p>
//             <Sidebaritems svgcode={securitysvg} text="Security" to="/security" />
//             <Sidebaritems svgcode={activitysvg} text="Activity" to="/activity" />
//             <Sidebaritems svgcode={deploymentsvg} text="Deployment" to="/deployment" />
//             <Sidebaritems svgcode={moresvg} text="More" to="/more" />
//           </div>

//           <div className="w-full flex flex-col gap-1.5">
//             <Sidebaritems svgcode={helpsvg} text="Get Help" to="/help" />
//             <Sidebaritems svgcode={settingssvg} text="Settings" to="/settings" />
//             <Sidebaritems svgcode={searchsvg} text="Search" to="/search" />
//           </div>

//           <Sidebaritems svgcode={logoutsvg} text="Log Out" to="/login" />
//         </nav>

//         {/* User footer */}
//         <div className="p-3.5 border-t border-white/10 flex gap-1.5 items-center">
//           <div className="w-6.75 h-6.75 border-[0.7px] border-solid border-[#AFAFAF] flex justify-center items-center rounded-full shrink-0">
//             {profilesvg}
//           </div>
//           <div className="flex flex-col gap-0.75">
//             <p className="text-[11px] font-semibold leading-tight text-[#D1CFC0]">{firstName} {lastName}</p>
//             <p className="font-normal text-[#AFAFAF] text-[11px] leading-tight">{email}</p>
//           </div>
//         </div>
//       </aside>

//       {/*
//         FIX: the scroll container ("main") is now a plain block element
//         (no `flex` on it), so its bottom padding is respected when
//         scrolled all the way down. The `flex justify-center` + `py-12.5`
//         moved to an inner wrapper with `min-h-full` so centering still works
//         without breaking the scroll padding.
//       */}
//       <main id="main-content" className="flex-1 overflow-y-auto">
//         <div className="min-h-full flex justify-center py-12.5">
//           <div className="w-[93%] flex flex-col gap-9">
//               <div className="w-full flex justify-between">
//                   <div className="flex gap-0.75 flex-col">
//                       <h1 className="text-[1.8rem] text-[#D1CFC0]">Welcome back, {firstName}</h1>
//                       <p className="text-[#AFAFAF] ">Here's what's happening with your account today</p>
//                   </div>

//                   <div className="flex gap-5">
//                       <input type="text" name="" className="w-full box-border py-2 px-3.75 h-fit text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal" placeholder="Search..."/>
//                       <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8.75 h-8.75 lucide lucide-bell-icon lucide-bell">
//                           <path d="M10.268 21a2 2 0 0 0 3.464 0"/>
//                           <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>
//                       </svg>
//                       <div className="h-11.5 w-17.75 border border-solid border-[#363636] rounded-[100%]"></div>
//                   </div>

//               </div>
//               <div className="w-full flex flex-col gap-4">
//                   <div className="flex justify-between">
//                       <div className="w-[49%] bg-[#222222] rounded-lg flex flex-col ">
//                         <span className="pt-3 pb-1 px-4 flex justify-between text-[#5f5f5f]">
//                           <h1 className="text-[14px] font-medium">Security Status</h1>
//                         </span>
//                         <span className="py-3 px-4 flex justify-between">
//                           <div className="flex gap-2 justify-center items-center">
//                             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#016630" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide w-4.25 h-4.25 lucide-scan-face-icon lucide-scan-face"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01"/><path d="M15 9h.01"/></svg>
//                             <p className="text-[14px] text-[#D1CFC0]">Profile Photo Upload</p>
//                           </div>
//                           <p className="text-[14px] text-green-800">Uploaded</p>
//                         </span>
//                         <span className="py-3 px-4 flex justify-between border-r-0 border-l-0 border-t-[.2px] border-b-[0.2px] border-solid border-[#2C2C2C]">
//                           <div className="flex gap-2 justify-center items-center">
//                             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#016630" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide w-4.25 h-4.25 lucide-mail-check-icon lucide-mail-check">
//                               <path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8"/>
//                               <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
//                               <path d="m16 19 2 2 4-4"/>
//                             </svg>
//                             <p className="text-[14px] text-[#D1CFC0]">Email Verification</p>
//                           </div>
//                           <p className="text-[14px] text-green-800">Verify</p>
//                         </span>
//                         <span className="py-3 px-4 flex justify-between">
//                           <div className="flex gap-2 justify-center items-center">
//                             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#016630" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide w-4.25 h-4.25 lucide-lock-keyhole-icon lucide-lock-keyhole">
//                             <circle cx="12" cy="16" r="1"/>
//                             <rect x="3" y="10" width="18" height="12" rx="2"/>
//                             <path d="M7 10V7a5 5 0 0 1 10 0v3"/>
//                             </svg>
//                             <p className="text-[14px] text-[#D1CFC0]">Password Strength</p>
//                           </div>
//                           <p className="text-[14px] text-green-800">Strong</p>
//                         </span>
//                       </div>
//                       <div className="w-[49%] bg-[#222222] rounded-lg flex flex-col ">
//                         <span className="pt-3 pb-1 px-4 flex justify-between text-[#5f5f5f]">
//                           <h1 className="text-[14px] font-medium">Recent Activity</h1>
//                         </span>
//                         <span className="py-3 px-4 flex justify-between text-[#D1CFC0]">
//                           <p className="text-[14px]">Successful login</p>
//                           <p className="text-[14px]">10:30pm</p>
//                         </span>
//                         <span className="py-3 px-4 flex justify-between text-[#D1CFC0] border-r-0 border-l-0 border-t-[.2px] border-b-[0.2px] border-solid border-[#2C2C2C]">
//                           <p className="text-[14px]">Password Change</p>
//                           <p className="text-[14px]">Yesterday</p>
//                         </span>
//                         <span className="py-3 px-4 flex justify-between text-[#D1CFC0]">
//                           <p className="text-[14px]">Profile updated</p>
//                           <p className="text-[14px]">May 18th, 2024</p>
//                         </span>
//                       </div>
//                   </div>
//                   <div className=" grid grid-cols-3 gap-4 w-full">
//                     <div className="py-23 rounded-2xl bg-[#222222]"></div>
//                     <div className="py-23 rounded-2xl bg-[#222222]"></div>
//                     <div className="py-23 rounded-2xl bg-[#222222]"></div>
//                     <div className="py-23 rounded-2xl bg-[#222222]"></div>
//                     <div className="py-23 rounded-2xl bg-[#222222]"></div>
//                     <div className="py-23 rounded-2xl bg-[#222222]"></div>
//                   </div>
//               </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }

// export default DashboardPage;









// import { useState, useEffect } from "react";
// import { Link } from "react-router-dom";

// const dashboardsvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/>
//     <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
//   </svg>
// );

// const profilesvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" fill="currentColor" className="w-4 h-4">
//     <path d="M240 192C240 147.8 275.8 112 320 112C364.2 112 400 147.8 400 192C400 236.2 364.2 272 320 272C275.8 272 240 236.2 240 192zM448 192C448 121.3 390.7 64 320 64C249.3 64 192 121.3 192 192C192 262.7 249.3 320 320 320C390.7 320 448 262.7 448 192zM144 544C144 473.3 201.3 416 272 416L368 416C438.7 416 496 473.3 496 544L496 552C496 565.3 506.7 576 520 576C533.3 576 544 565.3 544 552L544 544C544 446.8 465.2 368 368 368L272 368C174.8 368 96 446.8 96 544L96 552C96 565.3 106.7 576 120 576C133.3 576 144 565.3 144 552L144 544z"/>
//   </svg>
// );

// const analyticssvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M3 13a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"></path>
//     <path d="M15 9a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"></path>
//     <path d="M9 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"></path>
//     <path d="M4 20h14"></path>
//   </svg>
// );

// const connectsvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
//     <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
//   </svg>
// );

// const teamsvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"></path>
//     <path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"></path>
//     <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
//     <path d="M21 21v-2a4 4 0 0 0 -3 -3.85"></path>
//   </svg>
// );

// const securitysvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>
//     <path d="m9 12 2 2 4-4"/>
//   </svg>
// );

// const activitysvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" fill="currentColor" className="w-4 h-4">
//     <path d="M128 128C128 110.3 113.7 96 96 96C78.3 96 64 110.3 64 128L64 464C64 508.2 99.8 544 144 544L544 544C561.7 544 576 529.7 576 512C576 494.3 561.7 480 544 480L144 480C135.2 480 128 472.8 128 464L128 128zM534.6 214.6C547.1 202.1 547.1 181.8 534.6 169.3C522.1 156.8 501.8 156.8 489.3 169.3L384 274.7L326.6 217.4C314.1 204.9 293.8 204.9 281.3 217.4L185.3 313.4C172.8 325.9 172.8 346.2 185.3 358.7C197.8 371.2 218.1 371.2 230.6 358.7L304 285.3L361.4 342.7C373.9 355.2 394.2 355.2 406.7 342.7L534.7 214.7z"/>
//   </svg>
// );

// const deploymentsvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M12 13m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"></path>
//     <path d="M13.45 11.55l2.05 -2.05"></path>
//     <path d="M6.4 20a9 9 0 1 1 11.2 0z"></path>
//   </svg>
// );

// const moresvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M5 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"></path>
//     <path d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"></path>
//     <path d="M19 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"></path>
//   </svg>
// );

// const helpsvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"></path>
//     <path d="M12 17l0 .01"></path>
//     <path d="M12 13.5a1.5 1.5 0 0 1 1 -1.5a2.6 2.6 0 1 0 -3 -4"></path>
//   </svg>
// );

// const settingssvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z"></path>
//     <path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"></path>
//   </svg>
// );

// const searchsvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"></path>
//     <path d="M21 21l-6 -6"></path>
//   </svg>
// );

// const logoutsvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="m16 17 5-5-5-5"/>
//     <path d="M21 12H9"/>
//     <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
//   </svg>
// );

// const businesscardsvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5">
//     <rect x="2" y="5" width="20" height="14" rx="2"/>
//     <path d="M6 15h4"/>
//     <circle cx="8.5" cy="9.5" r="1.5"/>
//     <path d="M13 9h5"/>
//     <path d="M13 12h5"/>
//   </svg>
// );

// const menusvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5">
//     <path d="M3 2v7c0 1.1.9 2 2 2h0c1.1 0 2-.9 2-2V2"/>
//     <path d="M5 11v11"/>
//     <path d="M19 2c-1.7 0-3 2.5-3 5.5S17.3 13 19 13s3-.9 3-2"/>
//     <path d="M19 13v9"/>
//   </svg>
// );

// const collagesvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5">
//     <rect x="3" y="3" width="8" height="8" rx="1"/>
//     <rect x="13" y="3" width="8" height="8" rx="1"/>
//     <rect x="3" y="13" width="8" height="8" rx="1"/>
//     <rect x="13" y="13" width="8" height="8" rx="1"/>
//   </svg>
// );

// const resumesvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5">
//     <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
//     <path d="M14 2v6h6"/>
//     <path d="M9 13h6"/>
//     <path d="M9 17h6"/>
//   </svg>
// );

// function Sidebaritems({ svgcode, text, to, active = false }) {
//   return (
//     <Link
//       to={to}
//       className={
//         "flex gap-2.75 items-center py-1.75 px-2 text-[15px] font-normal leading-5 rounded-md transition-colors " +
//         (active
//           ? "bg-[#D1CFC0] text-[#171717]"
//           : "text-[#D1CFC0] hover:bg-[#404040]")
//       }
//     >
//       {svgcode}
//       {text}
//     </Link>
//   );
// }

// function TemplateCategoryCard({ svgcode, accent, title, subtitle, count, to, preview }) {
//   return (
//     <Link
//       to={to}
//       className="bg-[#222222] border border-solid border-[#2C2C2C] rounded-2xl p-4 flex flex-col gap-3 hover:bg-[#262626] transition-colors"
//     >
//       <div className="flex justify-between items-center">
//         <div
//           className="w-8 h-8 rounded-lg flex items-center justify-center"
//           style={{ background: accent + "22", color: accent }}
//         >
//           {svgcode}
//         </div>
//         <span className="text-[11px] text-[#AFAFAF] bg-[#2C2C2C] px-2.5 py-0.75 rounded-full">
//           {count} templates
//         </span>
//       </div>

//       <div className="h-24 bg-[#1a1a1a] rounded-lg relative overflow-hidden">
//         {preview}
//       </div>

//       <div>
//         <p className="text-[14px] font-medium text-[#D1CFC0] mb-0.5">{title}</p>
//         <p className="text-[12px] text-[#AFAFAF]">{subtitle}</p>
//       </div>
//     </Link>
//   );
// }

// function DashboardPage() {
//   const [firstName, setFirstName] = useState("");
//   const [lastName, setLastName] = useState("");
//   const [email, setEmail] = useState("");

//   useEffect(() => {
//     setFirstName(localStorage.getItem("userFirstName") || "");
//     setLastName(localStorage.getItem("userLastName") || "");
//     setEmail(localStorage.getItem("userEmail") || "");
//   }, []);

//   return (
//     <div className="flex h-screen overflow-hidden font-geist">
//       <aside className="w-67.5 shrink-0 flex flex-col border-r border-white/10">
//         {/* Logo */}
//         <div className="py-5 px-5.5 flex gap-1.5 items-center">
//           <Link to="/">
//             <h1 className="text-[15px] font-semibold text-[#D1CFC0]">DashUI</h1>
//           </Link>
//         </div>

//         {/* Nav */}
//         <nav id="sidebar-nav" className="flex-1 my-2.5 px-3.5 flex flex-col gap-6 overflow-y-auto">
//           <div className="w-full flex flex-col gap-1.75">
//             <Sidebaritems svgcode={dashboardsvg} text="Dashboard" to="/dashboard" active />
//             <Sidebaritems svgcode={profilesvg} text="Profile" to="/profile" />
//             <Sidebaritems svgcode={analyticssvg} text="Analytics" to="/analytics" />
//             <Sidebaritems svgcode={connectsvg} text="Connect" to="/connect" />
//             <Sidebaritems svgcode={teamsvg} text="Team" to="/team" />
//           </div>

//           <div className="w-full flex flex-col gap-1.5">
//             <p className="text-xs font-medium text-[#AFAFAF] px-2">Dashboard</p>
//             <Sidebaritems svgcode={securitysvg} text="Security" to="/security" />
//             <Sidebaritems svgcode={activitysvg} text="Activity" to="/activity" />
//             <Sidebaritems svgcode={deploymentsvg} text="Deployment" to="/deployment" />
//             <Sidebaritems svgcode={moresvg} text="More" to="/more" />
//           </div>

//           <div className="w-full flex flex-col gap-1.5">
//             <Sidebaritems svgcode={helpsvg} text="Get Help" to="/help" />
//             <Sidebaritems svgcode={settingssvg} text="Settings" to="/settings" />
//             <Sidebaritems svgcode={searchsvg} text="Search" to="/search" />
//           </div>

//           <Sidebaritems svgcode={logoutsvg} text="Log Out" to="/login" />
//         </nav>

//         {/* User footer */}
//         <div className="p-3.5 border-t border-white/10 flex gap-1.5 items-center">
//           <div className="w-6.75 h-6.75 border-[0.7px] border-solid border-[#AFAFAF] flex justify-center items-center rounded-full shrink-0">
//             {profilesvg}
//           </div>
//           <div className="flex flex-col gap-0.75">
//             <p className="text-[11px] font-semibold leading-tight text-[#D1CFC0]">{firstName} {lastName}</p>
//             <p className="font-normal text-[#AFAFAF] text-[11px] leading-tight">{email}</p>
//           </div>
//         </div>
//       </aside>

//       <main id="main-content" className="flex-1 overflow-y-auto">
//         <div className="min-h-full flex justify-center py-12.5">
//           <div className="w-[93%] flex flex-col gap-9">
//               <div className="w-full flex justify-between">
//                   <div className="flex gap-0.75 flex-col">
//                       <h1 className="text-[1.8rem] text-[#D1CFC0]">Welcome back, {firstName}</h1>
//                       <p className="text-[#AFAFAF] ">Here's what's happening with your account today</p>
//                   </div>

//                   <div className="flex gap-5">
//                       <input type="text" name="" className="w-full box-border py-2 px-3.75 h-fit text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal" placeholder="Search..."/>
//                       <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8.75 h-8.75 lucide lucide-bell-icon lucide-bell">
//                           <path d="M10.268 21a2 2 0 0 0 3.464 0"/>
//                           <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>
//                       </svg>
//                       <div className="h-11.5 w-17.75 border border-solid border-[#363636] rounded-[100%]"></div>
//                   </div>

//               </div>
//               <div className="w-full flex flex-col gap-4">
//                   <div className="flex justify-between">
//                       <div className="w-[49%] bg-[#222222] rounded-lg flex flex-col ">
//                         <span className="pt-3 pb-1 px-4 flex justify-between text-[#5f5f5f]">
//                           <h1 className="text-[14px] font-medium">Security Status</h1>
//                         </span>
//                         <span className="py-3 px-4 flex justify-between">
//                           <div className="flex gap-2 justify-center items-center">
//                             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#016630" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide w-4.25 h-4.25 lucide-scan-face-icon lucide-scan-face"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01"/><path d="M15 9h.01"/></svg>
//                             <p className="text-[14px] text-[#D1CFC0]">Profile Photo Upload</p>
//                           </div>
//                           <p className="text-[14px] text-green-800">Uploaded</p>
//                         </span>
//                         <span className="py-3 px-4 flex justify-between border-r-0 border-l-0 border-t-[.2px] border-b-[0.2px] border-solid border-[#2C2C2C]">
//                           <div className="flex gap-2 justify-center items-center">
//                             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#016630" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide w-4.25 h-4.25 lucide-mail-check-icon lucide-mail-check">
//                               <path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8"/>
//                               <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
//                               <path d="m16 19 2 2 4-4"/>
//                             </svg>
//                             <p className="text-[14px] text-[#D1CFC0]">Email Verification</p>
//                           </div>
//                           <p className="text-[14px] text-green-800">Verify</p>
//                         </span>
//                         <span className="py-3 px-4 flex justify-between">
//                           <div className="flex gap-2 justify-center items-center">
//                             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#016630" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide w-4.25 h-4.25 lucide-lock-keyhole-icon lucide-lock-keyhole">
//                             <circle cx="12" cy="16" r="1"/>
//                             <rect x="3" y="10" width="18" height="12" rx="2"/>
//                             <path d="M7 10V7a5 5 0 0 1 10 0v3"/>
//                             </svg>
//                             <p className="text-[14px] text-[#D1CFC0]">Password Strength</p>
//                           </div>
//                           <p className="text-[14px] text-green-800">Strong</p>
//                         </span>
//                       </div>
//                       <div className="w-[49%] bg-[#222222] rounded-lg flex flex-col ">
//                         <span className="pt-3 pb-1 px-4 flex justify-between text-[#5f5f5f]">
//                           <h1 className="text-[14px] font-medium">Recent Activity</h1>
//                         </span>
//                         <span className="py-3 px-4 flex justify-between text-[#D1CFC0]">
//                           <p className="text-[14px]">Successful login</p>
//                           <p className="text-[14px]">10:30pm</p>
//                         </span>
//                         <span className="py-3 px-4 flex justify-between text-[#D1CFC0] border-r-0 border-l-0 border-t-[.2px] border-b-[0.2px] border-solid border-[#2C2C2C]">
//                           <p className="text-[14px]">Password Change</p>
//                           <p className="text-[14px]">Yesterday</p>
//                         </span>
//                         <span className="py-3 px-4 flex justify-between text-[#D1CFC0]">
//                           <p className="text-[14px]">Profile updated</p>
//                           <p className="text-[14px]">May 18th, 2024</p>
//                         </span>
//                       </div>
//                   </div>

//                   <div className="grid grid-cols-3 gap-4 w-full">

//                     <TemplateCategoryCard
//                       svgcode={businesscardsvg}
//                       accent="#9b93f0"
//                       title="Business cards"
//                       subtitle="Ready-to-edit contact cards"
//                       count={12}
//                       to="/templates/business-cards"
//                       preview={
//                         <>
//                           <div className="absolute w-29 h-15.5 bg-[#222222] border border-[#333333] rounded-md" style={{ top: 12, left: 10, transform: "rotate(-6deg)" }} />
//                           <div className="absolute w-29 h-15.5 bg-[#222222] border border-[#333333] rounded-md flex items-center gap-1.5 pl-3" style={{ top: 16, left: 26, transform: "rotate(3deg)" }}>
//                             <div className="w-3 h-3 rounded-full" style={{ background: "#9b93f0" }} />
//                             <div className="w-11 h-1 rounded-full bg-[#AFAFAF]" />
//                           </div>
//                         </>
//                       }
//                     />

//                     <TemplateCategoryCard
//                       svgcode={menusvg}
//                       accent="#ef8f66"
//                       title="Menus"
//                       subtitle="Dish lists with price columns"
//                       count={8}
//                       to="/templates/menus"
//                       preview={
//                         <div className="px-4 py-3 h-full flex flex-col justify-center gap-2">
//                           <div className="w-14 h-1.5 bg-[#AFAFAF] rounded-full mx-auto mb-1" />
//                           {["w-10", "w-14", "w-8"].map((w, i) => (
//                             <div key={i} className="flex items-center gap-2">
//                               <div className={`h-1 ${w} bg-[#5f5f5f] rounded-full`} />
//                               <div className="flex-1 border-b border-dotted border-[#3a3a3a]" />
//                               <div className="h-1 w-3 bg-[#5f5f5f] rounded-full" />
//                             </div>
//                           ))}
//                         </div>
//                       }
//                     />

//                     <TemplateCategoryCard
//                       svgcode={collagesvg}
//                       accent="#4fcda0"
//                       title="Photo collages"
//                       subtitle="Scattered multi-photo layouts"
//                       count={15}
//                       to="/templates/photo-collages"
//                       preview={
//                         <>
//                           <div className="absolute w-8 h-8 bg-[#222222] border border-[#333333] rounded" style={{ top: 10, left: 14, transform: "rotate(-8deg)" }} />
//                           <div className="absolute w-8 h-8 bg-[#222222] border border-[#333333] rounded" style={{ top: 22, left: 42, transform: "rotate(5deg)" }} />
//                           <div className="absolute w-8 h-8 bg-[#222222] border border-[#333333] rounded" style={{ top: 8, left: 70, transform: "rotate(-3deg)" }} />
//                           <div className="absolute w-8 h-8 bg-[#222222] border border-[#333333] rounded" style={{ top: 24, left: 98, transform: "rotate(9deg)" }} />
//                         </>
//                       }
//                     />

//                     <TemplateCategoryCard
//                       svgcode={resumesvg}
//                       accent="#ec7ba3"
//                       title="Resumes and CVs"
//                       subtitle="Sidebar-and-content layouts"
//                       count={10}
//                       to="/templates/resumes"
//                       preview={
//                         <div className="flex h-full">
//                           <div className="w-[30%] flex flex-col items-center pt-2 gap-1.5" style={{ background: "#ec7ba333" }}>
//                             <div className="w-3.5 h-3.5 rounded-full bg-[#1a1a1a]" />
//                             <div className="w-4.5 h-0.75 rounded-full bg-[#1a1a1a]" />
//                           </div>
//                           <div className="flex-1 px-2 py-2 flex flex-col gap-1.5">
//                             <div className="w-11 h-1.5 bg-[#AFAFAF] rounded-full" />
//                             <div className="w-full h-0.75 bg-[#5f5f5f] rounded-full" />
//                             <div className="w-[90%] h-0.75 bg-[#5f5f5f] rounded-full" />
//                           </div>
//                         </div>
//                       }
//                     />

//                   </div>
//               </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }

// export default DashboardPage;





import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const dashboardsvg = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/>
    <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
  </svg>
);

const profilesvg = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" fill="currentColor" className="w-4 h-4">
    <path d="M240 192C240 147.8 275.8 112 320 112C364.2 112 400 147.8 400 192C400 236.2 364.2 272 320 272C275.8 272 240 236.2 240 192zM448 192C448 121.3 390.7 64 320 64C249.3 64 192 121.3 192 192C192 262.7 249.3 320 320 320C390.7 320 448 262.7 448 192zM144 544C144 473.3 201.3 416 272 416L368 416C438.7 416 496 473.3 496 544L496 552C496 565.3 506.7 576 520 576C533.3 576 544 565.3 544 552L544 544C544 446.8 465.2 368 368 368L272 368C174.8 368 96 446.8 96 544L96 552C96 565.3 106.7 576 120 576C133.3 576 144 565.3 144 552L144 544z"/>
  </svg>
);

// const analyticssvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M3 13a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"></path>
//     <path d="M15 9a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"></path>
//     <path d="M9 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1z"></path>
//     <path d="M4 20h14"></path>
//   </svg>
// );

// const connectsvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
//     <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
//   </svg>
// );

// const teamsvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//     <path d="M9 7m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"></path>
//     <path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2"></path>
//     <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
//     <path d="M21 21v-2a4 4 0 0 0 -3 -3.85"></path>
//   </svg>
// );

const securitysvg = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>
    <path d="m9 12 2 2 4-4"/>
  </svg>
);

const activitysvg = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" fill="currentColor" className="w-4 h-4">
    <path d="M128 128C128 110.3 113.7 96 96 96C78.3 96 64 110.3 64 128L64 464C64 508.2 99.8 544 144 544L544 544C561.7 544 576 529.7 576 512C576 494.3 561.7 480 544 480L144 480C135.2 480 128 472.8 128 464L128 128zM534.6 214.6C547.1 202.1 547.1 181.8 534.6 169.3C522.1 156.8 501.8 156.8 489.3 169.3L384 274.7L326.6 217.4C314.1 204.9 293.8 204.9 281.3 217.4L185.3 313.4C172.8 325.9 172.8 346.2 185.3 358.7C197.8 371.2 218.1 371.2 230.6 358.7L304 285.3L361.4 342.7C373.9 355.2 394.2 355.2 406.7 342.7L534.7 214.7z"/>
  </svg>
);

const deploymentsvg = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M12 13m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"></path>
    <path d="M13.45 11.55l2.05 -2.05"></path>
    <path d="M6.4 20a9 9 0 1 1 11.2 0z"></path>
  </svg>
);

const moresvg = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M5 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"></path>
    <path d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"></path>
    <path d="M19 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"></path>
  </svg>
);

const helpsvg = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"></path>
    <path d="M12 17l0 .01"></path>
    <path d="M12 13.5a1.5 1.5 0 0 1 1 -1.5a2.6 2.6 0 1 0 -3 -4"></path>
  </svg>
);

const settingssvg = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z"></path>
    <path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"></path>
  </svg>
);

const searchsvg = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"></path>
    <path d="M21 21l-6 -6"></path>
  </svg>
);

const logoutsvg = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="m16 17 5-5-5-5"/>
    <path d="M21 12H9"/>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
  </svg>
);

const businesscardsvg = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5">
    <rect x="2" y="5" width="20" height="14" rx="2"/>
    <path d="M6 15h4"/>
    <circle cx="8.5" cy="9.5" r="1.5"/>
    <path d="M13 9h5"/>
    <path d="M13 12h5"/>
  </svg>
);

const menusvg = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5">
    <path d="M3 2v7c0 1.1.9 2 2 2h0c1.1 0 2-.9 2-2V2"/>
    <path d="M5 11v11"/>
    <path d="M19 2c-1.7 0-3 2.5-3 5.5S17.3 13 19 13s3-.9 3-2"/>
    <path d="M19 13v9"/>
  </svg>
);

const collagesvg = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5">
    <rect x="3" y="3" width="8" height="8" rx="1"/>
    <rect x="13" y="3" width="8" height="8" rx="1"/>
    <rect x="3" y="13" width="8" height="8" rx="1"/>
    <rect x="13" y="13" width="8" height="8" rx="1"/>
  </svg>
);

const resumesvg = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <path d="M14 2v6h6"/>
    <path d="M9 13h6"/>
    <path d="M9 17h6"/>
  </svg>
);

const invitationsvg = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5">
    <rect x="3" y="4" width="18" height="16" rx="2"/>
    <path d="M3 7l9 6 9-6"/>
  </svg>
);

const certificatesvg = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4.5 h-4.5">
    <circle cx="12" cy="9" r="6"/>
    <path d="M9 14.5 7 21l5-3 5 3-2-6.5"/>
  </svg>
);

function Sidebaritems({ svgcode, text, to, active = false }) {
  return (
    <Link
      to={to}
      className={
        "flex gap-2.75 items-center py-1.75 px-2 text-[15px] font-normal leading-5 rounded-md transition-colors " +
        (active
          ? "bg-[#D1CFC0] text-[#171717]"
          : "text-[#D1CFC0] hover:bg-[#404040]")
      }
    >
      {svgcode}
      {text}
    </Link>
  );
}

function TemplateCategoryCard({ svgcode, accent, title, subtitle, count, to, preview }) {
  return (
    <Link
      to={to}
      className="bg-[#222222] border border-solid border-[#2C2C2C] rounded-2xl p-4 flex flex-col gap-3 hover:bg-[#262626] transition-colors"
    >
      <div className="flex justify-between items-center">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: accent + "22", color: accent }}
        >
          {svgcode}
        </div>
        <span className="text-[11px] text-[#AFAFAF] bg-[#2C2C2C] px-2.5 py-0.75 rounded-full">
          {count} templates
        </span>
      </div>

      <div className="h-24 bg-[#1a1a1a] rounded-lg relative overflow-hidden">
        {preview}
      </div>

      <div>
        <p className="text-[14px] font-medium text-[#D1CFC0] mb-0.5">{title}</p>
        <p className="text-[12px] text-[#AFAFAF]">{subtitle}</p>
      </div>
    </Link>
  );
}

function DashboardPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    setFirstName(localStorage.getItem("userFirstName") || "");
    setLastName(localStorage.getItem("userLastName") || "");
    setEmail(localStorage.getItem("userEmail") || "");
  }, []);

  return (
    <div className="flex h-screen overflow-hidden font-geist">
      <aside className="w-67.5 shrink-0 flex flex-col border-r border-white/10">
        {/* Logo */}
        <div className="py-5 px-5.5 flex gap-1.5 items-center">
          <Link to="/">
            <h1 className="text-[15px] font-semibold text-[#D1CFC0]">DashUI</h1>
          </Link>
        </div>

        {/* Nav */}
        <nav id="sidebar-nav" className="flex-1 my-2.5 px-3.5 flex flex-col gap-6 overflow-y-auto">
          <div className="w-full flex flex-col gap-1.75">
            <Sidebaritems svgcode={dashboardsvg} text="Dashboard" to="/dashboard" active />
            <Sidebaritems svgcode={profilesvg} text="Profile" to="/profile" />
            <Sidebaritems svgcode={activitysvg} text="Activity" to="/activity" />
            <Sidebaritems svgcode={moresvg} text="More" to="/more" />
            {/* <Sidebaritems svgcode={analyticssvg} text="Analytics" to="/analytics" /> */}
            {/* <Sidebaritems svgcode={connectsvg} text="Connect" to="/connect" /> */}
            {/* <Sidebaritems svgcode={teamsvg} text="Team" to="/team" /> */}
          </div>

          <div className="w-full flex flex-col gap-1.5">
            {/* <p className="text-xs font-medium text-[#AFAFAF] px-2">Dashboard</p> */}
            <Sidebaritems svgcode={securitysvg} text="Security" to="/security" />
            <Sidebaritems svgcode={deploymentsvg} text="Deployment" to="/deployment" />
          </div>

          <div className="w-full flex flex-col gap-1.5">
            <Sidebaritems svgcode={helpsvg} text="Get Help" to="/help" />
            <Sidebaritems svgcode={settingssvg} text="Settings" to="/settings" />
            <Sidebaritems svgcode={searchsvg} text="Search" to="/search" />
          </div>

          <Sidebaritems svgcode={logoutsvg} text="Log Out" to="/login" />
        </nav>

        {/* User footer */}
        <div className="p-3.5 border-t border-white/10 flex gap-1.5 items-center">
          <div className="w-6.75 h-6.75 border-[0.7px] border-solid border-[#AFAFAF] flex justify-center items-center rounded-full shrink-0">
            {profilesvg}
          </div>
          <div className="flex flex-col gap-0.75">
            <p className="text-[11px] font-semibold leading-tight text-[#D1CFC0]">{firstName} {lastName}</p>
            <p className="font-normal text-[#AFAFAF] text-[11px] leading-tight">{email}</p>
          </div>
        </div>
      </aside>

      <main id="main-content" className="flex-1 overflow-y-auto">
        <div className="min-h-full flex justify-center py-12.5">
          <div className="w-[93%] flex flex-col gap-9">
              <div className="w-full flex justify-between">
                  <div className="flex gap-0.75 flex-col">
                      <h1 className="text-[1.8rem] text-[#D1CFC0]">Welcome back, {firstName}</h1>
                      <p className="text-[#AFAFAF] ">Here's what's happening with your account today</p>
                  </div>

                  <div className="flex gap-5">
                      <input type="text" name="" className="w-full box-border py-2 px-3.75 h-fit text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal" placeholder="Search..."/>
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8.75 h-8.75 lucide lucide-bell-icon lucide-bell">
                          <path d="M10.268 21a2 2 0 0 0 3.464 0"/>
                          <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>
                      </svg>
                      <div className="h-11.5 w-17.75 border border-solid border-[#363636] rounded-[100%]"></div>
                  </div>

              </div>
              <div className="w-full flex flex-col gap-4">
                  <div className="flex justify-between">
                      <div className="w-[49%] bg-[#222222] rounded-lg flex flex-col ">
                        <span className="pt-3 pb-1 px-4 flex justify-between text-[#5f5f5f]">
                          <h1 className="text-[14px] font-medium">Security Status</h1>
                        </span>
                        <span className="py-3 px-4 flex justify-between">
                          <div className="flex gap-2 justify-center items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#016630" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide w-4.25 h-4.25 lucide-scan-face-icon lucide-scan-face"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01"/><path d="M15 9h.01"/></svg>
                            <p className="text-[14px] text-[#D1CFC0]">Profile Photo Upload</p>
                          </div>
                          <p className="text-[14px] text-green-800">Uploaded</p>
                        </span>
                        <span className="py-3 px-4 flex justify-between border-r-0 border-l-0 border-t-[.2px] border-b-[0.2px] border-solid border-[#2C2C2C]">
                          <div className="flex gap-2 justify-center items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#016630" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide w-4.25 h-4.25 lucide-mail-check-icon lucide-mail-check">
                              <path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8"/>
                              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                              <path d="m16 19 2 2 4-4"/>
                            </svg>
                            <p className="text-[14px] text-[#D1CFC0]">Email Verification</p>
                          </div>
                          <p className="text-[14px] text-green-800">Verify</p>
                        </span>
                        <span className="py-3 px-4 flex justify-between">
                          <div className="flex gap-2 justify-center items-center">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#016630" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide w-4.25 h-4.25 lucide-lock-keyhole-icon lucide-lock-keyhole">
                            <circle cx="12" cy="16" r="1"/>
                            <rect x="3" y="10" width="18" height="12" rx="2"/>
                            <path d="M7 10V7a5 5 0 0 1 10 0v3"/>
                            </svg>
                            <p className="text-[14px] text-[#D1CFC0]">Password Strength</p>
                          </div>
                          <p className="text-[14px] text-green-800">Strong</p>
                        </span>
                      </div>
                      <div className="w-[49%] bg-[#222222] rounded-lg flex flex-col ">
                        <span className="pt-3 pb-1 px-4 flex justify-between text-[#5f5f5f]">
                          <h1 className="text-[14px] font-medium">Recent Activity</h1>
                        </span>
                        <span className="py-3 px-4 flex justify-between text-[#D1CFC0]">
                          <p className="text-[14px]">Successful login</p>
                          <p className="text-[14px]">10:30pm</p>
                        </span>
                        <span className="py-3 px-4 flex justify-between text-[#D1CFC0] border-r-0 border-l-0 border-t-[.2px] border-b-[0.2px] border-solid border-[#2C2C2C]">
                          <p className="text-[14px]">Password Change</p>
                          <p className="text-[14px]">Yesterday</p>
                        </span>
                        <span className="py-3 px-4 flex justify-between text-[#D1CFC0]">
                          <p className="text-[14px]">Profile updated</p>
                          <p className="text-[14px]">May 18th, 2024</p>
                        </span>
                      </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 w-full">

                    <TemplateCategoryCard
                      svgcode={businesscardsvg}
                      accent="#9b93f0"
                      title="Business cards"
                      subtitle="Ready-to-edit contact cards"
                      count={12}
                      to="/templates/business-cards"
                      preview={
                        <>
                          <div className="absolute w-29 h-15.5 bg-[#222222] border border-[#333333] rounded-md" style={{ top: 12, left: 10, transform: "rotate(-6deg)" }} />
                          <div className="absolute w-29 h-15.5 bg-[#222222] border border-[#333333] rounded-md flex items-center gap-1.5 pl-3" style={{ top: 16, left: 26, transform: "rotate(3deg)" }}>
                            <div className="w-3 h-3 rounded-full" style={{ background: "#9b93f0" }} />
                            <div className="w-11 h-1 rounded-full bg-[#AFAFAF]" />
                          </div>
                        </>
                      }
                    />

                    <TemplateCategoryCard
                      svgcode={menusvg}
                      accent="#ef8f66"
                      title="Menus"
                      subtitle="Dish lists with price columns"
                      count={8}
                      to="/templates/menus"
                      preview={
                        <div className="px-4 py-3 h-full flex flex-col justify-center gap-2">
                          <div className="w-14 h-1.5 bg-[#AFAFAF] rounded-full mx-auto mb-1" />
                          {["w-10", "w-14", "w-8"].map((w, i) => (
                            <div key={i} className="flex items-center gap-2">
                              <div className={`h-1 ${w} bg-[#5f5f5f] rounded-full`} />
                              <div className="flex-1 border-b border-dotted border-[#3a3a3a]" />
                              <div className="h-1 w-3 bg-[#5f5f5f] rounded-full" />
                            </div>
                          ))}
                        </div>
                      }
                    />

                    <TemplateCategoryCard
                      svgcode={collagesvg}
                      accent="#4fcda0"
                      title="Photo collages"
                      subtitle="Scattered multi-photo layouts"
                      count={15}
                      to="/templates/photo-collages"
                      preview={
                        <>
                          <div className="absolute w-8 h-8 bg-[#222222] border border-[#333333] rounded" style={{ top: 10, left: 14, transform: "rotate(-8deg)" }} />
                          <div className="absolute w-8 h-8 bg-[#222222] border border-[#333333] rounded" style={{ top: 22, left: 42, transform: "rotate(5deg)" }} />
                          <div className="absolute w-8 h-8 bg-[#222222] border border-[#333333] rounded" style={{ top: 8, left: 70, transform: "rotate(-3deg)" }} />
                          <div className="absolute w-8 h-8 bg-[#222222] border border-[#333333] rounded" style={{ top: 24, left: 98, transform: "rotate(9deg)" }} />
                        </>
                      }
                    />

                    <TemplateCategoryCard
                      svgcode={resumesvg}
                      accent="#ec7ba3"
                      title="Resumes and CVs"
                      subtitle="Sidebar-and-content layouts"
                      count={10}
                      to="/templates/resumes"
                      preview={
                        <div className="flex h-full">
                          <div className="w-[30%] flex flex-col items-center pt-2 gap-1.5" style={{ background: "#ec7ba333" }}>
                            <div className="w-3.5 h-3.5 rounded-full bg-[#1a1a1a]" />
                            <div className="w-4.5 h-0.75 rounded-full bg-[#1a1a1a]" />
                          </div>
                          <div className="flex-1 px-2 py-2 flex flex-col gap-1.5">
                            <div className="w-11 h-1.5 bg-[#AFAFAF] rounded-full" />
                            <div className="w-full h-0.75 bg-[#5f5f5f] rounded-full" />
                            <div className="w-[90%] h-0.75 bg-[#5f5f5f] rounded-full" />
                          </div>
                        </div>
                      }
                    />

                    <TemplateCategoryCard
                      svgcode={invitationsvg}
                      accent="#5b9bd5"
                      title="Invitations"
                      subtitle="Envelope-style event cards"
                      count={9}
                      to="/templates/invitations"
                      preview={
                        <div className="h-full flex flex-col items-center justify-center gap-1.5">
                          <div className="w-3 h-3 rounded-full" style={{ background: "#5b9bd5" }} />
                          <div className="w-16 h-1.5 bg-[#AFAFAF] rounded-full" />
                          <div className="w-10 h-1 bg-[#5f5f5f] rounded-full" />
                        </div>
                      }
                    />

                    <TemplateCategoryCard
                      svgcode={certificatesvg}
                      accent="#d4af61"
                      title="Certificates"
                      subtitle="Ornate borders with a seal"
                      count={7}
                      to="/templates/certificates"
                      preview={
                        <div className="h-full m-2 border rounded-sm flex flex-col items-center justify-center gap-1.5" style={{ borderColor: "#d4af6155" }}>
                          <div className="w-4 h-4 rounded-full border-2" style={{ borderColor: "#d4af61" }} />
                          <div className="w-14 h-1 bg-[#AFAFAF] rounded-full" />
                        </div>
                      }
                    />

                  </div>
              </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default DashboardPage;