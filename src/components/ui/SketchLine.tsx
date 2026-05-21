"use client";

import React from "react";

export function SketchLine() {
  return (
    <div className="w-full flex justify-center py-12 px-6">
      <svg className="w-full max-w-[1200px] h-auto" viewBox="0 0 1200 100" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
        <defs>
          <filter id="graphite-texture" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>

        <g filter="url(#graphite-texture)" fill="none" strokeLinecap="round" strokeLinejoin="round">
          
          {/* Subtle multiple stroke effect for hand-drawn look */}
          <path d="M 0 30 L 400 30 C 450 30, 480 90, 520 90 C 560 90, 550 10, 600 10 C 650 10, 640 90, 680 90 C 720 90, 750 30, 800 30 L 1200 30" 
            stroke="#1a1a1a" strokeWidth="1.5" opacity="0.4"
          />
          
          <path d="M 0 31 L 398 31 C 448 31, 478 88, 518 88 C 558 88, 552 12, 602 12 C 652 12, 638 88, 678 88 C 718 88, 752 31, 802 31 L 1200 31" 
            stroke="#1a1a1a" strokeWidth="2" opacity="0.5"
          />
          
          {/* Main stroke with the deep roller coaster V loop */}
          <path d="
              M 0 30 
              L 405 30 
              C 455 30, 485 95, 525 95 
              C 575 95, 545 5, 600 5 
              C 655 5, 625 95, 675 95 
              C 715 95, 745 30, 795 30 
              L 1200 30" 
            stroke="#1a1a1a" strokeWidth="2.5" opacity="0.9"
          />
          
          {/* A few scattered dust/texture lines along the path */}
          <path d="M 100 29 L 300 29 M 400 32 L 450 32 M 750 29 L 900 29 M 1000 31 L 1100 31" stroke="#1a1a1a" strokeWidth="1" opacity="0.5" />

        </g>
      </svg>
    </div>
  );
}
