// import { useState } from 'react'
// import { Link } from "react-router-dom";
// import Navbar from '../components/navbar.jsx'

// import photo from '../assets/bg-photo.png'

// function LandingPage() {
//   return (
//     <>
//     <Navbar />
//     <section className="pt-40 flex justify-center flex-col items-center gap-2 text-center">
//         <div className="flex gap-7 text-white">
//             <h1 className="text-[57px] leading-17 font-medium text-[#D9CFC2]">Browse.</h1>
//             <h1 className="text-[57px] leading-17 font-medium text-[#686661]">Build.</h1>
//             <h1 className="text-[57px] leading-17 font-medium text-[#D9CFC2]">Own.</h1>
//         </div>
//         <p className="text-[17px] leading-7 font-normal text-[#D9CFC2] max-w-200">Your identity, built faster. Browse ready-made templates for everyday tools, personalize every detail to match you, and own the result — free to start, no credit card required.</p>
//         <div className="flex gap-5 justify-center items-center mt-3">
//           <Link to="/register" className="flex gap justify-center items-center text-[14px] py-2 px-7 rounded-lg leading-5 font-medium text-[#2C2C2C] bg-[#D1CFC0]">Register</Link>
//           <Link to="/login" className="flex gap justify-center items-center text-[.8rem] py-2 px-7 rounded-lg leading-5 font-medium text-[#D1CFC0] border-[.3px] border-solid border-[#D1CFC0]">Login</Link>
//         </div>
//         <div className="w-[80%] mt-20">
//           <img src={photo} alt="" />
//         </div>
//     </section>

//     <section className="w-full pt-50 flex justify-center">
//       <div className="w-[85%] flex justify-center items-center flex-col gap-12">
//         <div className="w-full text-center flex flex-col gap-4">
//           <h1 className="text-[48px] font-medium leading-12 text-[#D1CFC0]">Design Less. Launch More.</h1>
//           <p className="text-[16px] leading-[24px] font-normal max-w-[60%] self-center text-[#8E8A83]">Explore thoughtfully designed templates built with modern technologies, refined aesthetics, and production-ready code—so you can focus on building your product, not redesigning the basics.</p>
//         </div>
//         <div className="w-full gap-6 flex flex-col">
//           <div className="flex justify-between">
//             <div className="w-[32%] py-25 bg-[#222222] rounded-lg"></div>
//             <div className="w-[32%] py-25 bg-[#222222] rounded-lg"></div>
//             <div className="w-[32%] py-25 bg-[#222222] rounded-lg"></div>
//           </div>
//           <div className="flex justify-between">
//             <div className="w-[49%]  bg-[#222222] py-25 rounded-lg"></div>
//             <div className="w-[49%]  bg-[#222222] py-25 rounded-lg"></div>
//           </div>
//         </div>
//       </div>
//     </section>
    
//     <section className="w-full pt-50 pb-30 flex justify-center">
//       <div className="w-[85%] flex justify-center items-center flex-col gap-12">
//         <div className="w-full text-center flex flex-col gap-4">
//           <h1 className="text-[48px] font-medium leading-14 text-[#D1CFC0]">Build Without Starting<br/> From Scratch</h1>
//           <p className="text-[16px] leading-[24px] font-normal max-w-[60%] self-center text-[#8E8A83]">Beautifully designed, fully responsive templates built with clean code, scalable architecture, and a focus on user experience.</p>
//         </div>
//         <div className="flex justify-between gap-1 w-full py-10">
//           <div className="w-[25%] rounded-lg flex gap-2 flex-col">
//             <h2 className="text-[16px] leading-5 font-medium text-[#D1CFC0]">Create Your Account</h2>
//             <p className="text-[14px] leading-5 font-normal text-[#8E8A83]">Sign up in minutes with a simple onboarding process and secure verification.</p>
//           </div>
//           <div className="w-[25%] rounded-lg flex gap-2 flex-col">
//             <h2 className="text-[16px] leading-5 font-medium text-[#D1CFC0]">Create Your Account</h2>
//             <p className="text-[14px] leading-5 font-normal text-[#8E8A83]">Sign up in minutes with a simple onboarding process and secure verification.</p>
//           </div>
//           <div className="w-[25%] rounded-lg flex gap-2 flex-col">
//             <h2 className="text-[16px] leading-5 font-medium text-[#D1CFC0]">Create Your Account</h2>
//             <p className="text-[14px] leading-5 font-normal text-[#8E8A83]">Sign up in minutes with a simple onboarding process and secure verification.</p>
//           </div>
//           <div className="w-[25%] rounded-lg flex gap-2 flex-col">
//             <h2 className="text-[16px] leading-5 font-medium text-[#D1CFC0]">Create Your Account</h2>
//             <p className="text-[14px] leading-5 font-normal text-[#8E8A83]">Sign up in minutes with a simple onboarding process and secure verification.</p>
//           </div>
//         </div>
//       </div>
//     </section>
//     </>
//   )
// }

// export default LandingPage





// import { useState } from 'react'
// import { Link } from "react-router-dom";
// import Navbar from '../components/navbar.jsx'

// import photo from '../assets/desktop-view.png'
// import mobile from '../assets/view-mobilej.png'

// function LandingPage() {
//   return (
//     <>
//     <Navbar />
//     <section className="pt-40 flex justify-center flex-col items-center gap-2 text-center">
//         <div className="flex gap-7 text-white">
//             <h1 className="text-[57px] leading-17 font-medium text-[#D9CFC2]">Browse.</h1>
//             <h1 className="text-[57px] leading-17 font-medium text-[#686661]">Build.</h1>
//             <h1 className="text-[57px] leading-17 font-medium text-[#D9CFC2]">Own.</h1>
//         </div>
//         <p className="text-[17px] leading-7 font-normal text-[#D9CFC2] max-w-200">Your identity, built faster. Browse ready-made templates for everyday tools, personalize every detail to match you, and own the result — free to start, no credit card required.</p>
//         <div className="flex gap-5 justify-center items-center mt-3">
//           <Link to="/register" className="flex gap justify-center items-center text-[14px] py-2 px-7 rounded-lg leading-5 font-medium text-[#2C2C2C] bg-[#D1CFC0]">Register</Link>
//           <Link to="/login" className="flex gap justify-center items-center text-[.8rem] py-2 px-7 rounded-lg leading-5 font-medium text-[#D1CFC0] border-[.3px] border-solid border-[#D1CFC0]">Login</Link>
//         </div>
//         <div className="w-[80%] mt-20 relative">
//           <img src={photo} alt="" className="w-full" />
//           <div className="absolute inset-0 bg-gradient-to-b from-transparent from-60% to-[#141414] pointer-events-none"></div>
//         </div>
//     </section>

//     <section className="w-full pt-50 flex justify-center">
//       <div className="w-[85%] flex justify-center items-center flex-col gap-12">
//         <div className="w-full text-center flex flex-col gap-4">
//           <h1 className="text-[48px] font-medium leading-12 text-[#D1CFC0]">Design Less. Launch More.</h1>
//           <p className="text-[16px] leading-[24px] font-normal max-w-[60%] self-center text-[#8E8A83]">Explore thoughtfully designed templates built with modern technologies, refined aesthetics, and production-ready code—so you can focus on building your product, not redesigning the basics.</p>
//         </div>
//         <div className="w-full gap-6 flex flex-col">
//           <div className="flex justify-between">
//             <div className="w-[32%] py-25 bg-[#222222] rounded-lg"></div>
//             <div className="w-[32%] py-25 bg-[#222222] rounded-lg"></div>
//             <div className="w-[32%] py-25 bg-[#222222] rounded-lg"></div>
//           </div>
//           <div className="flex justify-between">
//             <div className="w-[49%]  bg-[#222222] py-25 rounded-lg"></div>
//             <div className="w-[49%]  bg-[#222222] py-25 rounded-lg"></div>
//           </div>
//         </div>
//       </div>
//     </section>
    
//     <section className="w-full pt-50 pb-30 flex justify-center">
//       <div className="w-[85%] flex justify-center items-center flex-col gap-12">
//         <div className="w-full text-center flex flex-col gap-4">
//           <h1 className="text-[48px] font-medium leading-14 text-[#D1CFC0]">Build Without Starting<br/> From Scratch</h1>
//           <p className="text-[16px] leading-[24px] font-normal max-w-[60%] self-center text-[#8E8A83]">Beautifully designed, fully responsive templates built with clean code, scalable architecture, and a focus on user experience.</p>
//         </div>
//         <div className="flex justify-between flex-row-reverse">
//           <img src={mobile} alt="" className="w-[35%]" />

//           <div className="grid grid-cols-2 gap-12 w-[60%] self-center">
//             <div className="flex gap-2 flex-col bw-full">
//               <h2 className="text-[16px] leading-5 font-medium text-[#D1CFC0]">Create Your Account</h2>
//               <p className="text-[14px] leading-5 font-normal text-[#8E8A83]">Sign up in seconds to unlock premium templates, manage your downloads, and access future updates.</p>
//             </div>
//             <div className="flex gap-2 flex-col w-full">
//               <h2 className="text-[16px] leading-5 font-medium text-[#D1CFC0]">Browse Templates</h2>
//               <p className="text-[14px] leading-5 font-normal text-[#8E8A83]">Explore a growing collection of professionally designed templates for your needs.</p>
//             </div>
//             <div className="flex gap-2 flex-col w-full">
//               <h2 className="text-[16px] leading-5 font-medium text-[#D1CFC0]">Customize Your Template</h2>
//               <p className="text-[14px] leading-5 font-normal text-[#8E8A83]">Easily tailor colors, and content to match your brand and project requirements.</p>
//             </div>
//             <div className="flex gap-2 flex-col w-full">
//               <h2 className="text-[16px] leading-5 font-medium text-[#D1CFC0]">Download & Launch</h2>
//               <p className="text-[14px] leading-5 font-normal text-[#8E8A83]">Download your customized template instantly and launch with confidence.</p>
//             </div>
//           </div>
//         </div>

        
//       </div>
//     </section>

//     <section className="w-full pt-50 pb-30 flex justify-center">
//       <div className="w-[85%] flex justify-center items-center flex-col gap-12">

//       </div>
//     </section>

//     </>
    
//   )
// }

// export default LandingPage







import { useState } from 'react'
import { Link } from "react-router-dom";
import Navbar from '../components/navbar.jsx'


import photo from '../assets/desktop-view.png'
import mobile from '../assets/view-mobilej.png'
import FooterPage from '../components/footer.jsx';

const faqs = [
  {
    question: "Do I need to know how to code?",
    answer: "No. Every template is ready to use out of the box — customize colors and content without touching a build tool.",
  },
  {
    question: "Is it really free to start?",
    answer: "Yes, no credit card required. You can browse and launch templates on the free plan before upgrading.",
  },
  {
    question: "Can I customize the templates?",
    answer: "Every template is built with clean, editable code so you can change colors, images, and content to match your brand.",
  },
  {
    question: "What happens after I download?",
    answer: "You get the full design, ready to share with business partners or friends, and free to customize however you like, no recurring template fees.",
  },
];

function LandingPage() {
  const [openIndex, setOpenIndex] = useState(0);

  function toggleFaq(index) {
    setOpenIndex(openIndex === index ? -1 : index);
  }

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
        <div className="w-[80%] mt-20 relative">
          <img src={photo} alt="" className="w-full" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent from-60% to-[#141414] pointer-events-none"></div>
        </div>
    </section>

    <section className="w-full pt-50 flex justify-center">
      <div className="w-[85%] flex justify-center items-center flex-col gap-12">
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
      <div className="w-[85%] flex justify-center items-center flex-col gap-12">
        <div className="w-full text-center flex flex-col gap-4">
          <h1 className="text-[48px] font-medium leading-14 text-[#D1CFC0]">Build Without Starting<br/> From Scratch</h1>
          <p className="text-[16px] leading-[24px] font-normal max-w-[60%] self-center text-[#8E8A83]">Beautifully designed, fully responsive templates built with clean code, scalable architecture, and a focus on user experience.</p>
        </div>
        <div className="flex justify-between flex-row-reverse">
          <img src={mobile} alt="" className="w-[35%]" />

          <div className="grid grid-cols-2 gap-12 w-[60%] self-center">
            <div className="flex gap-2 flex-col bw-full">
              <h2 className="text-[16px] leading-5 font-medium text-[#D1CFC0]">Create Your Account</h2>
              <p className="text-[14px] leading-5 font-normal text-[#8E8A83]">Sign up in seconds to unlock premium templates, manage your downloads, and access future updates.</p>
            </div>
            <div className="flex gap-2 flex-col w-full">
              <h2 className="text-[16px] leading-5 font-medium text-[#D1CFC0]">Browse Templates</h2>
              <p className="text-[14px] leading-5 font-normal text-[#8E8A83]">Explore a growing collection of professionally designed templates for your needs.</p>
            </div>
            <div className="flex gap-2 flex-col w-full">
              <h2 className="text-[16px] leading-5 font-medium text-[#D1CFC0]">Customize Your Template</h2>
              <p className="text-[14px] leading-5 font-normal text-[#8E8A83]">Easily tailor colors, and content to match your brand and project requirements.</p>
            </div>
            <div className="flex gap-2 flex-col w-full">
              <h2 className="text-[16px] leading-5 font-medium text-[#D1CFC0]">Download & Launch</h2>
              <p className="text-[14px] leading-5 font-normal text-[#8E8A83]">Download your customized template instantly and launch with confidence.</p>
            </div>
          </div>
        </div>

        
      </div>
    </section>

    <section className="w-full pt-10 pb-20 flex justify-center">
      <div className="w-[60%] py-13 flex flex-col gap-4 justify-center items-center text-center border-x-0 border-y border-solid border-[#333333]">
        <p className="text-[16px] leading-6.25 font-normal text-[#8E8A83]">"DashUI is a game changer. <br/>It let me build my <span className='font-medium text-[#D1CFC0]'>profile card in minutes.</span>"</p>
        <div className="flex gap-3 justify-center items-center">
          <div className="h-12.5 w-12.5 rounded-full border border-solid border-[#333333]"></div>
          <div className="flex flex-col items-start ">
            <p className="text-[14px] font-medium text-[#D1CFC0]">Jonah, KemfonAbasi</p>
            <p className="text-[15px] font-normal text-[#8E8A83]">Founder, DashUI</p>
          </div>
        </div>
      </div>
    </section>

    <section className="w-full py-30 flex justify-center">
      <div className="w-[85%] flex justify-between flex-row gap-10">
        <div className="w-[35%] flex flex-col self-start gap-4">
          <h1 className="text-[48px] font-medium leading-14 text-[#D1CFC0]">Frequently Asked Questions</h1>
          <p className="text-[16px] leading-6 font-normal text-[#8E8A83]">Everything you need to know before you get started.</p>
        </div>

        <div className="w-[55%] rounded-lg overflow-hidden">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={index !== faqs.length - 1 ? "border-b border-[#333333]" : ""}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="text-[16px] leading-5 font-medium text-[#D1CFC0]">{faq.question}</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={
                      "shrink-0 text-[#D1CFC0] transition-transform duration-200 " +
                      (isOpen ? "rotate-180" : "")
                    }
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                <div
                  className={
                    "grid transition-all duration-200 ease-in-out " +
                    (isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")
                  }
                >
                  <div className="overflow-hidden">
                    <p className=" pb-5 text-[14px] leading-5 font-normal text-[#8E8A83]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>

    <section className="w-full pb-20 flex justify-center">
      <div className="w-[60%] py-13 flex flex-col gap-1 justify-center items-center text-center">
        <h2 className="text-[23px] text-[#D1CFC0]">Start building your dream website</h2>
        <p className="text-[16px] leading-6.25 font-normal text-[#8E8A83]">Let Motion Agent handle the boring parts of building your<br/> website. You can focus on the fun parts.</p>
        <div className="flex gap-5 justify-center items-center mt-3">
          <Link to="/register" className="flex gap justify-center items-center text-[14px] py-2 px-7 rounded-lg leading-5 font-medium text-[#2C2C2C] bg-[#D1CFC0]">Start building</Link>
          <Link to="/login" className="flex gap justify-center items-center text-[.8rem] py-2 px-7 rounded-lg leading-5 font-medium text-[#D1CFC0] border-[.3px] border-solid border-[#D1CFC0]">
            Learn More
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right ml-1 h-4 w-4">
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </Link>
        </div>
      </div>
    </section>

    <FooterPage/>
    </>
    
  )
}

export default LandingPage