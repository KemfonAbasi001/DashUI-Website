// import { useState } from 'react'
// import { Link } from "react-router-dom";

// function RegisterPage() {
//    return (
//     <div className="w-full h-screen flex justify-center items-center bg-[#141414]">
//         <div className="w-[65%] h-[90%] bg-[#1C1C1C] flex flex-row rounded-xl border border-solid border-[#2C2C2C] overflow-hidden">
//             <form action="/registerSucc" method="POST" className="w-[50%] h-full flex justify-center items-center bg-inherit">
//                 <div className="w-[87%] h-[90%] flex flex-col text-center gap-4.75 box-border">
                    
//                     <div className="flex justify-center items-center gap-1 flex-col ">
//                         <h1 className="text-[1.4rem] font-bold leading-7 text-[#D1CFC0]">Create your account</h1>
//                         <p className="text-[15px] font-normal leading-5 text-[#D9CFC2]">Fill in the form below to create your account</p>
//                     </div>

//                     <div className="w-full flex text-left justify-between">
//                         <div className="w-[47%] flex flex-col gap-1.5">
//                             <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' for="userfname">First name</label>
//                             <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="text" placeholder="Emediong" name="userfirstname" required/>
//                         </div>
//                         <div className="w-[47%] flex flex-col gap-1.5">
//                             <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' for="userlname">Last name</label>
//                             <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="text" placeholder="Andy" name="userlastname" required/>
//                         </div>
//                     </div>

//                     <div className="w-full flex flex-col gap-1.5 text-left">
//                         <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' for="email" >Email</label>
//                         <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="email" placeholder="emediongandy26@gmail.com" name="useremailaddress" required/>
//                     </div>

                    
//                     <div className="w-full flex text-left justify-between">
//                         <div className="w-full flex text-left justify-between">
//                             <div className="w-[47%] flex flex-col gap-1.5">
//                                 <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' for="password">Password</label>
//                                 <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="password" name="passworddetailsfirst" required/>
//                             </div>
//                             <div className="w-[47%] flex flex-col gap-1.5">
//                                 <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' for="email">Confirm password</label>
//                                 <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="password" name="userConfirmPassword" required/>
//                             </div>
//                         </div>

//                     </div>

//                     <button type="submit" className="w-full border-0 py-1.75 px-0 text-[14px] rounded-lg text-[#141414] bg-[#D1CFC0] font-semibold">Register</button>

//                     <div id="text__dashs" className="text-[14px] font-normal leading-5 flex items-center gap-3 text-[#D1CFC0]">
//                         <span>Or continue with</span>
//                     </div>

//                     <div className="w-full flex justify-between gap-2.5" id='fonts'>
//                         <button type="submit" className='w-[48%] py-2 px-0 flex justify-center bg-[#2C2C2C] items-center text-[#D1CFC0] border border-solid border-[#3B3B3B] rounded-lg'>
//                             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"  className='w-3.75 h-4.25'>
//                                 <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" fill="currentColor"></path>
//                             </svg>
//                         </button>
//                         <button className='w-[48%] py-2 px-0 flex justify-center items-center bg-[#2C2C2C] text-[#D1CFC0] border border-solid border-[#3B3B3B] rounded-lg'>
//                             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"  className='w-3.75 h-4.25'>
//                                 <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" fill="currentColor"></path>
//                             </svg>
//                         </button>
//                     </div>

//                     <div className="option__signup">
//                         <p className="text-[12px] text-[#D9CFC2] tracking-[0.5px]">
//                             Already have an account? 
//                             <Link to="/login" className=""> Sign in</Link>
//                         </p>
//                     </div>

//                 </div>
//             </form>
//             <div className="w-[50%] h-full flex justify-center items-center bg-[#141414]"></div>
//         </div>
//     </div>
//   );
// }

// export default RegisterPage



// import { useState } from 'react'
// import { Link } from "react-router-dom";

// function RegisterPage() {

//   const handleSubmit = async (event) => {
//     event.preventDefault(); // stop normal form navigation

//     const formData = new FormData(event.target); // grabs all inputs by their "name"

//     const firstname = formData.get("userfirstname");
//     const lastname = formData.get("userlastname");
//     const email = formData.get("useremailaddress");
//     const password = formData.get("passworddetailsfirst");
//     const confirmPassword = formData.get("userConfirmPassword");

//     // Show everything typed
//     alert(
//       `First name: ${firstname}\n` +
//       `Last name: ${lastname}\n` +
//       `Email: ${email}\n` +
//       `Password: ${password}\n` +
//       `Confirm Password: ${confirmPassword}`
//     );

//     // Send to backend
//     try {
//       const response = await fetch('http://localhost:5000/api/register', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ firstname, lastname, email, password, confirmPassword })
//       });

//       const data = await response.json();
//       console.log('Server response:', data);

//     } catch (error) {
//       console.error('Error talking to backend:', error);
//     }
//   };

//    return (
//     <div className="w-full h-screen flex justify-center items-center bg-[#141414]">
//         <div className="w-[65%] h-[90%] bg-[#1C1C1C] flex flex-row rounded-xl border border-solid border-[#2C2C2C] overflow-hidden">
//             <form onSubmit={handleSubmit} className="w-[50%] h-full flex justify-center items-center bg-inherit">
//                 <div className="w-[87%] h-[90%] flex flex-col text-center gap-4.75 box-border">
                    
//                     <div className="flex justify-center items-center gap-1 flex-col ">
//                         <h1 className="text-[1.4rem] font-bold leading-7 text-[#D1CFC0]">Create your account</h1>
//                         <p className="text-[15px] font-normal leading-5 text-[#D9CFC2]">Fill in the form below to create your account</p>
//                     </div>

//                     <div className="w-full flex text-left justify-between">
//                         <div className="w-[47%] flex flex-col gap-1.5">
//                             <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' htmlFor="userfname">First name</label>
//                             <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="text" placeholder="Emediong" name="userfirstname" required/>
//                         </div>
//                         <div className="w-[47%] flex flex-col gap-1.5">
//                             <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' htmlFor="userlname">Last name</label>
//                             <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="text" placeholder="Andy" name="userlastname" required/>
//                         </div>
//                     </div>

//                     <div className="w-full flex flex-col gap-1.5 text-left">
//                         <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' htmlFor="email" >Email</label>
//                         <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="email" placeholder="emediongandy26@gmail.com" name="useremailaddress" required/>
//                     </div>

//                     <div className="w-full flex text-left justify-between">
//                         <div className="w-full flex text-left justify-between">
//                             <div className="w-[47%] flex flex-col gap-1.5">
//                                 <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' htmlFor="password">Password</label>
//                                 <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="password" name="passworddetailsfirst" required/>
//                             </div>
//                             <div className="w-[47%] flex flex-col gap-1.5">
//                                 <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' htmlFor="confirmpassword">Confirm password</label>
//                                 <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="password" name="userConfirmPassword" required/>
//                             </div>
//                         </div>
//                     </div>

//                     <button type="submit" className="w-full border-0 py-1.75 px-0 text-[14px] rounded-lg text-[#141414] bg-[#D1CFC0] font-semibold">Register</button>

//                     <div id="text__dashs" className="text-[14px] font-normal leading-5 flex items-center gap-3 text-[#D1CFC0]">
//                         <span>Or continue with</span>
//                     </div>

//                     <div className="w-full flex justify-between gap-2.5" id='fonts'>
//                         <button type="button" className='w-[48%] py-2 px-0 flex justify-center bg-[#2C2C2C] items-center text-[#D1CFC0] border border-solid border-[#3B3B3B] rounded-lg'>
//                             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"  className='w-3.75 h-4.25'>
//                                 <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" fill="currentColor"></path>
//                             </svg>
//                         </button>
//                         <button type="button" className='w-[48%] py-2 px-0 flex justify-center items-center bg-[#2C2C2C] text-[#D1CFC0] border border-solid border-[#3B3B3B] rounded-lg'>
//                             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"  className='w-3.75 h-4.25'>
//                                 <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" fill="currentColor"></path>
//                             </svg>
//                         </button>
//                     </div>

//                     <div className="option__signup">
//                         <p className="text-[12px] text-[#D9CFC2] tracking-[0.5px]">
//                             Already have an account? 
//                             <Link to="/login" className=""> Sign in</Link>
//                         </p>
//                     </div>

//                 </div>
//             </form>
//             <div className="w-[50%] h-full flex justify-center items-center bg-[#141414]"></div>
//         </div>
//     </div>
//   );
// }

// export default RegisterPage









// import { Link } from "react-router-dom";

// function RegisterPage() {

//   const handleSubmit = async (event) => {
//     event.preventDefault(); // stop normal form navigation

//     const formData = new FormData(event.target); // grabs all inputs by their "name"

//     const firstname = formData.get("userfirstname");
//     const lastname = formData.get("userlastname");
//     const email = formData.get("useremailaddress");
//     const password = formData.get("passworddetailsfirst");
//     const confirmPassword = formData.get("userConfirmPassword");

//     // Check passwords match before doing anything else
//     if (password !== confirmPassword) {
//       alert("Your password doesn't match");
//       return; // stop here, don't submit to backend
//     }

//     alert("Your password matches");

//     // Send to backend
//     try {
//       const response = await fetch('http://localhost:5000/api/register', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ firstname, lastname, email, password, confirmPassword })
//       });

//       const data = await response.json();
//       console.log('Server response:', data);

//     } catch (error) {
//       console.error('Error talking to backend:', error);
//     }
//   };

//    return (
//     <div className="w-full h-screen flex justify-center items-center bg-[#141414]">
//         <div className="w-[65%] h-[90%] bg-[#1C1C1C] flex flex-row rounded-xl border border-solid border-[#2C2C2C] overflow-hidden">
//             <form onSubmit={handleSubmit} className="w-[50%] h-full flex justify-center items-center bg-inherit">
//                 <div className="w-[87%] h-[90%] flex flex-col text-center gap-4.75 box-border">
                    
//                     <div className="flex justify-center items-center gap-1 flex-col ">
//                         <h1 className="text-[1.4rem] font-bold leading-7 text-[#D1CFC0]">Create your account</h1>
//                         <p className="text-[15px] font-normal leading-5 text-[#D9CFC2]">Fill in the form below to create your account</p>
//                     </div>

//                     <div className="w-full flex text-left justify-between">
//                         <div className="w-[47%] flex flex-col gap-1.5">
//                             <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' htmlFor="userfname">First name</label>
//                             <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="text" placeholder="Emediong" name="userfirstname" required/>
//                         </div>
//                         <div className="w-[47%] flex flex-col gap-1.5">
//                             <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' htmlFor="userlname">Last name</label>
//                             <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="text" placeholder="Andy" name="userlastname" required/>
//                         </div>
//                     </div>

//                     <div className="w-full flex flex-col gap-1.5 text-left">
//                         <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' htmlFor="email" >Email</label>
//                         <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="email" placeholder="emediongandy26@gmail.com" name="useremailaddress" required/>
//                     </div>

//                     <div className="w-full flex text-left justify-between">
//                         <div className="w-full flex text-left justify-between">
//                             <div className="w-[47%] flex flex-col gap-1.5">
//                                 <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' htmlFor="password">Password</label>
//                                 <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="password" name="passworddetailsfirst" required/>
//                             </div>
//                             <div className="w-[47%] flex flex-col gap-1.5">
//                                 <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' htmlFor="confirmpassword">Confirm password</label>
//                                 <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="password" name="userConfirmPassword" required/>
//                             </div>
//                         </div>
//                     </div>

//                     <button type="submit" className="w-full border-0 py-1.75 px-0 text-[14px] rounded-lg text-[#141414] bg-[#D1CFC0] font-semibold">Register</button>

//                     <div id="text__dashs" className="text-[14px] font-normal leading-5 flex items-center gap-3 text-[#D1CFC0]">
//                         <span>Or continue with</span>
//                     </div>

//                     <div className="w-full flex justify-between gap-2.5" id='fonts'>
//                         <button type="button" className='w-[48%] py-2 px-0 flex justify-center bg-[#2C2C2C] items-center text-[#D1CFC0] border border-solid border-[#3B3B3B] rounded-lg'>
//                             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"  className='w-3.75 h-4.25'>
//                                 <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" fill="currentColor"></path>
//                             </svg>
//                         </button>
//                         <button type="button" className='w-[48%] py-2 px-0 flex justify-center items-center bg-[#2C2C2C] text-[#D1CFC0] border border-solid border-[#3B3B3B] rounded-lg'>
//                             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"  className='w-3.75 h-4.25'>
//                                 <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" fill="currentColor"></path>
//                             </svg>
//                         </button>
//                     </div>

//                     <div className="option__signup">
//                         <p className="text-[12px] text-[#D9CFC2] tracking-[0.5px]">
//                             Already have an account? 
//                             <Link to="/login" className=""> Sign in</Link>
//                         </p>
//                     </div>

//                 </div>
//             </form>
//             <div className="w-[50%] h-full flex justify-center items-center bg-[#141414]"></div>
//         </div>
//     </div>
//   );
// }

// export default RegisterPage



// import { Link } from "react-router-dom";

// function RegisterPage() {

//   const handleSubmit = async (event) => {
//     event.preventDefault(); // stop normal form navigation

//     const formData = new FormData(event.target); // grabs all inputs by their "name"

//     const firstname = formData.get("userfirstname");
//     const lastname = formData.get("userlastname");
//     const email = formData.get("useremailaddress");
//     const password = formData.get("passworddetailsfirst");
//     const confirmPassword = formData.get("userConfirmPassword");

//     // Check passwords match before doing anything else
//     if (password !== confirmPassword) {
//       alert("Your password doesn't match");
//       return; // stop here, don't submit to backend
//     }

//     // Send to backend — let it check if the email is already registered
//     try {
//       const response = await fetch('http://localhost:5000/api/register', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ firstname, lastname, email, password, confirmPassword })
//       });

//       const data = await response.json();

//       if (data.success) {
//         alert(data.message); // "Email is successfully verified"
//       } else {
//         alert(data.message); // "Email is already in use"
//       }

//     } catch (error) {
//       console.error('Error talking to backend:', error);
//     }
//   };

//    return (
//     <div className="w-full h-screen flex justify-center items-center bg-[#141414]">
//         <div className="w-[65%] h-[90%] bg-[#1C1C1C] flex flex-row rounded-xl border border-solid border-[#2C2C2C] overflow-hidden">
//             <form onSubmit={handleSubmit} className="w-[50%] h-full flex justify-center items-center bg-inherit">
//                 <div className="w-[87%] h-[90%] flex flex-col text-center gap-4.75 box-border">
                    
//                     <div className="flex justify-center items-center gap-1 flex-col ">
//                         <h1 className="text-[1.4rem] font-bold leading-7 text-[#D1CFC0]">Create your account</h1>
//                         <p className="text-[15px] font-normal leading-5 text-[#D9CFC2]">Fill in the form below to create your account</p>
//                     </div>

//                     <div className="w-full flex text-left justify-between">
//                         <div className="w-[47%] flex flex-col gap-1.5">
//                             <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' htmlFor="userfname">First name</label>
//                             <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="text" placeholder="Emediong" name="userfirstname" required/>
//                         </div>
//                         <div className="w-[47%] flex flex-col gap-1.5">
//                             <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' htmlFor="userlname">Last name</label>
//                             <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="text" placeholder="Andy" name="userlastname" required/>
//                         </div>
//                     </div>

//                     <div className="w-full flex flex-col gap-1.5 text-left">
//                         <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' htmlFor="email" >Email</label>
//                         <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="email" placeholder="emediongandy26@gmail.com" name="useremailaddress" required/>
//                     </div>

//                     <div className="w-full flex text-left justify-between">
//                         <div className="w-full flex text-left justify-between">
//                             <div className="w-[47%] flex flex-col gap-1.5">
//                                 <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' htmlFor="password">Password</label>
//                                 <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="password" name="passworddetailsfirst" required/>
//                             </div>
//                             <div className="w-[47%] flex flex-col gap-1.5">
//                                 <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' htmlFor="confirmpassword">Confirm password</label>
//                                 <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="password" name="userConfirmPassword" required/>
//                             </div>
//                         </div>
//                     </div>

//                     <button type="submit" className="w-full border-0 py-1.75 px-0 text-[14px] rounded-lg text-[#141414] bg-[#D1CFC0] font-semibold">Register</button>

//                     <div id="text__dashs" className="text-[14px] font-normal leading-5 flex items-center gap-3 text-[#D1CFC0]">
//                         <span>Or continue with</span>
//                     </div>

//                     <div className="w-full flex justify-between gap-2.5" id='fonts'>
//                         <button type="button" className='w-[48%] py-2 px-0 flex justify-center bg-[#2C2C2C] items-center text-[#D1CFC0] border border-solid border-[#3B3B3B] rounded-lg'>
//                             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"  className='w-3.75 h-4.25'>
//                                 <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" fill="currentColor"></path>
//                             </svg>
//                         </button>
//                         <button type="button" className='w-[48%] py-2 px-0 flex justify-center items-center bg-[#2C2C2C] text-[#D1CFC0] border border-solid border-[#3B3B3B] rounded-lg'>
//                             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"  className='w-3.75 h-4.25'>
//                                 <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" fill="currentColor"></path>
//                             </svg>
//                         </button>
//                     </div>

//                     <div className="option__signup">
//                         <p className="text-[12px] text-[#D9CFC2] tracking-[0.5px]">
//                             Already have an account? 
//                             <Link to="/login" className=""> Sign in</Link>
//                         </p>
//                     </div>

//                 </div>
//             </form>
//             <div className="w-[50%] h-full flex justify-center items-center bg-[#141414]"></div>
//         </div>
//     </div>
//   );
// }

// export default RegisterPage



import { useState } from "react";
import { Link } from "react-router-dom";
import Toast from "../components/Toast";

function RegisterPage() {
  const [toast, setToast] = useState(null); // { message, type } | null

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);

    const firstname = formData.get("userfirstname");
    const lastname = formData.get("userlastname");
    const email = formData.get("useremailaddress");
    const password = formData.get("passworddetailsfirst");
    const confirmPassword = formData.get("userConfirmPassword");

    if (password !== confirmPassword) {
      setToast({ message: "Your password doesn't match", type: "error" });
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstname, lastname, email, password, confirmPassword })
      });

      const data = await response.json();

      if (data.success) {
        setToast({ message: data.message, type: "success" });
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
                <div className="w-[87%] h-[90%] flex flex-col text-center gap-4.75 box-border">
                    
                    <div className="flex justify-center items-center gap-1 flex-col ">
                        <h1 className="text-[1.4rem] font-bold leading-7 text-[#D1CFC0]">Create your account</h1>
                        <p className="text-[15px] font-normal leading-5 text-[#D9CFC2]">Fill in the form below to create your account</p>
                    </div>

                    <div className="w-full flex text-left justify-between">
                        <div className="w-[47%] flex flex-col gap-1.5">
                            <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' htmlFor="userfname">First name</label>
                            <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="text" placeholder="Emediong" name="userfirstname" required/>
                        </div>
                        <div className="w-[47%] flex flex-col gap-1.5">
                            <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' htmlFor="userlname">Last name</label>
                            <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="text" placeholder="Andy" name="userlastname" required/>
                        </div>
                    </div>

                    <div className="w-full flex flex-col gap-1.5 text-left">
                        <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' htmlFor="email" >Email</label>
                        <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="email" placeholder="emediongandy26@gmail.com" name="useremailaddress" required/>
                    </div>

                    <div className="w-full flex text-left justify-between">
                        <div className="w-full flex text-left justify-between">
                            <div className="w-[47%] flex flex-col gap-1.5">
                                <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' htmlFor="password">Password</label>
                                <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="password" name="passworddetailsfirst" required/>
                            </div>
                            <div className="w-[47%] flex flex-col gap-1.5">
                                <label className='text-[14px] font-medium text-[#D1CFC0] leading-[19.25px]' htmlFor="confirmpassword">Confirm password</label>
                                <input className='w-full box-border py-1.5 px-3 text-[#D1CFC0] bg-[#2C2C2C] rounded-lg border border-solid border-[#363636] text-[14px] outline-none leading-5 font-normal' type="password" name="userConfirmPassword" required/>
                            </div>
                        </div>
                    </div>

                    <button type="submit" className="w-full border-0 py-1.75 px-0 text-[14px] rounded-lg text-[#141414] bg-[#D1CFC0] font-semibold">Register</button>

                    <div id="text__dashs" className="text-[14px] font-normal leading-5 flex items-center gap-3 text-[#D1CFC0]">
                        <span>Or continue with</span>
                    </div>

                    <div className="w-full flex justify-between gap-2.5" id='fonts'>
                        <button type="button" className='w-[48%] py-2 px-0 flex justify-center bg-[#2C2C2C] items-center text-[#D1CFC0] border border-solid border-[#3B3B3B] rounded-lg'>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"  className='w-3.75 h-4.25'>
                                <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" fill="currentColor"></path>
                            </svg>
                        </button>
                        <button type="button" className='w-[48%] py-2 px-0 flex justify-center items-center bg-[#2C2C2C] text-[#D1CFC0] border border-solid border-[#3B3B3B] rounded-lg'>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"  className='w-3.75 h-4.25'>
                                <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" fill="currentColor"></path>
                            </svg>
                        </button>
                    </div>

                    <div className="option__signup">
                        <p className="text-[12px] text-[#D9CFC2] tracking-[0.5px]">
                            Already have an account? 
                            <Link to="/login" className=""> Sign in</Link>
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

export default RegisterPage