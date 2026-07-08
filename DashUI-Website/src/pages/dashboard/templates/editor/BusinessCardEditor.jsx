

// import { useParams, Link } from "react-router-dom";

// import BusinessOne from '../../../assets/imageNine.png'
// import BusinessTwo from '../../../assets/imageTen.png'
// import BusinessThree from '../../../assets/imageEleven.png'
// import BusinessFour from '../../../assets/imageTwelve.png'
// import BusinessFive from '../../../assets/imageThirteen.png'
// import BusinessSix from '../../../assets/imageForteen.png'
// import BusinessSeven from '../../../assets/imageFifteen.png'
// import BusinessEight from '../../../assets/imageSixteen.png'

// // Shared "back" link + page shell every collage layout sits inside.
// function EditorShell({ children }) {
//   return (
//     <div className="min-h-full flex justify-center py-9.5">
//       <div className="w-[93%] flex flex-col gap-4">
//         <Link to="/dashboard/templates/business-cards">
//           <p className="text-[14px] font-normal text-[#D1CFC0] flex items-center gap-2">
//             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-move-left-icon lucide-move-left h-4 w-4">
//               <path d="M6 8L2 12L6 16"/>
//               <path d="M2 12H22"/>
//             </svg>
//             Back to Business Card
//           </p>
//         </Link>
//         {children}
//       </div>
//     </div>
//   );
// }

// // Layout for "collage-one": three-photo asymmetric split
// // (imageThree big on top, imageTwo + imageFour/imageOne stacked below).
// function BusinessOneLayout() {
//   return (
//     <div className="bg-lime-800 h-130 flex justify-between">
//       <div className="bg-orange-200 w-[45%] h-full"></div>
//       <div className="bg-black w-[53%] h-full p-3 flex items-center justify-center [container-type:size]">
//         <div className="bg-[chocolate] aspect-[7/4] w-[min(100cqw,175cqh)] h-auto flex flex-col gap-1.25">

//         </div>
//       </div>
//     </div>
//   );
// }

// // Layout for "collage-three": even 2x2 grid
// // (imageFive, imageSix, imageSeven, imageEight).
// // function BusinessTwoLayout() {
// //   return (
// //     <div className="h-130 flex justify-between">
// //       <div className="w-[50%] h-full"></div>
// //       <div className="w-[53%] bg-amber-50 h-full p-3 flex items-center justify-center [container-type:size]">
// //         <div className="aspect-[2/3] w-[min(100cqw,66.667cqh)] h-auto grid grid-cols-2 gap-1.25">
// //           <div>
// //             <img src={imageFive} alt="" className="w-full h-full block object-cover" />
// //           </div>
// //           <div>
// //             <img src={imageSix} alt="" className="w-full h-full block object-cover object-right" />
// //           </div>
// //           <div>
// //             <img src={imageSeven} alt="" className="w-full h-full block object-cover" />
// //           </div>
// //           <div>
// //             <img src={imageEight} alt="" className="w-full h-full block object-cover" />
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // Map each collage's URL slug to the layout component that should render.
// // Add a new key + component here for every future collage template.
// const collageLayouts = {
//   "collage-one": CollageOneLayout,
//   "collage-three": CollageThreeLayout,
// };

// function PhotoCollageEditor() {
//   const { templateId } = useParams(); // "collage-one", "collage-two", etc.
//   const Layout = collageLayouts[templateId];

//   if (!Layout) {
//     return (
//       <EditorShell>
//         <h1 className="text-[1.8rem] text-[#D1CFC0]">Template not found</h1>
//         <p className="text-[#AFAFAF]">"{templateId}" doesn't match any photo collage template yet.</p>
//       </EditorShell>
//     );
//   }

//   return (
//     <EditorShell>
//       <Layout />
//     </EditorShell>
//   );
// }

// export default PhotoCollageEditor;








// import { useParams, Link } from "react-router-dom";

// import BusinessOne from '../../../../assets/imageNine-img.jpg'


// // import BusinessTwo from '../../../../assets/imageTen.png'
// // import BusinessThree from '../../../../assets/imageEleven.png'
// // import BusinessFour from '../../../../assets/imageTwelve.png'
// // import BusinessFive from '../../../../assets/imageThirteen.png'
// // import BusinessSix from '../../../../assets/imageForteen.png'
// // import BusinessSeven from '../../../../assets/imageFifteen.png'
// // import BusinessEight from '../../../../assets/imageSixteen.png'

// // Shared "back" link + page shell every business card layout sits inside.
// function EditorShell({ children }) {
//   return (
//     <div className="min-h-full flex justify-center py-9.5">
//       <div className="w-[93%] flex flex-col gap-4">
//         <Link to="/dashboard/templates/business-cards">
//           <p className="text-[14px] font-normal text-[#D1CFC0] flex items-center gap-2">
//             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-move-left-icon lucide-move-left h-4 w-4">
//               <path d="M6 8L2 12L6 16"/>
//               <path d="M2 12H22"/>
//             </svg>
//             Back to Business Card
//           </p>
//         </Link>
//         {children}
//       </div>
//     </div>
//   );
// }

// // Layout for "business-one"
// function BusinessOneLayout() {
//   return (
//     <div className="h-150 flex justify-between">

//       <div className="w-[50%] h-full flex flex-col pl-6 gap-4">
//         <p className="text-[15px] font-geist text-[#D1CFC0] self-center">Fill to see preview</p>
//         <label for="name" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Name</label>
//         <input type="text" id="name" placeholder="Sacha Dubois" className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"/>

//         <label for="Occupation" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Occupation</label>
//         <input type="text" id="Occupation" placeholder="PORTRAIT PHOTOGRAPHER" className="tracking-[2px] w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"/>

//         <label for="message" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Mobile</label>
//         <input type="number" id="mobile" placeholder="+123-456-7890" className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"/>
      
//         <label for="message" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Address</label>
//         <input type="text" id="address" placeholder="123 Anywhere St., Any City, ST 12345" className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"/>

//         <label for="message" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Email</label>
//         <input type="email" id="email" placeholder="hello@reallygreatsite.com" className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"/>

//         <label for="message" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Website Link</label>
//         <input type="email" id="email" placeholder="www.reallygreatsite.com" className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"/>
//       </div>

//       <div className="w-[53%] h-full px-3 flex items-center justify-center @container-size gap-6 flex-col">
//         <div className="bg-black text-[#aaaaaa] relative aspect-7/4 w-[min(100cqw,175cqh)] h-auto box-border overflow-hidden">
//             <img
//                 src={BusinessOne}
//                 alt=""
//                 className="absolute top-0 -left-12.5 h-full w-auto max-w-none block"
//             />

//             <div className="absolute inset-0 bg-black/45 z-5"></div>

//             <div className="flex flex-col gap-2 text-center w-[90%] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
//                 <h1 className="font-alex text-[48px] leading-8.75 font-500 text-[#aaaaaa]">Sacha Dubois</h1>
//                 <p className="font-mont text-[12px] leading-3.25 text-[#aaaaaa] tracking-[2px]">PORTRAIT PHOTOGRAPHER</p>
//             </div>
//         </div>

//         <div className="bg-black text-[#aaaaaa] py-8 items-center aspect-7/4 w-[min(100cqw,175cqh)] h-auto flex flex-col justify-between box-border">
//             <div className="flex flex-col gap-2 text-center">
//                 <h1 className="font-alex text-[48px] leading-8.75 font-500">Sacha Dubois</h1>
//                 <p className="font-mont text-[12px] leading-3.25 tracking-[2px]">PORTRAIT PHOTOGRAPHER</p>
//             </div>
//             <div className="font-mont text-center text-[14px]  flex flex-col gap-4">
//                 <div className="">
//                     <p className="">Mobile: +123-456-7890</p>
//                     <p className="">Address: 123 Anywhere St., Any City, ST 12345</p>
//                 </div>
//                 <div className="">
//                     <p className="">Email: hello@reallygreatsite.com</p>
//                     <p className="">Website: www.reallygreatsite.com</p>
//                 </div>
//             </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// // Add one of these per business card design as you build them, e.g.:
// // function BusinessTwoLayout() {
// //   return (
// //     <div className="bg-lime-800 h-130 flex justify-between">
// //       <div className="bg-orange-200 w-[45%] h-full"></div>
// //       <div className="bg-black w-[53%] h-full p-3 flex items-center justify-center [container-type:size]">
// //         <div className="bg-[chocolate] aspect-[7/4] w-[min(100cqw,175cqh)] h-auto flex flex-col gap-1.25">
// //           <img src={BusinessTwo} alt="" className="w-full h-full object-cover block" />
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // Map each business card's URL slug to the layout component that should render.
// // Add a new key + component here for every new business card template.
// const businessCardLayouts = {
//   "business-one": BusinessOneLayout,
//   // "business-two": BusinessTwoLayout,
// };

// function BusinessCardEditor() {
//   const { templateId } = useParams(); // "business-one", "business-two", etc.
//   const Layout = businessCardLayouts[templateId];

//   if (!Layout) {
//     return (
//       <EditorShell>
//         <h1 className="text-[1.8rem] text-[#D1CFC0]">Template not found</h1>
//         <p className="text-[#AFAFAF]">"{templateId}" doesn't match any business card template yet.</p>
//       </EditorShell>
//     );
//   }

//   return (
//     <EditorShell>
//       <Layout />
//     </EditorShell>
//   );
// }

// export default BusinessCardEditor;
















// import { useState } from "react";
// import { useParams, Link } from "react-router-dom";

// import BusinessOne from '../../../../assets/imageNine-img.jpg'

// // import BusinessTwo from '../../../../assets/imageTen.png'
// // import BusinessThree from '../../../../assets/imageEleven.png'
// // import BusinessFour from '../../../../assets/imageTwelve.png'
// // import BusinessFive from '../../../../assets/imageThirteen.png'
// // import BusinessSix from '../../../../assets/imageForteen.png'
// // import BusinessSeven from '../../../../assets/imageFifteen.png'
// // import BusinessEight from '../../../../assets/imageSixteen.png'

// // Shared "back" link + page shell every business card layout sits inside.
// function EditorShell({ children }) {
//   return (
//     <div className="min-h-full flex justify-center py-9.5">
//       <div className="w-[93%] flex flex-col gap-4">
//         <Link to="/dashboard/templates/business-cards">
//           <p className="text-[14px] font-normal text-[#D1CFC0] flex items-center gap-2">
//             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-move-left-icon lucide-move-left h-4 w-4">
//               <path d="M6 8L2 12L6 16"/>
//               <path d="M2 12H22"/>
//             </svg>
//             Back to Business Card
//           </p>
//         </Link>
//         {children}
//       </div>
//     </div>
//   );
// }

// // Default placeholder values shown in the preview cards before the user types anything.
// const placeholders = {
//   name: "Sacha Dubois",
//   occupation: "PORTRAIT PHOTOGRAPHER",
//   mobile: "+123-456-7890",
//   address: "123 Anywhere St., Any City, ST 12345",
//   email: "hello@reallygreatsite.com",
//   website: "www.reallygreatsite.com",
// };

// // Returns the live value if the user typed something, otherwise the placeholder —
// // same behavior as updatePreview() in the vanilla JS version.
// function displayValue(value) {
//   return value.trim().length > 0 ? value : "";
// }

// // Layout for "business-one"
// function BusinessOneLayout() {
//   const [form, setForm] = useState({
//     name: "",
//     occupation: "",
//     mobile: "",
//     address: "",
//     email: "",
//     website: "",
//   });

//   const handleChange = (field) => (e) => {
//     setForm((prev) => ({ ...prev, [field]: e.target.value }));
//   };

//   // Whatever the preview should actually render: the typed value if present,
//   // otherwise the placeholder text (styled slightly muted, same idea as the
//   // .placeholder class in the HTML version).
//   const name = displayValue(form.name) || placeholders.name;
//   const occupation = displayValue(form.occupation) || placeholders.occupation;
//   const mobile = displayValue(form.mobile) || placeholders.mobile;
//   const address = displayValue(form.address) || placeholders.address;
//   const email = displayValue(form.email) || placeholders.email;
//   const website = displayValue(form.website) || placeholders.website;

//   // True once the user has typed anything real for that field —
//   // used to swap between "muted placeholder" and "solid live text" styling.
//   const isLive = {
//     name: displayValue(form.name).length > 0,
//     occupation: displayValue(form.occupation).length > 0,
//     mobile: displayValue(form.mobile).length > 0,
//     address: displayValue(form.address).length > 0,
//     email: displayValue(form.email).length > 0,
//     website: displayValue(form.website).length > 0,
//   };

//   return (
//     <div className="h-150 flex justify-between">

//       <div className="w-[50%] h-full flex flex-col pl-6 gap-4">
//         <p className="text-[15px] font-geist text-[#D1CFC0] self-center">Fill to see preview</p>

//         <label htmlFor="name" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Name</label>
//         <input
//           type="text"
//           id="name"
//           placeholder="Sacha Dubois"
//           value={form.name}
//           onChange={handleChange("name")}
//           className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"
//         />

//         <label htmlFor="occupation" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Occupation</label>
//         <input
//           type="text"
//           id="occupation"
//           placeholder="PORTRAIT PHOTOGRAPHER"
//           value={form.occupation}
//           onChange={handleChange("occupation")}
//           className="tracking-[2px] w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"
//         />

//         <label htmlFor="mobile" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Mobile</label>
//         <input
//           type="text"
//           id="mobile"
//           placeholder="+123-456-7890"
//           value={form.mobile}
//           onChange={handleChange("mobile")}
//           className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"
//         />

//         <label htmlFor="address" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Address</label>
//         <input
//           type="text"
//           id="address"
//           placeholder="123 Anywhere St., Any City, ST 12345"
//           value={form.address}
//           onChange={handleChange("address")}
//           className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"
//         />

//         <label htmlFor="email" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Email</label>
//         <input
//           type="email"
//           id="email"
//           placeholder="hello@reallygreatsite.com"
//           value={form.email}
//           onChange={handleChange("email")}
//           className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"
//         />

//         <label htmlFor="website" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Website Link</label>
//         <input
//           type="text"
//           id="website"
//           placeholder="www.reallygreatsite.com"
//           value={form.website}
//           onChange={handleChange("website")}
//           className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"
//         />
//       </div>

//       <div className="w-[53%] h-full px-3 flex items-center justify-center @container-size gap-6 flex-col">

//         {/* Preview card 1: photo card */}
//         <div className="bg-black text-[#aaaaaa] relative aspect-7/4 w-[min(100cqw,175cqh)] h-auto box-border overflow-hidden">
//             <img
//                 src={BusinessOne}
//                 alt=""
//                 className="absolute top-0 -left-12.5 h-full w-auto max-w-none block"
//             />

//             <div className="absolute inset-0 bg-black/45 z-5"></div>

//             <div className="flex flex-col gap-2 text-center w-[90%] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
//                 <h1 className={"font-alex text-[48px] max-w-80% overflow-hidden leading-11 font-500 " + (isLive.name ? "text-[#aaaaaa]" : "text-[#aaaaaa]")}>
//                   {name}
//                 </h1>
//                 <p className={"font-mont text-[12px] w-80% overflow-hidden leading-3.25 tracking-[2px] uppercase " + (isLive.occupation ? "text-[#aaaaaa]" : "text-[#aaaaaa]")}>
//                   {occupation}
//                 </p>
//             </div>
//         </div>

//         {/* Preview card 2: plain text card */}
//         <div className="bg-black text-[#aaaaaa] py-8 items-center aspect-7/4 w-[min(100cqw,175cqh)] h-auto flex flex-col justify-between box-border">
//             <div className="flex flex-col gap-2 text-center w-[90%]">
//                 <h1 className={"font-alex w-full overflow-hidden text-[48px] leading-11 font-500 " + (isLive.name ? "text-[#aaaaaa]" : "text-[#aaaaaa]")}>
//                   {name}
//                 </h1>
//                 <p className={"font-mont text-[12px] overflow-hidden uppercase tracking-[2px] leading-3.25" + (isLive.occupation ? "text-[#aaaaaa]" : "text-[#aaaaaa]")}>
//                   {occupation}
//                 </p>
//             </div>
//             <div className="font-mont text-center text-[14px] flex flex-col gap-4 w-[90%]">
//                 <div className={isLive.mobile || isLive.address ? "" : " text-[#888]"}>
//                     <p>
//                         Mobile:{" "}
//                         <span className="inline-block max-w-[85%] overflow-hidden whitespace-nowrap align-bottom">
//                             {mobile}
//                         </span>
//                     </p>
                    
//                     {/* <p className="">Mobile: <span className="max-w-[70%] overflow-hidden bg-lime-400">{mobile}</span></p> */}
//                     {/* <p className="overflow-hidden">Address: {address}</p> */}
//                     <p>
//                         Address:{" "}
//                         <span className="inline-block max-w-[80%] overflow-hidden whitespace-nowrap align-bottom">
//                         {address}
//                         </span>
//                     </p>
//                 </div>
//                 <div className={isLive.email || isLive.website ? "" : " text-[#888]"}>
//                     <p>
//                         Email:{" "}
//                         <span className="inline-block max-w-[85%] overflow-hidden whitespace-nowrap align-bottom">
//                         {email}
//                         </span>
//                     </p>
//                     <p>
//                         Website:{" "}
//                         <span className="inline-block max-w-[80%] overflow-hidden whitespace-nowrap align-bottom">
//                         {website}
//                         </span>
//                     </p>
//                 </div>
//             </div>
//         </div>

//       </div>
//     </div>
//   );
// }

// // Add one of these per business card design as you build them, e.g.:
// // function BusinessTwoLayout() {
// //   return (
// //     <div className="bg-lime-800 h-130 flex justify-between">
// //       <div className="bg-orange-200 w-[45%] h-full"></div>
// //       <div className="bg-black w-[53%] h-full p-3 flex items-center justify-center [container-type:size]">
// //         <div className="bg-[chocolate] aspect-[7/4] w-[min(100cqw,175cqh)] h-auto flex flex-col gap-1.25">
// //           <img src={BusinessTwo} alt="" className="w-full h-full object-cover block" />
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // Map each business card's URL slug to the layout component that should render.
// // Add a new key + component here for every new business card template.
// const businessCardLayouts = {
//   "business-one": BusinessOneLayout,
//   // "business-two": BusinessTwoLayout,
// };

// function BusinessCardEditor() {
//   const { templateId } = useParams(); // "business-one", "business-two", etc.
//   const Layout = businessCardLayouts[templateId];

//   if (!Layout) {
//     return (
//       <EditorShell>
//         <h1 className="text-[1.8rem] text-[#D1CFC0]">Template not found</h1>
//         <p className="text-[#AFAFAF]">"{templateId}" doesn't match any business card template yet.</p>
//       </EditorShell>
//     );
//   }

//   return (
//     <EditorShell>
//       <Layout />
//     </EditorShell>
//   );
// }

// export default BusinessCardEditor;

















import { useState, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { toPng } from "html-to-image";

import BusinessOne from '../../../../assets/imageNine-img.jpg'

import BusinessTwo from '../../../../assets/imageTen.png'
import BusinessThree from '../../../../assets/imageEleven.png'
import BusinessFour from '../../../../assets/imageTwelve.png'
import BusinessFive from '../../../../assets/imageThirteen.png'
import BusinessSix from '../../../../assets/imageForteen.png'
import BusinessSeven from '../../../../assets/imageFifteen.png'
import BusinessEight from '../../../../assets/imageSixteen.png'

// Shared "back" link + page shell every business card layout sits inside.
function EditorShell({ children }) {
  return (
    <div className="min-h-full flex justify-center py-9.5">
      <div className="w-[93%] flex flex-col gap-4">
        <Link to="/dashboard/templates/business-cards">
          <p className="text-[14px] font-normal text-[#D1CFC0] flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-move-left-icon lucide-move-left h-4 w-4">
              <path d="M6 8L2 12L6 16"/>
              <path d="M2 12H22"/>
            </svg>
            Back to Business Card
          </p>
        </Link>
        {children}
      </div>
    </div>
  );
}

// Default placeholder values shown in the preview cards before the user types anything.
const placeholders = {
  name: "Sacha Dubois",
  occupation: "PORTRAIT PHOTOGRAPHER",
  mobile: "+123-456-7890",
  address: "123 Anywhere St., Any City, ST 12345",
  email: "hello@reallygreatsite.com",
  website: "www.reallygreatsite.com",
};

// Returns the live value if the user typed something, otherwise the placeholder —
// same behavior as updatePreview() in the vanilla JS version.
function displayValue(value) {
  return value.trim().length > 0 ? value : "";
}

// Turns a card DOM node into a downloaded PNG file.
async function downloadCard(ref, fileName) {
  if (!ref.current) return;

  try {
    const dataUrl = await toPng(ref.current, {
      pixelRatio: 3, // export at 3x for crisp print/zoom quality
      cacheBust: true,
    });

    const link = document.createElement("a");
    link.download = fileName;
    link.href = dataUrl;
    link.click();
  } catch (err) {
    console.error("Failed to download card:", err);
  }
}

// Small reusable download button, placed under each preview card.
function DownloadButton({ onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="px-4 py-1.5 rounded-lg bg-[#D1CFC0] text-black text-[13px] font-medium hover:opacity-90 transition"
    >
      {label}
    </button>
  );
}

// Layout for "business-one"
function BusinessOneLayout() {
  const [form, setForm] = useState({
    name: "",
    occupation: "",
    mobile: "",
    address: "",
    email: "",
    website: "",
  });

  const cardOneRef = useRef(null);
  const cardTwoRef = useRef(null);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  // Whatever the preview should actually render: the typed value if present,
  // otherwise the placeholder text (styled slightly muted, same idea as the
  // .placeholder class in the HTML version).
  const name = displayValue(form.name) || placeholders.name;
  const occupation = displayValue(form.occupation) || placeholders.occupation;
  const mobile = displayValue(form.mobile) || placeholders.mobile;
  const address = displayValue(form.address) || placeholders.address;
  const email = displayValue(form.email) || placeholders.email;
  const website = displayValue(form.website) || placeholders.website;

  // True once the user has typed anything real for that field —
  // used to swap between "muted placeholder" and "solid live text" styling.
  const isLive = {
    name: displayValue(form.name).length > 0,
    occupation: displayValue(form.occupation).length > 0,
    mobile: displayValue(form.mobile).length > 0,
    address: displayValue(form.address).length > 0,
    email: displayValue(form.email).length > 0,
    website: displayValue(form.website).length > 0,
  };

  return (
    <div className="h-150 flex justify-between">

      <div className="w-[50%] h-full flex flex-col pl-6 gap-4">
        <p className="text-[15px] font-geist text-[#D1CFC0] self-center">Fill to see preview</p>

        <label htmlFor="name" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Name</label>
        <input
          type="text"
          id="name"
          placeholder="Sacha Dubois"
          value={form.name}
          onChange={handleChange("name")}
          className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"
        />

        <label htmlFor="occupation" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Occupation</label>
        <input
          type="text"
          id="occupation"
          placeholder="PORTRAIT PHOTOGRAPHER"
          value={form.occupation}
          onChange={handleChange("occupation")}
          className="tracking-[2px] w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"
        />

        <label htmlFor="mobile" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Mobile</label>
        <input
          type="text"
          id="mobile"
          placeholder="+123-456-7890"
          value={form.mobile}
          onChange={handleChange("mobile")}
          className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"
        />

        <label htmlFor="address" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Address</label>
        <input
          type="text"
          id="address"
          placeholder="123 Anywhere St., Any City, ST 12345"
          value={form.address}
          onChange={handleChange("address")}
          className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"
        />

        <label htmlFor="email" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Email</label>
        <input
          type="email"
          id="email"
          placeholder="hello@reallygreatsite.com"
          value={form.email}
          onChange={handleChange("email")}
          className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"
        />

        <label htmlFor="website" className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]'>Website Link</label>
        <input
          type="text"
          id="website"
          placeholder="www.reallygreatsite.com"
          value={form.website}
          onChange={handleChange("website")}
          className="w-[85%] box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal"
        />
      </div>

      <div className="w-[53%] h-full px-3 flex items-center justify-center @container-size gap-6 flex-col">

        {/* Preview card 1: photo card */}
        <div className="flex flex-col items-center gap-2">
          <div
            ref={cardOneRef}
            className="bg-black text-[#aaaaaa] relative aspect-7/4 w-[min(100cqw,175cqh)] h-auto box-border overflow-hidden"
          >
              <img
                  src={BusinessOne}
                  alt=""
                  className="absolute top-0 -left-12.5 h-full w-auto max-w-none block"
              />

              <div className="absolute inset-0 bg-black/45 z-5"></div>

              <div className="flex flex-col gap-2 text-center w-[90%] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                  <h1 className={"font-alex text-[45px] max-w-80% overflow-hidden leading-12 font-500 " + (isLive.name ? "text-[#aaaaaa]" : "text-[#aaaaaa]")}>
                    {name}
                  </h1>
                  <p className={"font-mont text-[12px] w-80% overflow-hidden leading-3.25 tracking-[2px] uppercase " + (isLive.occupation ? "text-[#aaaaaa]" : "text-[#aaaaaa]")}>
                    {occupation}
                  </p>
              </div>
          </div>
          <DownloadButton
            onClick={() => downloadCard(cardOneRef, "business-card-photo.png")}
            label="Download Card 1"
          />
        </div>

        {/* Preview card 2: plain text card */}
        <div className="flex flex-col items-center gap-2">
          <div
            ref={cardTwoRef}
            className="bg-black text-[#aaaaaa] py-7 items-center aspect-7/4 w-[min(100cqw,175cqh)] h-auto flex flex-col justify-between box-border"
          >
              <div className="flex flex-col text-center w-[90%] ">
                  <h1 className={"font-alex w-full overflow-hidden text-[43px] m-0 leading-[53px] font-500 " + (isLive.name ? "text-[#aaaaaa]" : "text-[#aaaaaa]")}>
                    {name}
                  </h1>
                  <p className={"font-mont text-[12px] overflow-hidden uppercase tracking-[2px] " + (isLive.occupation ? "text-[#aaaaaa]" : "text-[#aaaaaa]")}>
                    {occupation}
                  </p>
              </div>

              <div className="font-mont text-center text-[13px] flex flex-col gap-3 w-[90%] ">
                  <div className={isLive.mobile || isLive.address ? "" : " text-[#888]"}>
                      <p>
                          Mobile:{" "}
                          <span className="inline-block max-w-[85%] overflow-hidden whitespace-nowrap align-bottom">
                              {mobile}
                          </span>
                      </p>
                      <p>
                          Address:{" "}
                          <span className="inline-block max-w-[80%] overflow-hidden whitespace-nowrap align-bottom">
                          {address}
                          </span>
                      </p>
                  </div>
                  <div className={isLive.email || isLive.website ? "" : " text-[#888]"}>
                      <p>
                          Email:{" "}
                          <span className="inline-block max-w-[85%] overflow-hidden whitespace-nowrap align-bottom">
                          {email}
                          </span>
                      </p>
                      <p>
                          Website:{" "}
                          <span className="inline-block max-w-[80%] overflow-hidden whitespace-nowrap align-bottom">
                          {website}
                          </span>
                      </p>
                  </div>
              </div>
          </div>
          <DownloadButton
            onClick={() => downloadCard(cardTwoRef, "business-card-text.png")}
            label="Download Card 2"
          />
        </div>

      </div>
    </div>
  );
}

// Add one of these per business card design as you build them, e.g.:
function BusinessTwoLayout() {
  return (
    <div className="bg-lime-800 h-130 flex justify-between">
      <div className="bg-orange-200 w-[45%] h-full"></div>
      <div className="bg-black w-[53%] h-full p-3 flex items-center justify-center [container-type:size]">
        <div className="bg-[chocolate] aspect-[7/4] w-[min(100cqw,175cqh)] h-auto flex flex-col gap-1.25">
          <img src={BusinessTwo} alt="" className="w-full h-full object-cover block" />
        </div>
      </div>
    </div>
  );
}


function BusinessThreeLayout() {
  return (
    <div className="h-130 flex justify-between">
      <div className="w-[45%] h-full"></div>
      <div className=" w-[53%] h-full p-3 flex items-center justify-center [container-type:size]">
        <div className="bg-black aspect-[7/4] w-[min(100cqw,175cqh)] h-auto flex">
          <div className="w-[53%] h-full overflow-hidden">
            <h1 className="font-Basker font-bold text-[18rem] text-[#545454] relative bottom-40 -left-5">A</h1>
          </div>
          <div className="w-[47%] h-full pr-5 pb-5 text-white text-right flex flex-col justify-end gap-4">
            <div className="">
                <h1 className="font-Basker font-semibold text-[1.2rem]">Aaron Loeb</h1>
                <p className="font-Franklin font-normal text-[1rem]">Founder</p>
            </div>
            <div className="text-[.9rem] font-normal font-Franklin">
                <p className="">+123-456-7890</p>
                <p className="">123 Anywhere St., Any City</p>
                <p className="">hello@reallygreatsite.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BusinessFourLayout() {
  return (
    <div className="bg-lime-800 h-130 flex justify-between">
      <div className="bg-orange-200 w-[45%] h-full"></div>
      <div className="bg-black w-[53%] h-full p-3 flex items-center justify-center [container-type:size]">
        <div className="bg-[chocolate] aspect-[7/4] w-[min(100cqw,175cqh)] h-auto flex flex-col gap-1.25">
          <img src={BusinessFour} alt="" className="w-full h-full object-cover block" />
        </div>
      </div>
    </div>
  );
}


function BusinessFiveLayout() {
  return (
    <div className="bg-lime-800 h-130 flex justify-between">
      <div className="bg-orange-200 w-[45%] h-full"></div>
      <div className="bg-black w-[53%] h-full p-3 flex items-center justify-center [container-type:size]">
        <div className="bg-[chocolate] aspect-[7/4] w-[min(100cqw,175cqh)] h-auto flex flex-col gap-1.25">
          <img src={BusinessFive} alt="" className="w-full h-full object-cover block" />
        </div>
      </div>
    </div>
  );
}

function BusinessSixLayout() {
  return (
    <div className="bg-lime-800 h-130 flex justify-between">
      <div className="bg-orange-200 w-[45%] h-full"></div>
      <div className="bg-black w-[53%] h-full p-3 flex items-center justify-center [container-type:size]">
        <div className="bg-[chocolate] aspect-[7/4] w-[min(100cqw,175cqh)] h-auto flex flex-col gap-1.25">
          <img src={BusinessSix} alt="" className="w-full h-full object-cover block" />
        </div>
      </div>
    </div>
  );
}

function BusinessSevenLayout() {
  return (
    <div className="bg-lime-800 h-130 flex justify-between">
      <div className="bg-orange-200 w-[45%] h-full"></div>
      <div className="bg-black w-[53%] h-full p-3 flex items-center justify-center [container-type:size]">
        <div className="bg-[chocolate] aspect-[7/4] w-[min(100cqw,175cqh)] h-auto flex flex-col gap-1.25">
          <img src={BusinessSeven} alt="" className="w-full h-full object-cover block" />
        </div>
      </div>
    </div>
  );
}

function BusinessEightLayout() {
  return (
    <div className="bg-lime-800 h-130 flex justify-between">
      <div className="bg-orange-200 w-[45%] h-full"></div>
      <div className="bg-black w-[53%] h-full p-3 flex items-center justify-center [container-type:size]">
        <div className="bg-[chocolate] aspect-[7/4] w-[min(100cqw,175cqh)] h-auto flex flex-col gap-1.25">
          <img src={BusinessEight} alt="" className="w-full h-full object-cover block" />
        </div>
      </div>
    </div>
  );
}

// Map each business card's URL slug to the layout component that should render.
// Add a new key + component here for every new business card template.
const businessCardLayouts = {
  "business-one": BusinessOneLayout,
  "business-two": BusinessTwoLayout,
  "business-three": BusinessThreeLayout,
  "business-four": BusinessFourLayout,
  "business-five": BusinessFiveLayout,
  "business-six": BusinessSixLayout,
  "business-seven": BusinessSevenLayout,
  "business-eight": BusinessEightLayout,
};

function BusinessCardEditor() {
  const { templateId } = useParams(); // "business-one", "business-two", etc.
  const Layout = businessCardLayouts[templateId];

  if (!Layout) {
    return (
      <EditorShell>
        <h1 className="text-[1.8rem] text-[#D1CFC0]">Template not found</h1>
        <p className="text-[#AFAFAF]">"{templateId}" doesn't match any business card template yet.</p>
      </EditorShell>
    );
  }

  return (
    <EditorShell>
      <Layout />
    </EditorShell>
  );
}

export default BusinessCardEditor;