"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const ArrowGraphIcon = () => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute bottom-6 right-6">
    <path d="M10 80 L35 45 L50 65 L85 20" stroke="black" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M70 20 L85 20 L85 35" stroke="black" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="85" cy="20" r="4" fill="black" />
  </svg>
);

const StaircaseIcon = () => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute bottom-6 right-6">
    <path d="M10 80 L40 80 L40 60 L60 60 L60 40 L80 40 L80 20" stroke="black" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SparkIcon = () => (
  <svg width="80" height="80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute bottom-6 right-6">
    <path d="M50 20 L50 80" stroke="black" strokeWidth="3" strokeLinecap="round"/>
    <path d="M20 50 L80 50" stroke="black" strokeWidth="3" strokeLinecap="round"/>
    <path d="M30 30 L70 70" stroke="black" strokeWidth="3" strokeLinecap="round"/>
    <path d="M30 70 L70 30" stroke="black" strokeWidth="3" strokeLinecap="round"/>
  </svg>
);

// We need slightly skewed cards
// Re-checking the video, the cards look like standard rectangles but with a slight rotation!
// Card 1: `rotate-[-2deg]`
// Card 2: `rotate-[1deg]`
// Card 3: `rotate-[-1deg]`
// Hover effect: Solid brutalist shadow `shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]` and `translate-y-[-4px]` `translate-x-[-4px]`
// And slightly smooth transition.
// But they also have distinct sizes or responsive flex? Flex-1 should work.

export function ActionCards() {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-6 py-24 bg-background">
      <div className="flex flex-col lg:flex-row gap-6 justify-center items-stretch w-full">
        
        {/* Card 1 */}
        <Link href="#" className="group flex-1 flex flex-col justify-between bg-[#00d3ff] border-[3px] border-black rounded-tr-[40px] rounded-bl-[40px] p-8 min-h-[300px] relative transition-all duration-300 hover:rotate-3 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] -rotate-1 origin-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-black leading-tight pr-4">
            We&apos;re building alternative digital futures
          </h2>
          <ArrowGraphIcon />
        </Link>

        {/* Card 2 */}
        <Link href="#" className="group flex-1 flex flex-col justify-between bg-[#53e17c] border-[3px] border-black rounded-tl-[40px] rounded-br-[40px] p-8 min-h-[300px] relative transition-all duration-300 hover:-rotate-3 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rotate-1 origin-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-black leading-tight pr-4">
            Tech education that empowers, for everyone
          </h2>
          <StaircaseIcon />
        </Link>

        {/* Card 3 */}
        <Link href="#" className="group flex-1 flex flex-col justify-between bg-[#ffc82e] border-[3px] border-black rounded-tr-[40px] rounded-bl-[40px] p-8 min-h-[300px] relative transition-all duration-300 hover:rotate-3 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] -rotate-1 origin-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-black leading-tight pr-4">
            Powered by our people and purpose
          </h2>
          <SparkIcon />
        </Link>

      </div>
    </section>
  );
}
