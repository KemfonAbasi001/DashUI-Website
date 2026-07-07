import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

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

function DashboardHome() {
  const [firstName, setFirstName] = useState("");

  useEffect(() => {
    setFirstName(localStorage.getItem("userFirstName") || "");
  }, []);

  return (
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
              to="/dashboard/templates/business-cards"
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
              to="/dashboard/templates/menus"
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
              to="/dashboard/templates/photo-collages"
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
              to="/dashboard/templates/resumes"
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
              to="/dashboard/templates/invitations"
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
              to="/dashboard/templates/certificates"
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
  );
}

export default DashboardHome;