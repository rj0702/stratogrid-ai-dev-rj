import React from 'react';
import BookDemoButton from './BookDemoButton';

function CTA() {
  return (
    <div className="bg-black w-full p-8">
      <div className="flex flex-col justify-center items-center rounded-2xl bg-neutral-950 border border-neutral-800 max-w-6xl w-full mx-auto text-center py-10 md:py-12 gap-y-3 sm:gap-y-4 px-4 sm:px-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight text-white">
          Ready to get started?
        </h1>
        <p className="text-neutral-500 text-sm sm:text-base max-w-md sm:max-w-lg">
          Join us to never miss any information in your organization and turbo
          charge your work efficiency.
        </p>

        {/* <button
              className="bg-white text-black w-30 text-xs font-semibold py-2 px-4 hover:bg-neutral-200 rounded-md cursor-pointer"
              suppressHydrationWarning
            >
              Book a Demo
            </button> */}
            <BookDemoButton />
      </div>
    </div>
  );
}

export default CTA;
