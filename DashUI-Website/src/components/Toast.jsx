// import { useState, useEffect } from "react";
// import { CheckCircle2, XCircle, X } from "lucide-react";

// export default function Toast({
//   message = "Successfully saved!",
//   type = "success", // "success" | "error"
//   duration = 4000,
//   onClose,
// }) {
//   const [mounted, setMounted] = useState(true);
//   const [entered, setEntered] = useState(false);

//   useEffect(() => {
//     // Trigger the slide-up on mount (delay lets the initial state paint first)
//     const enterFrame = requestAnimationFrame(() => setEntered(true));

//     let hideTimer;
//     if (duration) {
//       hideTimer = setTimeout(() => handleClose(), duration);
//     }

//     return () => {
//       cancelAnimationFrame(enterFrame);
//       clearTimeout(hideTimer);
//     };
//   }, [duration]);

//   const handleClose = () => {
//     setEntered(false); // slide back down
//     setTimeout(() => {
//       setMounted(false);
//       onClose?.();
//     }, 300); // matches transition duration below
//   };

//   if (!mounted) return null;

//   const isError = type === "error";

//   return (
//     <div className="fixed bottom-6 left-6 z-50">
//       <div
//         className={`flex items-center gap-3 rounded-lg bg-zinc-900 text-white shadow-lg px-4 py-3 pr-3 min-w-[280px] max-w-sm
//           transition-all duration-300 ease-out
//           ${entered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
//       >
//         {isError ? (
//           <XCircle className="w-5 h-5 text-red-400 shrink-0" />
//         ) : (
//           <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0" />
//         )}
//         <p className="text-sm flex-1">{message}</p>
//         <button
//           onClick={handleClose}
//           aria-label="Dismiss"
//           className="p-1 rounded-md hover:bg-white/10 transition-colors shrink-0"
//         >
//           <X className="w-4 h-4" />
//         </button>
//       </div>
//     </div>
//   );
// }








// import { useState, useEffect } from "react";

// export default function Toast({
//   message = "Successfully saved!",
//   type = "success", // "success" | "error"
//   duration = 4000,
//   onClose,
// }) {
//   const [mounted, setMounted] = useState(true);
//   const [entered, setEntered] = useState(false);

//   useEffect(() => {
//     // Trigger the slide-up on mount (delay lets the initial state paint first)
//     const enterFrame = requestAnimationFrame(() => setEntered(true));

//     let hideTimer;
//     if (duration) {
//       hideTimer = setTimeout(() => handleClose(), duration);
//     }

//     return () => {
//       cancelAnimationFrame(enterFrame);
//       clearTimeout(hideTimer);
//     };
//   }, [duration]);

//   const handleClose = () => {
//     setEntered(false); // slide back down
//     setTimeout(() => {
//       setMounted(false);
//       onClose?.();
//     }, 300); // matches transition duration below
//   };

//   if (!mounted) return null;

//   const isError = type === "error";

//   return (
//     <div className="fixed bottom-6 left-6 z-50">
//       <div
//         className={`flex items-center gap-3 rounded-lg bg-zinc-900 text-white shadow-lg px-4 py-3 pr-3 min-w-[280px] max-w-sm
//           transition-all duration-300 ease-out
//           ${entered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
//       >
//         {isError ? (
//           <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-red-400 shrink-0">
//             <path d="M18 6 6 18"/>
//             <path d="m6 6 12 12"/>
//           </svg>
//         ) : (
//           <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-green-400 shrink-0">
//             <circle cx="12" cy="12" r="10"/>
//             <path d="m9 12 2 2 4-4"/>
//           </svg>
//         )}
//         <p className="text-sm flex-1">{message}</p>
//         <button
//           onClick={handleClose}
//           aria-label="Dismiss"
//           className="p-1 rounded-md hover:bg-white/10 transition-colors shrink-0"
//         >
//           <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
//             <path d="M18 6 6 18"/>
//             <path d="m6 6 12 12"/>
//           </svg>
//         </button>
//       </div>
//     </div>
//   );
// }






import { useState, useEffect } from "react";

export default function Toast({
  message = "Successfully saved!",
  type = "success", // "success" | "error"
  duration = 4000,
  onClose,
}) {
  const [mounted, setMounted] = useState(true);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const enterFrame = requestAnimationFrame(() => setEntered(true));

    let hideTimer;
    if (duration) {
      hideTimer = setTimeout(() => handleClose(), duration);
    }

    return () => {
      cancelAnimationFrame(enterFrame);
      clearTimeout(hideTimer);
    };
  }, [duration]);

  const handleClose = () => {
    setEntered(false);
    setTimeout(() => {
      setMounted(false);
      onClose?.();
    }, 300);
  };

  if (!mounted) return null;

  const isError = type === "error";

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <div
        className={`flex items-center gap-3 rounded-lg bg-zinc-900 text-white shadow-lg px-4 py-3 pr-3 min-w-[280px] max-w-sm
          transition-all duration-300 ease-out
          ${entered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
      >
        {isError ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-red-400 shrink-0">
            <path d="M18 6 6 18"/>
            <path d="m6 6 12 12"/>
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-green-400 shrink-0">
            <circle cx="12" cy="12" r="10"/>
            <path d="m9 12 2 2 4-4"/>
          </svg>
        )}
        <p className="text-sm flex-1">{message}</p>
        <button
          onClick={handleClose}
          aria-label="Dismiss"
          className="p-1 rounded-md hover:bg-white/10 transition-colors shrink-0"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
            <path d="M18 6 6 18"/>
            <path d="m6 6 12 12"/>
          </svg>
        </button>
      </div>
    </div>
  );
}