// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import Toast from "../components/Toast";

// function LoginPage() {
//   const [toast, setToast] = useState(null);
//   const navigate = useNavigate();

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     const formData = new FormData(event.target);

//     const email = formData.get("useremailaddress");
//     const password = formData.get("passwordconfirmdetails");

//     try {
//       const response = await fetch('http://localhost:5000/api/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, password })
//       });

//       const data = await response.json();

//       if (data.success) {
//         // Save user info so the dashboard can greet them by name
//         localStorage.setItem("userFirstName", data.firstname);
//         localStorage.setItem("userLastName", data.lastname);
//         localStorage.setItem("userEmail", data.email);

//         navigate("/dashboard");
//       } else {
//         setToast({ message: data.message, type: "error" });
//       }

//     } catch (error) {
//       console.error('Error talking to backend:', error);
//       setToast({ message: "Couldn't reach the server", type: "error" });
//     }
//   };

//   return (
//     <>
//     <div className="w-full h-screen flex justify-center items-center bg-[#141414]">
//         <div className="w-[65%] h-[90%] bg-[#1C1C1C] flex flex-row rounded-xl border border-solid border-[#2C2C2C] overflow-hidden">
//             <form onSubmit={handleSubmit} className="w-[50%] h-full flex justify-center items-center bg-inherit">
//                 <div className="w-[87%] h-[90%] flex flex-col text-center gap-5.75 box-border">
                    
//                     <div className="flex justify-center items-center gap-1 flex-col ">
//                         <h1 className="text-[1.4rem] font-bold leading-7 text-[#D1CFC0]">Welcome back</h1>
//                         <p className="text-[15px] font-normal leading-5 text-[#D9CFC2]">Sign in to your account to continue</p>
//                     </div>


//                     <div className="w-full flex flex-col gap-1.5 text-left">
//                         <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' htmlFor="email" >Email</label>
//                         <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="email" placeholder="emediongandy26@gmail.com" name="useremailaddress" required/>
//                     </div>

//                     <div className="w-full flex flex-col gap-1.5 text-left">
//                         <div className="flex justify-between">
//                             <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' htmlFor="password" >Password</label>
//                             <Link  to="/forgotPassword" className="text-[12px] font-normal text-[#8E8A83] leading-[19.25px]">Forgot Password?</Link>
//                         </div>
//                         {/* <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-eye-icon lucide-eye"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>
//                         <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-eye-off-icon lucide-eye-off"><path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/></svg> */}
//                         <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="password" name="passwordconfirmdetails" required/>
//                      </div>


//                     <button type="submit" className="w-full border-0 py-1.75 px-0 text-[14px] rounded-lg text-[#141414] bg-[#D1CFC0] font-semibold">Login</button>

//                     <div id="text__dashs" className="text-[14px] font-normal leading-5 flex items-center gap-3 text-[#D1CFC0]">
//                         <span>Or continue with</span>
//                     </div>

//                     <div className="w-full flex flex-col gap-3" id='fonts'>
//                         <button type="button" className='w-full text-[13px] gap-2 font-medium py-2 px-0 flex justify-center bg-[#2C2C2C] items-center text-[#D1CFC0] border border-solid border-[#3B3B3B] rounded-lg'>
//                             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"  className='w-3.75 h-4.25'>
//                                 <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" fill="currentColor"></path>
//                             </svg>
//                             Login with Goggle
//                         </button>
//                         <button type="button" className='w-full text-[13px] gap-2 font-medium py-2 px-0 flex justify-center items-center bg-[#2C2C2C] text-[#D1CFC0] border border-solid border-[#3B3B3B] rounded-lg'>
//                             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className='w-3.75 h-4.25'>
//                                 <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" fill="currentColor"></path>
//                             </svg>
//                             Login with Apple
//                         </button>
//                     </div>

//                     <div className="option__signup">
//                         <p className="text-[12px] text-[#D9CFC2] tracking-[0.5px]">
//                             Don't have an account? 
//                             <Link to="/register" className=""> Sign up</Link>
//                         </p>
//                     </div>

//                 </div>
//             </form>
//             <div className="w-[50%] h-full flex justify-center items-center bg-[#141414]"></div>
//         </div>
//     </div>

//     {toast && (
//       <Toast
//         message={toast.message}
//         type={toast.type}
//         onClose={() => setToast(null)}
//       />
//     )}
//     </>
//   );
// }

// export default LoginPage










import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Toast from "../components/Toast";

function LoginPage() {
  const [toast, setToast] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);

    const email = formData.get("useremailaddress");
    const password = formData.get("passwordconfirmdetails");

    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (data.success) {
        // Save user info so the dashboard can greet them by name
        localStorage.setItem("userFirstName", data.firstname);
        localStorage.setItem("userLastName", data.lastname);
        localStorage.setItem("userEmail", data.email);

        navigate("/dashboard");
      } else {
        setToast({ message: data.message, type: "error" });
      }

    } catch (error) {
      console.error('Error talking to backend:', error);
      setToast({ message: "Couldn't reach the server", type: "error" });
    }
  };

  return (
    <>
    <div className="w-full h-screen flex justify-center items-center bg-[#141414]">
        <div className="w-[65%] h-[90%] bg-[#1C1C1C] flex flex-row rounded-xl border border-solid border-[#2C2C2C] overflow-hidden">
            <form onSubmit={handleSubmit} className="w-[50%] h-full flex justify-center items-center bg-inherit">
                <div className="w-[87%] h-[90%] flex flex-col text-center gap-5.75 box-border">
                    
                    <div className="flex justify-center items-center gap-1 flex-col ">
                        <h1 className="text-[1.4rem] font-bold leading-7 text-[#D1CFC0]">Welcome back</h1>
                        <p className="text-[15px] font-normal leading-5 text-[#D9CFC2]">Sign in to your account to continue</p>
                    </div>


                    <div className="w-full flex flex-col gap-1.5 text-left">
                        <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' htmlFor="email" >Email</label>
                        <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="email" placeholder="emediongandy26@gmail.com" name="useremailaddress" required/>
                    </div>

                    <div className="w-full flex flex-col gap-1.5 text-left">
                        <div className="flex justify-between">
                            <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' htmlFor="password" >Password</label>
                            <Link  to="/forgotPassword" className="text-[12px] font-normal text-[#8E8A83] leading-[19.25px]">Forgot Password?</Link>
                        </div>
                        <div className="relative w-full">
                            <input
                                className='w-full box-border py-1.5 pl-3 pr-10 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal'
                                type={showPassword ? "text" : "password"}
                                name="passwordconfirmdetails"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8E8A83] hover:text-[#D1CFC0]"
                            >
                                {showPassword ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/>
                                        <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/>
                                        <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/>
                                        <path d="m2 2 20 20"/>
                                    </svg>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/>
                                        <circle cx="12" cy="12" r="3"/>
                                    </svg>
                                )}
                            </button>
                        </div>
                     </div>


                    <button type="submit" className="w-full border-0 py-1.75 px-0 text-[14px] rounded-lg text-[#141414] bg-[#D1CFC0] font-semibold">Login</button>

                    <div id="text__dashs" className="text-[14px] font-normal leading-5 flex items-center gap-3 text-[#D1CFC0]">
                        <span>Or continue with</span>
                    </div>

                    <div className="w-full flex flex-col gap-3" id='fonts'>
                        <button type="button" className='w-full text-[13px] gap-2 font-medium py-2 px-0 flex justify-center bg-[#2C2C2C] items-center text-[#D1CFC0] border border-solid border-[#3B3B3B] rounded-lg'>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"  className='w-3.75 h-4.25'>
                                <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" fill="currentColor"></path>
                            </svg>
                            Login with Goggle
                        </button>
                        <button type="button" className='w-full text-[13px] gap-2 font-medium py-2 px-0 flex justify-center items-center bg-[#2C2C2C] text-[#D1CFC0] border border-solid border-[#3B3B3B] rounded-lg'>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className='w-3.75 h-4.25'>
                                <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" fill="currentColor"></path>
                            </svg>
                            Login with Apple
                        </button>
                    </div>

                    <div className="option__signup">
                        <p className="text-[12px] text-[#D9CFC2] tracking-[0.5px]">
                            Don't have an account? 
                            <Link to="/register" className=""> Sign up</Link>
                        </p>
                    </div>

                </div>
            </form>
            <div className="w-[50%] h-full flex justify-center items-center bg-[#141414]"></div>
        </div>
    </div>

    {toast && (
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast(null)}
      />
    )}
    </>
  );
}

export default LoginPage