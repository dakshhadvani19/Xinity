"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface NavigationLinkProps {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
}

export function NavigationLink({ href, children, onClick }: NavigationLinkProps) {
  return (
    <Link href={href} onClick={onClick} className="relative group text-foreground font-sans">
      <motion.span
        className="inline-block transition-colors duration-200 ease-in-out group-hover:text-mozilla-orange group-active:text-mozilla-orange"
      >
        {children}
      </motion.span>
      {/* Framer motion powers the underline slide-in instead of global CSS hover */}
      <motion.span
        className="absolute left-0 bottom-[-4px] w-full h-[1px] bg-mozilla-orange origin-left"
        initial={{ scaleX: 0, opacity: 0 }}
        whileHover={{ scaleX: 1, opacity: 1 }}
        whileTap={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
      />
    </Link>
  );
}
