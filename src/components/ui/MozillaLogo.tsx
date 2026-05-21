"use client";

import React from "react";
import { motion } from "framer-motion";

interface MozillaLogoProps {
  className?: string;
  animate?: boolean;
  showText?: boolean;
}

export function MozillaLogo({ className = "", animate = false, showText = true }: MozillaLogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* M Filling Coloring Logo */}
      <svg 
        width="40" 
        height="40" 
        viewBox="0 0 40 40" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* Background Fills */}
        <motion.path 
          d="M4 4H14.5V36H4V4Z" 
          fill="var(--color-mozilla-deep-blue)"
          initial={{ y: animate ? 40 : 0 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
        />
        <motion.path 
          d="M14.5 4L20 18L17.5 30L12 16V4H14.5Z" 
          fill="var(--color-mozilla-orange)"
          initial={{ y: animate ? -40 : 0 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
        />
        <motion.path 
          d="M20 18L25.5 4H36V16L22.5 30L20 18Z" 
          fill="var(--color-mozilla-yellow)"
          initial={{ y: animate ? 40 : 0 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.3 }}
        />
        {/* Heavy Black Outline */}
        <path d="M4 36V4H14.5L20 18L25.5 4H36V36H28V16L22.5 30H17.5L12 16V36H4Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="miter"/>
      </svg>
      {/* Brand Text */}
      {showText && (
        <div className="flex flex-col font-heading font-bold text-[1.125rem] leading-[1] tracking-tight uppercase">
          <span>Mozilla</span>
          <span>Foundation</span>
        </div>
      )}
    </div>
  );
}
