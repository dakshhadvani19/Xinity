import React from "react";
import Link from "next/link";
import { ScrollerSection } from "@/components/sections/ScrollerSection";

export default function WhatWeDo() {
  return (
    <div className="bg-background text-foreground flex flex-col font-inter">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-16 md:py-24 px-6 relative " style={{ backgroundColor: "rgba(248, 133, 57)" }}>
          <div className="max-w-[1440px] mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl text-black mb-8 md:mb-12" >
              Ignite Innovation
            </h1>
            <p className="text-xl md:text-3xl font-bold text-black max-w-4xl tracking-wide">
              We empower developers and tech communities to build the future of technology, together.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="w-full py-20 md:py-32 px-6">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            
            {/* Left Column: Paragraphs */}
            <div className="space-y-8 text-lg md:text-xl text-muted-foreground font-medium leading-relaxed">
              <p>
                We imagine, co-create and mobilize to build a better technology future that serves and is shaped by the people who use it.
              </p>
              <p>
                Our collaborative approach demands that technology and systems need to be built together with the people they impact. That's why we build side by side with communities to build the digital future people hope for—and deserve.
              </p>
              <p>
                The next chapter of our open source legacy is to realize the Internet's positive potential today and prove that mission-first technology can win! We do this work for you and with you — join us today.
              </p>
            </div>

            {/* Right Column: Quote */}
            <div className="relative">
              <blockquote className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight italic">
                “At Xinity we are defiantly optimistic that the future of technology can be incredible—if we all roll up our sleeves to give our best together.”
              </blockquote>
              <p className="mt-8 text-xl font-bold text-muted-foreground">
                ~ Shivam Pandey
              </p>
            </div>
            
          </div>
        </section>

        {/* Scroller Section */}
        <ScrollerSection />
      </main>
    </div>
  );
}
