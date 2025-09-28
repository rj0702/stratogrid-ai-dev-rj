// "use client";
// import React, { useState } from 'react';
// import Image from 'next/image';
// import { IconMenu2, IconX } from '@tabler/icons-react';
// import BookDemoButton from '@/components/BookDemoButton';
// import Link from 'next/link';

// function Navbar() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   // Toggle menu function
//   const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

//   // Close menu when clicking a link
//   const closeMenu = () => setIsMenuOpen(false);

//   return (
//     <div className="font-sans z-90 top-0 sticky bg-black" suppressHydrationWarning>
//       <nav className="flex px-4 justify-between gap-4 items-center md:justify-between md:px-4 py-4  bg-black max-w-7xl mx-auto w-full">
        

//                 {/* Logo */}
//         <Link href='/'><Image src="/logo.png" alt="logo" width={170} height={130} /></Link>

//         <div className='hidden md:flex flex-row items-center justify-center'>
//           <a href='/investor' className=' text-white text-sm font-semibold mr-4 hover:text-neutral-200 hover:underline transition duration-300'>Meet our Founder</a>
//           <a href='/investor' className=' text-white text-sm font-semibold mr-4 hover:text-neutral-200 hover:underline transition duration-300'>Become an Investor</a>
//           <BookDemoButton />
//         </div>

//         {/* Hamburger Menu Icon */}
//         <div className="sm:hidden">
//           {isMenuOpen ? (
//             <IconX size={32} className="text-white cursor-pointer" onClick={toggleMenu} />
//           ) : (
//             <IconMenu2 size={32} className="text-white cursor-pointer" onClick={toggleMenu} />
//           )}
//         </div>
//       </nav>

//       {/* Mobile Navigation Panel */}
//       <div
//   className={`fixed inset-0 bg-neutral-950 bg-opacity-40 backdrop-blur-sm transition-opacity duration-500 ease-in-out ${
//     isMenuOpen ? 'opacity-70 visible' : 'opacity-0 invisible'
//   }`}
//   onClick={closeMenu}
// />

//       <div
//   className={`fixed top-0 right-0 w-3/4 sm:w-1/2 h-full bg-neutral-900 transform transition-transform duration-500 ease-in-out ${
//     isMenuOpen ? 'translate-x-0' : 'translate-x-full'
//   }`}
// >
//   <div className="flex items-center justify-between p-4">
//     <Image src="/logo.png" alt="logo" width={130} height={80} />
//     <IconX size={32} className="text-[#00449D]" onClick={closeMenu} />
//   </div>
//   <nav className="flex flex-col items-start space-y-6 px-6 mt-10">
//     <a href="#" className="text-lg font-semibold text-[#00449D]" onClick={closeMenu}>Home</a>
//     <a href="#" className="text-lg font-semibold text-[#00449D]" onClick={closeMenu}>About Us</a>
//     <a href="#" className="text-lg font-semibold text-[#00449D]" onClick={closeMenu}>Services & Pricing</a>
//     <a href="#" className="text-lg font-semibold text-[#00449D]" onClick={closeMenu}>Franchise</a>
//     <button
//       className="mt-6 bg-[#00449D] text-white w-full text-sm font-semibold py-2 px-4 rounded-md"
//       onClick={closeMenu}
//       suppressHydrationWarning
//     >
//       See the Demo
//     </button>
//   </nav>
// </div>
//     </div>
//   );
// }

// export default Navbar;

"use client";
import React, { useState } from "react";
import Image from "next/image";
import { IconMenu2, IconX } from "@tabler/icons-react";
import BookDemoButton from "@/components/BookDemoButton";
import Link from "next/link";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="font-sans z-50 top-0 sticky bg-black" suppressHydrationWarning>
      <nav className="flex px-4 justify-between items-center md:px-4 py-4 bg-black max-w-7xl mx-auto w-full relative z-50">
        {/* Logo */}
        <Link href="/">
          <Image src="/logo.png" alt="logo" width={150} height={100} />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex flex-row items-center">
          <a
            href="/founder"
            // className="text-white text-sm font-semibold mr-6 hover:text-emerald-500 transition duration-300"
            className="bg-neutral-400 text-black text-xs font-semibold py-2 px-4 hover:bg-emerald-500 rounded-full cursor-pointer mr-2"
          >
            About our Founder
          </a>
          <BookDemoButton />
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          {isMenuOpen ? (
            <IconX
              size={28}
              className="text-white cursor-pointer"
              onClick={toggleMenu}
            />
          ) : (
            <IconMenu2
              size={28}
              className="text-white cursor-pointer"
              onClick={toggleMenu}
            />
          )}
        </div>
      </nav>

      {/* Overlay (dark background with blur) */}
      <div
        className={`fixed inset-0 bg-black/60 transition-opacity duration-300 ${
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={closeMenu}
      />

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden absolute top-16 left-0 right-0 transition-all duration-300 ease-in-out ${
          isMenuOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="mx-4 bg-neutral-900/80 backdrop-blur-md border border-neutral-600 shadow-xl py-8 rounded-full">
          <nav className="flex flex-row gap-x-6 justify-center items-center">
            <a
              href="/founder"
              onClick={closeMenu}
              
            >
              <button
              // className="flex flex-row cursor-pointer text-white text-md font-semibold pb-4 rounded-full cursor-pointer  hover:text-emerald-500 transition-all duration-300"
              className="bg-neutral-400 text-black text-xs font-semibold py-2 px-4 hover:bg-emerald-500 rounded-full cursor-pointer"
              suppressHydrationWarning
            >
              About our Founder
            </button>
            </a>

            <div onClick={closeMenu}>
              <BookDemoButton />
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
