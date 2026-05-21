"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { CustomLocalVideoPlayer } from "@/components/ui/CustomLocalVideoPlayer";

const cards = [
  {
    id: 0,
    category: "Get your idea funded",
    title: "Building a better tech future? We'll fund you.",
    description: "Our grantmaking supports changemakers building better. We're looking for innovators who are building the alternatives a better future demands. We support great ideas to scale without compromise.",
    action: "Get Funded \u2192",
    img: "/i1.jpg",
    bgColor: "bg-[var(--mozilla-orange)]",
    textColor: "text-white",
    activeTextColor: "text-white",
    imageRadius: "rounded-t-[80px] md:rounded-t-[100px] rounded-b-2xl",
    isVideo: true,
  },
  {
    id: 1,
    category: "Be part of our community",
    title: "Join us in Barcelona",
    description: "Our tech future is not inevitable\u2014it's a design choice. And we can choose differently together. Join us at Mozilla Festival to build a tech future\u2014Powered by people. Open by design.",
    action: "Come to MozFest \u2192",
    img: "/i2.jpg",
    bgColor: "bg-[var(--mozilla-yellow)]",
    textColor: "text-black",
    activeTextColor: "text-black",
    imageRadius: "rounded-l-[16rem] rounded-r-2xl",
  },
  {
    id: 2,
    category: "for a better internet",
    title: "",
    description: "Mozilla Foundation's Executive Director Nabiha Syed on why she is defiantly optimistic that the future can be good\u2014and we all need to roll up our sleeves to make it happen together.",
    action: "",
    img: "/i3.jpg",
    bgColor: "bg-[#1B3629]",
    textColor: "text-[#F1F1EB]",
    activeTextColor: "text-[#F1F1EB]",
    imageRadius: "rounded-tr-[16rem] rounded-bl-[16rem] rounded-tl-2xl rounded-br-2xl",
  }
];

export function StackedAccordion() {
  const [activeCard, setActiveCard] = useState(0);
  const [playingVideo, setPlayingVideo] = useState(false);

  useEffect(() => {
    const handleSearchFocus = (e: any) => {
      const element = e.detail?.element as HTMLElement;
      if (!element) return;
      
      const cardParent = element.closest('[data-accordion-index]');
      if (cardParent) {
        const index = parseInt(cardParent.getAttribute('data-accordion-index') || '0', 10);
        setActiveCard(index);
      }
    };
    
    window.addEventListener('search-match-focus', handleSearchFocus);
    return () => window.removeEventListener('search-match-focus', handleSearchFocus);
  }, []);

  return (
    <section className="w-full max-w-[1440px] mx-auto px-6 py-12 h-[600px] md:h-[650px] overflow-hidden mb-24">
      <div className="flex w-full h-full gap-4 relative">
        {cards.map((card, index) => {
          const isActive = activeCard === index;

          return (
            <div
              key={card.id}
              onClick={() => {
                if (activeCard !== index) {
                  setActiveCard(index);
                  setPlayingVideo(false);
                }
              }}
              data-accordion-index={index}
              className={cn(
                "relative h-full rounded-[24px] overflow-hidden cursor-pointer flex-shrink-0 origin-left",
                "transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]",
                card.bgColor,
                isActive ? "flex-grow md:w-[75%] lg:w-[80%] cursor-default" : "w-[60px] sm:w-[80px] md:w-[100px] flex-none hover:opacity-95"
              )}
            >
              {/* === INACTIVE STRIPE (VERTICAL TEXT & ICON) === */}
              <div 
                className={cn(
                  "absolute inset-0 flex flex-col items-center py-6 px-2 md:px-4",
                  "transition-opacity duration-300",
                  isActive ? "opacity-0 pointer-events-none delay-0" : "opacity-100 delay-300",
                  index % 2 === 0 ? "justify-start" : "justify-end"
                )}
              >
                {/* Vertical Category Text */}
                <div className={cn("flex-grow flex items-center justify-center relative w-full overflow-hidden", index % 2 === 0 ? "order-2 mt-4" : "order-1 mb-4 mt-4")}>
                  <span 
                    className={cn(
                      "whitespace-nowrap uppercase font-semibold text-sm md:text-base tracking-wider rotate-180",
                      card.textColor
                    )}
                    style={{ writingMode: 'vertical-rl' }}
                  >
                    {card.category}
                  </span>
                </div>
                
                {/* Image Thumbnail (Unique Shape) */}
                <div className={cn("w-16 h-16 md:w-20 md:h-20 overflow-hidden border-2 border-white/20 flex-shrink-0 relative group pointer-events-auto transition-all", card.imageRadius, index % 2 === 0 ? "order-1 mb-auto" : "order-2 mt-auto")}>
                   <Image 
                     src={card.img} 
                     alt={card.category}
                     fill
                     sizes="80px"
                     className="object-cover transition-transform duration-500 group-hover:scale-110"
                   />
                </div>
              </div>

              {/* === ACTIVE FULL CARD (2-COLUMN LAYOUT) === */}
              <div 
                className={cn(
                  "absolute inset-0 flex flex-col md:flex-row w-full h-full p-4 md:p-8 md:pl-10",
                  "transition-opacity duration-300",
                  isActive && !(playingVideo && card.isVideo) ? "opacity-100 delay-300" : "opacity-0 pointer-events-none delay-0"
                )}
                style={{ width: '100%', minWidth: '800px' }}
              >
                {/* Loopy Scribble at bottom-right of Orange Card */}
                {card.id === 0 && isActive && (
                  <svg className="absolute bottom-6 right-6 w-32 h-16 text-black pointer-events-none z-30 opacity-80" viewBox="0 0 100 50" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M 5,35 Q 25,35 25,15 Q 25,5 35,10 Q 45,15 35,35 Q 25,55 45,45 Q 65,35 60,15 Q 55,5 70,10 Q 80,15 70,35 Q 60,55 95,45" />
                  </svg>
                )}
                {/* Left Content Column */}
                <div className="w-full md:w-1/2 flex flex-col justify-center pr-8 h-full relative z-20">
                  <span className={cn("uppercase text-sm font-semibold tracking-wide mb-6 flex items-center gap-2 relative w-max", card.activeTextColor)}>
                    <span className="relative z-10">{card.category}</span>
                  </span>
                  
                  {card.title && (
                    <h2 className={cn("text-5xl md:text-6xl font-bold font-serif mb-6 leading-[1.1] relative z-10", card.activeTextColor)}>
                      {card.title}
                    </h2>
                  )}
                  
                  <p className={cn("text-lg md:text-xl font-medium mb-10 leading-snug relative z-10", card.activeTextColor, card.id === 2 ? "text-3xl leading-tight md:text-4xl" : "")}>
                    {card.description}
                  </p>
                  
                  {card.action && (
                    <a href="#" className={cn("text-xl md:text-2xl font-bold inline-flex flex-col relative w-max transition-all duration-300 hover:scale-110 origin-left group z-10", card.activeTextColor)}>
                      <span className="flex items-center gap-2">
                        {card.action.replace(' \u2192', '')}
                        <span className="transition-transform duration-300 group-hover:translate-x-2">
                          &rarr;
                        </span>
                      </span>
                      <svg className="w-full h-[6px] mt-1 text-current group-hover:scale-x-110 transition-transform duration-300 origin-left" viewBox="0 0 100 10" preserveAspectRatio="none">
                        <path d="M0,5 Q20,0 40,6 T100,5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                      </svg>
                    </a>
                  )}

                  {/* === SKETCHES OVER LEFT COLUMN === */}

                  {/* Card 2: Wavy Lines over text */}
                  {card.id === 2 && isActive && (
                    <svg className="absolute top-1/4 right-0 w-32 h-20 text-[#F1F1EB] pointer-events-none z-30 opacity-40" viewBox="0 0 100 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M 0,10 Q 25,0 50,10 T 100,10 M 0,20 Q 25,10 50,20 T 100,20 M 0,30 Q 25,20 50,30 T 100,30" />
                    </svg>
                  )}
                </div>
                
                {/* Right Image/Media Column */}
                <div className="hidden md:block w-1/2 h-full relative group">
                  <div className={cn("absolute inset-0 overflow-hidden shadow-sm transition-all", card.imageRadius)}>
                    <Image 
                      src={card.img} 
                      alt={card.title || card.category}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className={cn(
                        "object-cover transition-transform duration-[1000ms] ease-[cubic-bezier(0.25,1,0.5,1)]",
                        isActive ? "scale-100" : "scale-50",
                        "group-hover:scale-105"
                      )}
                      priority={isActive}
                    />
                    {card.isVideo && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div 
                          className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-105 transition-transform"
                          onClick={(e) => {
                            e.stopPropagation();
                            setPlayingVideo(true);
                          }}
                        >
                          <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-[#1B3629] border-b-[12px] border-b-transparent ml-1" />
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* === SKETCHES OVER RIGHT COLUMN === */}
                  {/* Card 0: Corona Sunburst at top-right of image */}
                  {card.id === 0 && isActive && (
                    <svg className="absolute -top-8 -right-8 w-24 h-24 text-black pointer-events-none z-30" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                      <path d="M 20,80 L 10,40 M 30,70 L 30,20 M 40,70 L 60,15 M 50,75 L 90,30 M 50,85 L 95,65 M 40,90 L 80,95" />
                    </svg>
                  )}


                  {/* Card 2: Spiral accent top-right */}
                  {card.id === 2 && isActive && (
                    <svg className="absolute -top-10 -right-10 w-32 h-32 text-[#F1F1EB] pointer-events-none z-30 opacity-60" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M 50,50 m -5,0 a 5,5 0 1,0 10,0 a 15,15 0 1,1 -30,0 a 25,25 0 1,0 50,0 a 35,35 0 1,1 -70,0 a 45,45 0 1,0 90,0" />
                    </svg>
                  )}
                </div>
              </div>

              {/* === VIDEO PLAYER === */}
              {card.isVideo && isActive && playingVideo && (
                <div className="absolute inset-0 z-50 w-full h-full bg-black animate-in fade-in duration-500">
                  <CustomLocalVideoPlayer 
                    videoUrl="/VideoFirstPart.mp4" 
                    onClose={() => setPlayingVideo(false)} 
                  />
                </div>
              )}

            </div>
          );
        })}
      </div>
    </section>
  );
}
