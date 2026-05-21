"use client";

import React from "react";
import { motion } from "framer-motion";

interface EditorialCardProps {
  title: string;
  excerpt: string;
  tag: string;
}

export function EditorialCard({ title, excerpt, tag }: EditorialCardProps) {
  return (
    <motion.article 
      className="group flex flex-col p-8 bg-card border-[3px] border-border bg-white"
      // Brutalist box-shadow offset on hover managed by Framer Motion
      whileHover={{ 
        boxShadow: "8px 8px 0px 0px rgba(0, 0, 0, 1)",
        y: -2, 
        x: -2 
      }}
      initial={{ boxShadow: "0px 0px 0px 0px rgba(0, 0, 0, 1)" }}
      transition={{ duration: 0.2, ease: "easeInOut" }}
    >
      <div className="mb-4">
        <span className="inline-block px-4 py-1 text-sm font-bold bg-mozilla-yellow border-[2px] border-border text-foreground">
          {tag}
        </span>
      </div>
      
      <motion.h3 
        className="relative text-2xl lg:text-3xl font-heading font-bold mb-2 cursor-pointer w-fit"
        whileHover="hover"
      >
        {title}
        {/* Thick underline block appearing on hover using Framer Motion */}
        <motion.span 
          className="absolute left-0 -bottom-1 w-full h-[4px] bg-mozilla-orange origin-left z-[-1]"
          variants={{
            hover: { scaleX: 1, y: 0 }
          }}
          initial={{ scaleX: 0, y: 4 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
        />
      </motion.h3>
      
      <p className="text-muted-foreground mt-4 font-sans line-clamp-3">
        {excerpt}
      </p>
      
      <motion.button
        className="mt-8 px-8 py-3 bg-primary text-primary-foreground font-bold border-[2px] border-border w-max transition-colors"
        whileHover={{ 
          backgroundColor: "var(--color-mozilla-orange)",
          color: "white"
        }}
        transition={{ duration: 0.15 }}
      >
        Read Article
      </motion.button>
    </motion.article>
  );
}
