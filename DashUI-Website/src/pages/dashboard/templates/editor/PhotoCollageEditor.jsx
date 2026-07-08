
// import { useParams } from "react-router-dom";
// import { Link } from "react-router-dom";

// import imageOne from '../../../../assets/imageOne.jpg'
// import imageTwo from '../../../../assets/imageTwo.jpg'
// import imageThree from '../../../../assets/imageThree.jpg'
// import imageFour from '../../../../assets/imageFour.jpg'

// function PhotoCollageEditor() {
//   const { templateId } = useParams(); // "collage-one", "collage-two", etc.

//   return (
//     <div className="min-h-full flex justify-center py-9.5">
//       <div className="w-[93%] flex flex-col gap-4 bg-amber-900">
//         {/* <h1 className="text-[1.8rem] text-[#D1CFC0]">Editing: {templateId}</h1> */}
//        <Link to="/dashboard/templates/photo-collages">
//             <p className="text-[14px] font-normal text-[#D1CFC0] flex items-center gap-2">
//                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-move-left-icon lucide-move-left h-4 w-4">
//                     <path d="M6 8L2 12L6 16"/>
//                     <path d="M2 12H22"/>
//                 </svg>
//                 Back to Photo Collage
//             </p>
//         </Link>
//         <div className="bg-lime-800 h-130 flex justify-between">
//             <div className="bg-orange-200 w-[45%] h-full"></div>
//             <div className="bg-black w-[53%] h-full p-3 flex items-center justify-center [container-type:size]">
//                 <div className="bg-[chocolate] aspect-[2/3] w-[min(100cqw,66.667cqh)] h-auto flex flex-col gap-1.25">

//                     <div className="h-[45%] bg-gray-200">
//                         <img src={imageThree} alt="" className="w-full object-cover block" />
//                     </div>

//                     <div className="h-[47%] bg-purple-950 flex gap-1.25">
//                         <div className="w-[47.19%] bg-mauve-600">
//                             <img src={imageTwo} alt="" className=" w-full object-cover block" />
//                         </div>
//                         <div className="flex flex-col gap-1.25 w-[52%] bg-olive-200">
//                             <div className="w-full">
//                                 <img src={imageFour} alt="" className="w-full object-cover block" />
//                             </div>
//                             <div className="w-full">
//                                 <img src={imageOne} alt="" className="w-full object-cover block" />
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default PhotoCollageEditor;







// import { useParams } from "react-router-dom";
// import { Link } from "react-router-dom";

// import imageOne from '../../../../assets/imageOne.jpg'
// import imageTwo from '../../../../assets/imageTwo.jpg'
// import imageThree from '../../../../assets/imageThree.jpg'
// import imageFour from '../../../../assets/imageFour.jpg'
// import imageFive from '../../../../assets/imageFive.jpg'
// import imageSix from '../../../../assets/imageSix.jpg'
// import imageSeven from '../../../../assets/imageSeven.jpg'
// import imageEight from '../../../../assets/imageEight.jpg'



// function PhotoCollageEditor() {
//   const { templateId } = useParams(); // "collage-one", "collage-two", etc.

//   return (
//     <div className="min-h-full flex justify-center py-9.5">
//       <div className="w-[93%] flex flex-col gap-4">
//         {/* <h1 className="text-[1.8rem] text-[#D1CFC0]">Editing: {templateId}</h1> */}
//        <Link to="/dashboard/templates/photo-collages">
//             <p className="text-[14px] font-normal text-[#D1CFC0] flex items-center gap-2">
//                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-move-left-icon lucide-move-left h-4 w-4">
//                     <path d="M6 8L2 12L6 16"/>
//                     <path d="M2 12H22"/>
//                 </svg>
//                 Back to Photo Collage
//             </p>
//         </Link>
//         <div className="h-130 flex justify-between">
//             <div className="w-[50%] h-full"></div>
//                 <h1 className="">Preview</h1>
//             <div className="w-[53%] bg-amber-50 h-full p-3 flex items-center justify-center @container-size">
//                 <div className=" aspect-2/3 w-[min(100cqw,66.667cqh)] h-auto grid grid-cols-2 gap-1.25">

//                     <div className="bg-amber-100">
//                         <img src={imageFive} alt="" className="w-full h-full block object-cover" />
//                     </div>
//                     <div className="">
//                         <img src={imageSix} alt="" className="w-full h-full block object-cover object-right" />
//                     </div>
//                     <div className="">
//                         <img src={imageSeven} alt="" className="w-full h-full block object-cover"/>
//                     </div>
//                     <div className="">
//                         <img src={imageEight} alt="" className="w-full h-full block object-cover"/>
//                     </div>
//                 </div>
//             </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default PhotoCollageEditor;




import { useParams, Link } from "react-router-dom";

import imageOne from '../../../../assets/imageOne.jpg'
import imageTwo from '../../../../assets/imageTwo.jpg'
import imageThree from '../../../../assets/imageThree.jpg'
import imageFour from '../../../../assets/imageFour.jpg'
import imageFive from '../../../../assets/imageFive.jpg'
import imageSix from '../../../../assets/imageSix.jpg'
import imageSeven from '../../../../assets/imageSeven.jpg'
import imageEight from '../../../../assets/imageEight.jpg'

// Shared "back" link + page shell every collage layout sits inside.
function EditorShell({ children }) {
  return (
    <div className="min-h-full flex justify-center py-9.5">
      <div className="w-[93%] flex flex-col gap-4">
        <Link to="/dashboard/templates/photo-collages">
          <p className="text-[14px] font-normal text-[#D1CFC0] flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-move-left-icon lucide-move-left h-4 w-4">
              <path d="M6 8L2 12L6 16"/>
              <path d="M2 12H22"/>
            </svg>
            Back to Photo Collage
          </p>
        </Link>
        {children}
      </div>
    </div>
  );
}

// Layout for "collage-one": three-photo asymmetric split
// (imageThree big on top, imageTwo + imageFour/imageOne stacked below).
function CollageOneLayout() {
  return (
    <div className="bg-lime-800 h-130 flex justify-between">
      <div className="bg-orange-200 w-[45%] h-full"></div>
      <div className="bg-black w-[53%] h-full p-3 flex items-center justify-center [container-type:size]">
        <div className="bg-[chocolate] aspect-[2/3] w-[min(100cqw,66.667cqh)] h-auto flex flex-col gap-1.25">
          <div className="h-[35%] bg-gray-200">
            <img src={imageThree} alt="" className="w-full h-full object-cover block" />
          </div>

          <div className="bg-purple-950 flex gap-1.25 w-full">
              <div className="w-full">
                <img src={imageFour} alt="" className="w-full h-full object-cover block" />
              </div>
              <div className="w-full">
                <img src={imageOne} alt="" className="w-full h-full object-cover block" />
              </div>
          </div>

            <div className="w-full h-[35%] bg-mauve-600">
                <img src={imageThree} alt="" className=" w-full object-cover block" />
            </div>

        </div>
      </div>
    </div>
  );
}

// Layout for "collage-three": even 2x2 grid
// (imageFive, imageSix, imageSeven, imageEight).
function CollageThreeLayout() {
  return (
    <div className="h-130 flex justify-between">
      <div className="w-[50%] h-full"></div>
      <div className="w-[53%] bg-amber-50 h-full p-3 flex items-center justify-center [container-type:size]">
        <div className="aspect-[2/3] w-[min(100cqw,66.667cqh)] h-auto grid grid-cols-2 gap-1.25">
          <div>
            <img src={imageFive} alt="" className="w-full h-full block object-cover" />
          </div>
          <div>
            <img src={imageSix} alt="" className="w-full h-full block object-cover object-right" />
          </div>
          <div>
            <img src={imageSeven} alt="" className="w-full h-full block object-cover" />
          </div>
          <div>
            <img src={imageEight} alt="" className="w-full h-full block object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
}

// Map each collage's URL slug to the layout component that should render.
// Add a new key + component here for every future collage template.
const collageLayouts = {
  "collage-one": CollageOneLayout,
  "collage-three": CollageThreeLayout,
};

function PhotoCollageEditor() {
  const { templateId } = useParams(); // "collage-one", "collage-two", etc.
  const Layout = collageLayouts[templateId];

  if (!Layout) {
    return (
      <EditorShell>
        <h1 className="text-[1.8rem] text-[#D1CFC0]">Template not found</h1>
        <p className="text-[#AFAFAF]">"{templateId}" doesn't match any photo collage template yet.</p>
      </EditorShell>
    );
  }

  return (
    <EditorShell>
      <Layout />
    </EditorShell>
  );
}

export default PhotoCollageEditor;

























// import { useParams, Link } from "react-router-dom";

// // One entry per collage template. Add/remove templates here — the
// // editor page below just looks up whatever templateId is in the URL.
// const collageContent = {
//   "collage-one": {
//     title: "Collage One",
//     message: "hello",
//   },
//   "collage-two": {
//     title: "Collage Two",
//     message: "hi",
//   },
//   "collage-three": {
//     title: "Collage Three",
//     message: "hey there",
//   },
//   "collage-four": {
//     title: "Collage Four",
//     message: "yo",
//   },
//   "collage-five": {
//     title: "Collage Five",
//     message: "sup",
//   },
// };

// function PhotoCollageEditor() {
//   const { templateId } = useParams(); // "collage-one", "collage-two", etc.
//   const content = collageContent[templateId];

//   // templateId doesn't match anything in the map (bad URL, removed template, etc.)
//   if (!content) {
//     return (
//       <div className="min-h-full flex justify-center py-12.5">
//         <div className="w-[93%] flex flex-col gap-4">
//           <Link to="/dashboard/templates/photo-collages">
//             <p className="text-[14px] font-normal text-[#D1CFC0] flex items-center gap-2">
//               ← Back to Photo Collages
//             </p>
//           </Link>
//           <h1 className="text-[1.8rem] text-[#D1CFC0]">Template not found</h1>
//           <p className="text-[#AFAFAF]">"{templateId}" doesn't match any photo collage template.</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-full flex justify-center py-12.5">
//       <div className="w-[93%] flex flex-col gap-6">
//         <Link to="/dashboard/templates/photo-collages">
//           <p className="text-[14px] font-normal text-[#D1CFC0] flex items-center gap-2">
//             ← Back to Photo Collages
//           </p>
//         </Link>

//         {/* <h1 className="text-[1.8rem] text-[#D1CFC0]">{content.title}</h1> */}
//         <p className="text-[#AFAFAF]">Yooonbfjb</p>

//         {/* actual collage editor UI goes here */}
//       </div>
//     </div>
//   );
// }

// export default PhotoCollageEditor;