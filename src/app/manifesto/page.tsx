import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Manifesto() {
  return (
    <div className="bg-background text-foreground flex flex-col font-inter min-h-screen">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-24 px-6 md:px-12 lg:px-24">
          <div className="max-w-[1200px] mx-auto pt-16 relative">
            
            {/* The Sunburst SVG */}
            <div className="absolute top-4 left-4 z-10 w-24 h-24">
              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-black">
                <path d="M 50 40 L 50 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M 45 42 L 30 15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M 38 45 L 20 28" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M 32 50 L 12 40" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M 55 42 L 70 15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M 62 45 L 80 28" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M 68 50 L 88 40" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>

            {/* The Yellow Box with cut-out */}
            <div className="relative w-full">
              {/* Main wide block */}
              <div className="bg-mozilla-yellow w-full relative z-0 pl-8 pr-12 py-8 md:py-12 min-h-[160px] flex items-center"
                   style={{
                     clipPath: "polygon(0 0, 95% 0, 95% 40%, 100% 40%, 100% 100%, 0 100%)"
                   }}
              >
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-black m-0 leading-tight">
                  Manifesto
                </h1>
              </div>
            </div>

          </div>
        </section>

        {/* Horizontal Layout Section */}
        <section className="w-full py-16 px-6 md:px-12 lg:px-24">
          <div className="max-w-[1200px] mx-auto">
            {/* The Container with Brutalist styling and right-side D shape */}
            <div className="flex flex-col lg:flex-row w-full items-stretch border-[3px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-[32px] lg:rounded-none lg:rounded-l-[32px] lg:rounded-r-[250px] overflow-hidden bg-white min-h-[400px]">
              
              {/* Left Image */}
              <div className="w-full lg:w-[35%] relative min-h-[250px] lg:min-h-full border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-black group overflow-hidden cursor-pointer">
                <Image 
                  src="/Images/Manifesto1.jpg" 
                  alt="Manifesto Event" 
                  fill 
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-110 group-active:scale-110" 
                />
                {/* Inverted Orange Triangle Overlay on top right of the image, full height */}
                <div className="absolute top-0 right-0 w-16 h-full text-mozilla-orange z-10">
                  <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full" preserveAspectRatio="none">
                    <polygon points="100,0 100,100 0,0" />
                  </svg>
                </div>
              </div>
              
              {/* Middle Orange Box */}
              <div className="w-full lg:w-[45%] bg-mozilla-orange p-10 md:p-14 flex flex-col justify-center border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-black z-10 relative">
                <div className="flex items-center gap-2 text-black font-bold text-sm tracking-widest uppercase mb-6">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
                    <path d="M4 4h16v16H4z" />
                    <path d="M4 12h16" />
                    <path d="M12 4v16" />
                  </svg>
                  Xinity Festival
                </div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-black leading-tight mb-8 max-w-lg">
                  Xinity Festival 2026: Get your early bird badges
                </h2>
                <Link href="#" className="flex items-center gap-2 text-black font-bold text-lg hover:underline group w-fit">
                  Join us October 28th-30th in Barcelona
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
                </Link>
              </div>

              {/* Right D-Shape with dots */}
              <div className="hidden lg:block lg:w-[20%] relative bg-white flex-shrink-0 z-0">
                <svg width="100%" height="100%" className="absolute inset-0 pointer-events-none">
                  <defs>
                    <pattern id="dotsPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                      <circle fill="#000" cx="4" cy="4" r="2.5"></circle>
                    </pattern>
                  </defs>
                  <rect x="0" y="0" width="100%" height="100%" fill="url(#dotsPattern)"></rect>
                </svg>
              </div>

            </div>
          </div>
        </section>

        {/* Horizontal Layout Section 2 (Inverted) */}
        <section className="w-full pb-24 px-6 md:px-12 lg:px-24">
          <div className="max-w-[1200px] mx-auto">
            {/* The Container with Brutalist styling and left-side D shape */}
            <div className="flex flex-col lg:flex-row w-full items-stretch border-[3px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-[32px] lg:rounded-none lg:rounded-r-[32px] lg:rounded-l-[250px] overflow-hidden bg-white min-h-[400px]">
              
              {/* Left D-Shape with dots */}
              <div className="hidden lg:block lg:w-[20%] relative bg-white flex-shrink-0 z-0">
                <svg width="100%" height="100%" className="absolute inset-0 pointer-events-none">
                  <defs>
                    <pattern id="dotsPattern2" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                      <circle fill="#000" cx="4" cy="4" r="2.5"></circle>
                    </pattern>
                  </defs>
                  <rect x="0" y="0" width="100%" height="100%" fill="url(#dotsPattern2)"></rect>
                </svg>
              </div>

              {/* Middle Blue Box */}
              <div className="w-full lg:w-[45%] bg-mozilla-blue p-10 md:p-14 flex flex-col justify-center border-y-[3px] lg:border-y-0 lg:border-x-[3px] border-black z-10 relative">
                <div className="flex items-center gap-2 text-black font-bold text-sm tracking-widest uppercase mb-6">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" strokeLinejoin="miter">
                    <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                    <polyline points="2 17 12 22 22 17"></polyline>
                    <polyline points="2 12 12 17 22 12"></polyline>
                  </svg>
                  Be Inspired
                </div>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-black leading-tight mb-8 max-w-lg">
                  Nothing Personal: A counterculture magazine for independent thinkers
                </h2>
                <Link href="#" className="flex items-center gap-2 text-black font-bold text-lg hover:underline group w-fit">
                  Read from the front lines of digital culture
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
                </Link>
              </div>

              {/* Right Image */}
              <div className="w-full lg:w-[35%] relative min-h-[250px] lg:min-h-full group overflow-hidden cursor-pointer border-t-[3px] lg:border-t-0 border-black">
                <Image 
                  src="/Images/Manifesto2.jpg" 
                  alt="Nothing Personal" 
                  fill 
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-110 group-active:scale-110" 
                />
                {/* Inverted Blue Triangle Overlay on top left of the image, full height */}
                <div className="absolute top-0 left-0 w-16 h-full text-mozilla-blue z-10">
                  <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full" preserveAspectRatio="none">
                    <polygon points="0,0 0,100 100,0" />
                  </svg>
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
