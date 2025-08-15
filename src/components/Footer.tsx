import React from 'react'
import Image from 'next/image'

function Footer() {
  return (
    <div className='bg-black flex flex-col items-center justify-center text-neutral-500 pt-8 pb-4 mx-auto'>
        <div className="cursor-default flex flex-col items-center pt-2 text-sm text-center gap-y-4">
            <Image src="/logo.png" alt="logo" width={190} height={150} />
            <p>
              © {new Date().getFullYear()} All rights reserved - Stratogrid
            </p>
            {/* <p>
              Designed & Developed by{' '}
              <a
                href="https://aimankulay.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-emerald-500 font-bold text-white transition duration-300 ease-in-out"
              >
                Aiman Kulay
              </a>
            </p> */}
        </div>
    </div>
  )
}

export default Footer