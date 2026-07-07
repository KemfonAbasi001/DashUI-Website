// import { useState, useEffect } from "react";
// import { Link, Outlet, useLocation } from "react-router-dom";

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

// function Sidebaritems({ svgcode, text, to }) {
//   const location = useLocation();
//   const active = location.pathname === to;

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

// function DashboardLayout() {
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
//             <Sidebaritems svgcode={dashboardsvg} text="Dashboard" to="/dashboard" />
//             <Sidebaritems svgcode={profilesvg} text="Profile" to="/dashboard/profile" />
//             <Sidebaritems svgcode={activitysvg} text="Activity" to="/dashboard/activity" />
//             <Sidebaritems svgcode={moresvg} text="More" to="/dashboard/more" />
//           </div>

//           <div className="w-full flex flex-col gap-1.5">
//             <Sidebaritems svgcode={securitysvg} text="Security" to="/dashboard/security" />
//             <Sidebaritems svgcode={deploymentsvg} text="Deployment" to="/dashboard/deployment" />
//           </div>

//           <div className="w-full flex flex-col gap-1.5">
//             <Sidebaritems svgcode={helpsvg} text="Get Help" to="/dashboard/help" />
//             <Sidebaritems svgcode={settingssvg} text="Settings" to="/dashboard/settings" />
//             <Sidebaritems svgcode={searchsvg} text="Search" to="/dashboard/search" />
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
//         <Outlet />
//       </main>
//     </div>
//   );
// }

// export default DashboardLayout;













import { useState, useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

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

const chevronsvg = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 ml-auto transition-transform duration-200">
    <path d="m6 9 6 6 6-6"/>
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

// The template categories that live inside the "More" dropdown.
// Add/remove entries here and both the dropdown and its routes stay in sync.
const templateLinks = [
  { text: "Business Cards", to: "/dashboard/templates/business-cards" },
  { text: "Menus", to: "/dashboard/templates/menus" },
  { text: "Photo Collages", to: "/dashboard/templates/photo-collages" },
  { text: "Resumes and CVs", to: "/dashboard/templates/resumes" },
  { text: "Invitations", to: "/dashboard/templates/invitations" },
  { text: "Certificates", to: "/dashboard/templates/certificates" },
];

function Sidebaritems({ svgcode, text, to }) {
  const location = useLocation();
  const active = location.pathname === to;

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

// "More" nav item that expands into the list of template categories
// instead of navigating anywhere itself.
function MoreDropdown() {
  const location = useLocation();

  // Auto-expand if the current route is one of the template pages,
  // so refreshing on e.g. /dashboard/templates/menus keeps it open.
  const isChildActive = templateLinks.some((link) => link.to === location.pathname);
  const [open, setOpen] = useState(isChildActive);

  useEffect(() => {
    if (isChildActive) setOpen(true);
  }, [isChildActive]);

  return (
    <div className="w-full flex flex-col gap-0.5">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={
          "flex gap-2.75 items-center py-1.75 px-2 text-[15px] font-normal leading-5 rounded-md transition-colors w-full text-left " +
          (isChildActive && !open
            ? "bg-[#D1CFC0] text-[#171717]"
            : "text-[#D1CFC0] hover:bg-[#404040]")
        }
      >
        {moresvg}
        More
        <span style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }} className="ml-auto flex">
          {chevronsvg}
        </span>
      </button>

      {open && (
        <div className="flex flex-col gap-0.5 pl-6 mt-0.5">
          {templateLinks.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={
                  "py-1.5 px-2 text-[13.5px] font-normal leading-5 rounded-md transition-colors " +
                  (active
                    ? "bg-[#D1CFC0] text-[#171717]"
                    : "text-[#AFAFAF] hover:bg-[#404040] hover:text-[#D1CFC0]")
                }
              >
                {link.text}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

function DashboardLayout() {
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
            <Sidebaritems svgcode={dashboardsvg} text="Dashboard" to="/dashboard" />
            <Sidebaritems svgcode={profilesvg} text="Profile" to="/dashboard/profile" />
            <Sidebaritems svgcode={activitysvg} text="Activity" to="/dashboard/activity" />
            <MoreDropdown />
          </div>

          <div className="w-full flex flex-col gap-1.5">
            <Sidebaritems svgcode={securitysvg} text="Security" to="/dashboard/security" />
            <Sidebaritems svgcode={deploymentsvg} text="Deployment" to="/dashboard/deployment" />
          </div>

          <div className="w-full flex flex-col gap-1.5">
            <Sidebaritems svgcode={helpsvg} text="Get Help" to="/dashboard/help" />
            <Sidebaritems svgcode={settingssvg} text="Settings" to="/dashboard/settings" />
            <Sidebaritems svgcode={searchsvg} text="Search" to="/dashboard/search" />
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
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;








// import { useState, useEffect } from "react";
// import { Link, Outlet, useLocation } from "react-router-dom";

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

// const chevronsvg = (
//   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 ml-auto transition-transform duration-200">
//     <path d="m6 9 6 6 6-6"/>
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

// // The template categories that live inside the "More" dropdown.
// // Add/remove entries here and both the dropdown and its routes stay in sync.
// const templateLinks = [
//   { text: "Business Cards", to: "/dashboard/templates/business-cards" },
//   { text: "Menus", to: "/dashboard/templates/menus" },
//   { text: "Photo Collages", to: "/dashboard/templates/photo-collages" },
//   { text: "Resumes and CVs", to: "/dashboard/templates/resumes" },
//   { text: "Invitations", to: "/dashboard/templates/invitations" },
//   { text: "Certificates", to: "/dashboard/templates/certificates" },
// ];

// function Sidebaritems({ svgcode, text, to }) {
//   const location = useLocation();
//   const active = location.pathname === to;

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

// // "More" nav item that expands into the list of template categories
// // instead of navigating anywhere itself. Deliberately styled differently
// // from the other nav items: no bg-fill on hover/active, just a left
// // accent border to mark it as open/active — it's a toggle, not a link.
// function MoreDropdown() {
//   const location = useLocation();

//   // Auto-expand if the current route is one of the template pages,
//   // so refreshing on e.g. /dashboard/templates/menus keeps it open.
//   const isChildActive = templateLinks.some((link) => link.to === location.pathname);
//   const [open, setOpen] = useState(isChildActive);

//   useEffect(() => {
//     if (isChildActive) setOpen(true);
//   }, [isChildActive]);

//   const moreIsActive = open || isChildActive;

//   return (
//     <div className="w-full flex flex-col gap-0.5">
//       <button
//         type="button"
//         onClick={() => setOpen((prev) => !prev)}
//         className={
//           "flex gap-2.5 items-center py-1.75 pr-2 text-[15px] font-normal leading-5 transition-colors w-full text-left border-l-2 " +
//           (moreIsActive
//             ? "border-white text-white pl-2.25"
//             : "border-transparent text-[#D1CFC0] hover:text-white pl-2.25")
//         }
//       >
//         {moresvg}
//         More
//         <span style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }} className="ml-auto flex transition-transform">
//           {chevronsvg}
//         </span>
//       </button>

//       {open && (
//         <div className="flex flex-col gap-0.5 pl-6 mt-0.5">
//           {templateLinks.map((link) => {
//             const active = location.pathname === link.to;
//             return (
//               <Link
//                 key={link.to}
//                 to={link.to}
//                 className={
//                   "py-1.5 pr-2 text-[13.5px] font-normal leading-5 transition-colors border-l-2 " +
//                   (active
//                     ? "border-white text-white pl-2.25"
//                     : "border-transparent text-[#AFAFAF] hover:text-[#D1CFC0] pl-2.25")
//                 }
//               >
//                 {link.text}
//               </Link>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// }

// function DashboardLayout() {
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
//             <Sidebaritems svgcode={dashboardsvg} text="Dashboard" to="/dashboard" />
//             <Sidebaritems svgcode={profilesvg} text="Profile" to="/dashboard/profile" />
//             <Sidebaritems svgcode={activitysvg} text="Activity" to="/dashboard/activity" />
//             <MoreDropdown />
//           </div>

//           <div className="w-full flex flex-col gap-1.5">
//             <Sidebaritems svgcode={securitysvg} text="Security" to="/dashboard/security" />
//             <Sidebaritems svgcode={deploymentsvg} text="Deployment" to="/dashboard/deployment" />
//           </div>

//           <div className="w-full flex flex-col gap-1.5">
//             <Sidebaritems svgcode={helpsvg} text="Get Help" to="/dashboard/help" />
//             <Sidebaritems svgcode={settingssvg} text="Settings" to="/dashboard/settings" />
//             <Sidebaritems svgcode={searchsvg} text="Search" to="/dashboard/search" />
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
//         <Outlet />
//       </main>
//     </div>
//   );
// }

// export default DashboardLayout;