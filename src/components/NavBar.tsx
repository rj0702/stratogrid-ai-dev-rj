"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import { IconMenu2, IconX } from '@tabler/icons-react';
import BookDemoButton from '@/components/BookDemoButton';
import Link from 'next/link';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Toggle menu function
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Close menu when clicking a link
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="font-sans z-90 top-0 sticky bg-black" suppressHydrationWarning>
      <nav className="flex px-4 justify-between gap-4 items-center md:justify-between md:px-4 py-4  bg-black max-w-7xl mx-auto w-full">
        

                {/* Logo */}
        <Link href='/'><Image src="/logo.png" alt="logo" width={170} height={130} /></Link>


        {/* Desktop Navigation */}
        {/* <div className="hidden md:flex items-center space-x-8">
          <a href="#" className="font-medium text-neutral-400 hover:text-white">Overview</a>
          <a href="#" className="font-medium text-neutral-400 hover:text-white">Drift Detection</a>
          <a href="#" className="font-medium text-neutral-400 hover:text-white">Agentic Readiness</a>
        </div> */}


        {/* CTA Button (Desktop) */}
        {/* <div className="flex">
          <button className="bg-white text-black w-full text-xs font-semibold py-2 px-4 hover:bg-neutral-200 rounded-md cursor-pointer" suppressHydrationWarning>
            Book a Demo
          </button>
        </div> */}
        <div className='flex flex-row items-center justify-center'>
          <a href='/investor' className='hidden md:flex text-white text-sm font-semibold mr-4 hover:text-neutral-200 hover:underline transition duration-300'>Become an Investor</a>
          <BookDemoButton />
        </div>

        {/* Hamburger Menu Icon */}
        <div className="hidden">
          {isMenuOpen ? (
            <IconX size={32} className="text-white cursor-pointer" onClick={toggleMenu} />
          ) : (
            <IconMenu2 size={32} className="text-white cursor-pointer" onClick={toggleMenu} />
          )}
        </div>
      </nav>

      {/* Mobile Navigation Panel */}
      <div
  className={`fixed inset-0 bg-neutral-950 bg-opacity-40 backdrop-blur-sm transition-opacity duration-500 ease-in-out ${
    isMenuOpen ? 'opacity-70 visible' : 'opacity-0 invisible'
  }`}
  onClick={closeMenu}
/>

      <div
  className={`fixed top-0 right-0 w-3/4 sm:w-1/2 h-full bg-neutral-900 transform transition-transform duration-500 ease-in-out ${
    isMenuOpen ? 'translate-x-0' : 'translate-x-full'
  }`}
>
  <div className="flex items-center justify-between p-4">
    <Image src="/logo.png" alt="logo" width={130} height={80} />
    <IconX size={32} className="text-[#00449D]" onClick={closeMenu} />
  </div>
  <nav className="flex flex-col items-start space-y-6 px-6 mt-10">
    <a href="#" className="text-lg font-semibold text-[#00449D]" onClick={closeMenu}>Home</a>
    <a href="#" className="text-lg font-semibold text-[#00449D]" onClick={closeMenu}>About Us</a>
    <a href="#" className="text-lg font-semibold text-[#00449D]" onClick={closeMenu}>Services & Pricing</a>
    <a href="#" className="text-lg font-semibold text-[#00449D]" onClick={closeMenu}>Franchise</a>
    <button
      className="mt-6 bg-[#00449D] text-white w-full text-sm font-semibold py-2 px-4 rounded-md"
      onClick={closeMenu}
      suppressHydrationWarning
    >
      See the Demo
    </button>
  </nav>
</div>
    </div>
  );
}

export default Navbar;