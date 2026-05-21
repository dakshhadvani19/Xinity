"use client";

import React, { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";

// Helper component for counting up numbers
const CountUp = ({ end, duration = 3000, suffix = "" }: { end: number, duration?: number, suffix?: string }) => {
  const [count, setCount] = useState(1);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      // Easing function (easeOutExpo)
      const easeOut = percentage === 1 ? 1 : 1 - Math.pow(2, -10 * percentage);
      
      setCount(Math.floor(1 + (end - 1) * easeOut));

      if (percentage < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, isInView]);

  return <span ref={ref}>{count}{suffix}</span>;
};

export function CommunityStats() {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-6 py-24 bg-background">
      <h2 className="text-4xl md:text-5xl font-heading font-bold text-black mb-16">
        Community Stats
      </h2>
      
      <div className="flex flex-col md:flex-row gap-12 justify-between items-center md:items-start w-full">
        
        {/* Card 1: Orange Blob */}
        <div className="flex flex-col items-center flex-1 max-w-[320px]">
          <div className="w-full aspect-square relative flex items-center justify-center mb-6">
            <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full text-[#ff7139]">
              <path 
                fill="currentColor" 
                d="M 40 100 C 40 40, 90 20, 150 40 C 190 50, 190 120, 180 160 C 170 190, 80 180, 50 150 C 30 130, 40 120, 40 100 Z" 
              />
            </svg>
            <span className="relative z-10 text-5xl md:text-6xl font-heading font-bold text-black">
              1
            </span>
          </div>
          <p className="text-center font-bold text-2xl md:text-3xl leading-tight px-4 text-black">
            Number of<br/>hackathon
          </p>
        </div>

        {/* Card 2: Yellow Trapezoid */}
        <div className="flex flex-col items-center flex-1 max-w-[320px]">
          <div className="w-full aspect-square relative flex items-center justify-center mb-6">
            <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full text-[#ffc82e]">
              <path 
                fill="currentColor" 
                d="M 30 30 L 170 20 L 180 150 L 20 170 Z" 
              />
            </svg>
            <span className="relative z-10 text-5xl md:text-6xl font-heading font-bold text-black">
              <CountUp end={200} suffix="+" />
            </span>
          </div>
          <p className="text-center font-bold text-2xl md:text-3xl leading-tight px-4 text-black">
            Connected with<br/>students
          </p>
        </div>

        {/* Card 3: Blue Rounded */}
        <div className="flex flex-col items-center flex-1 max-w-[450px]">
          <div className="w-full aspect-square max-w-[320px] relative flex items-center justify-center mb-6">
            <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full text-[#00d3ff]">
              <path 
                fill="currentColor" 
                d="M 20 20 L 150 30 C 180 30, 190 60, 180 120 L 170 180 L 10 160 Z" 
              />
            </svg>
            <span className="relative z-10 text-5xl md:text-6xl font-heading font-bold text-black">
              <CountUp end={25} duration={1500} suffix="+" />
            </span>
          </div>
          <p className="text-center font-bold text-2xl md:text-3xl leading-tight px-4 text-black">
            Volunteers in our way of building world&apos;s largest product oriented tech community
          </p>
        </div>

      </div>
    </section>
  );
}
