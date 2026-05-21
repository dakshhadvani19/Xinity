"use client";

import React from "react";
import { motion } from "framer-motion";

interface XinityLogoProps {
  className?: string;
  animate?: boolean;
  showText?: boolean;
}

export function XinityLogo({ className = "", animate = false, showText = true }: XinityLogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* X Filling Coloring Logo — same as footer */}
      <svg
        width="40"
        height="40"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* The main X shape — two diagonal bands */}
        <motion.path
          d="M 0 0 L 30 0 L 100 100 L 70 100 Z"
          fill="currentColor"
          initial={{ opacity: animate ? 0 : 1 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
        />
        <motion.path
          d="M 100 0 L 70 0 L 0 100 L 30 100 Z"
          fill="currentColor"
          initial={{ opacity: animate ? 0 : 1 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.2 }}
        />
        {/* Top triangle — Yellow */}
        <motion.path
          d="M 30 0 L 70 0 L 50 25 Z"
          fill="#ffc82e"
          initial={{ opacity: animate ? 0 : 1 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.3 }}
        />
        {/* Bottom triangle — Red */}
        <motion.path
          d="M 30 100 L 70 100 L 50 75 Z"
          fill="#ff2a2a"
          initial={{ opacity: animate ? 0 : 1 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.35 }}
        />
        {/* Left triangle — Blue */}
        <motion.path
          d="M 0 0 L 0 100 L 25 50 Z"
          fill="#00d3ff"
          initial={{ opacity: animate ? 0 : 1 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.4 }}
        />
        {/* Right triangle — Orange */}
        <motion.path
          d="M 100 0 L 100 100 L 75 50 Z"
          fill="#ff7139"
          initial={{ opacity: animate ? 0 : 1 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.45 }}
        />
      </svg>
      {/* Brand Text via XML/SVG */}
      {showText && (
        <svg height="40" width="180" viewBox="0 0 180 40" className="shrink-0 overflow-visible font-heading font-bold uppercase tracking-tight">
          <text x="0" y="16" fontSize="15" fill="currentColor">
            <tspan fill="var(--color-mozilla-deep-blue)">X</tspan>inity H<tspan fill="var(--color-mozilla-yellow)">a</tspan>ck<tspan fill="var(--color-mozilla-blue)">a</tspan>th<tspan fill="var(--color-mozilla-orange)">o</tspan>n
          </text>
          <text x="0" y="34" fontSize="15" fill="currentColor">
            C<tspan fill="var(--color-mozilla-green)">o</tspan>mmunity
          </text>
        </svg>
      )}
    </div>
  );
}
