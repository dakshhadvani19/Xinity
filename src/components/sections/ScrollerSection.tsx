"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function ScrollerSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  const cards = [
    {
      id: 1,
      image: "/Images/new1.jpg",
      title: "We back ethical alternatives",
      bgColor: "bg-[#F88539]", // Orange
      textColor: "text-black",
      imageClass: "rounded-[32px]",
      tilt: "-rotate-6",
    },
    {
      id: 2,
      image: "/Images/new2.jpg",
      title: "We surface unexpected insights",
      bgColor: "bg-[#2998FF]", // Blue
      textColor: "text-black",
      imageClass: "rounded-[32px]",
      tilt: "rotate-6",
    },
    {
      id: 3,
      image: "/Images/new3.jpg",
      title: "We mobilize community everywhere",
      bgColor: "bg-[#DDFF00]", // Yellow-Green
      textColor: "text-black",
      imageClass: "rounded-[32px]",
      tilt: "", // No tilt
    },
    {
      id: 4,
      image: "/Images/new5.jpg",
      title: "We co-create good technology",
      bgColor: "bg-[#00FF55]", // Green
      textColor: "text-black",
      imageClass: "rounded-[32px]",
      tilt: "", // No tilt
    },
    {
      id: 5,
      image: "/Images/new6.jpg",
      title: "We spotlight the front lines of digital culture",
      bgColor: "bg-[#00AAFF]", // Light Blue
      textColor: "text-black",
      imageClass: "rounded-[32px]",
      tilt: "-rotate-6",
    },
  ];

  // We duplicate the cards 3 times to create a seamless infinite scroll effect
  const extendedCards = [...cards, ...cards, ...cards];
  const [isAnimating, setIsAnimating] = useState(false);

  // We start at index 5 (the first card of the middle set)
  const [activeExtendedIndex, setActiveExtendedIndex] = useState(cards.length);

  // Update currentCardIndex based on activeExtendedIndex
  useEffect(() => {
    setCurrentCardIndex(activeExtendedIndex % cards.length);
  }, [activeExtendedIndex, cards.length]);

  useEffect(() => {
    if (scrollRef.current) {
      // Calculate exact position of the starting card
      const cardElements = scrollRef.current.querySelectorAll('.scroller-card');
      if (cardElements[activeExtendedIndex]) {
        const cardWidth = cardElements[0].clientWidth;
        const gap = 32;
        // initial instant scroll
        scrollRef.current.scrollTo({ left: (cardWidth + gap) * activeExtendedIndex, behavior: "auto" });
      }
    }
  }, []);

  const scrollToExactIndex = (index: number, smooth = true) => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.querySelector('.scroller-card')?.clientWidth || 400;
      const gap = 32;
      scrollRef.current.scrollTo({
        left: (cardWidth + gap) * index,
        behavior: smooth ? "smooth" : "auto"
      });
    }
  };

  const scrollLeftClick = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    
    const newIndex = activeExtendedIndex - 1;
    setActiveExtendedIndex(newIndex);
    scrollToExactIndex(newIndex, true);

    setTimeout(() => {
      // If we scrolled backwards into the first set, snap back to the middle set
      if (newIndex < cards.length) {
        const snapIndex = newIndex + cards.length;
        setActiveExtendedIndex(snapIndex);
        scrollToExactIndex(snapIndex, false);
      }
      setIsAnimating(false);
    }, 500); // 500ms is standard smooth scroll duration
  };

  const scrollRightClick = () => {
    if (isAnimating) return;
    setIsAnimating(true);

    const newIndex = activeExtendedIndex + 1;
    setActiveExtendedIndex(newIndex);
    scrollToExactIndex(newIndex, true);

    setTimeout(() => {
      // If we scrolled forwards into the third set, snap back to the middle set
      if (newIndex >= cards.length * 2) {
        const snapIndex = newIndex - cards.length;
        setActiveExtendedIndex(snapIndex);
        scrollToExactIndex(snapIndex, false);
      }
      setIsAnimating(false);
    }, 500);
  };

  return (
    <section className="w-full py-16 relative bg-background">
      <div
        ref={scrollRef}
        className="flex overflow-hidden gap-8 px-6 pb-12 max-w-[1440px] mx-auto"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {extendedCards.map((card, index) => (
          <div
            key={`${card.id}-${index}`}
            data-index={index % cards.length}
            className={`scroller-card w-[320px] min-w-[320px] md:w-[400px] md:min-w-[400px] flex-shrink-0 snap-center rounded-[32px] p-6 md:p-8 flex flex-col h-[500px] md:h-[600px] border-[3px] border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-transform hover:-translate-y-2 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] group ${card.bgColor} relative overflow-hidden`}
          >
            <div className={`w-full h-[60%] mb-6 relative z-10 overflow-hidden bg-white/20 p-2 rounded-[24px] ${card.tilt}`}>
              <div className={`relative w-full h-full overflow-hidden ${card.imageClass}`}>
                <div className={`absolute inset-0 w-full h-full ${card.tilt === "rotate-6" ? "-rotate-6 scale-110" : card.tilt === "-rotate-6" ? "rotate-6 scale-110" : "scale-105"}`}>
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </div>
            </div>

            <div className="flex-1 flex flex-col justify-between z-10">
              <h3 className={`text-2xl md:text-3xl font-bold font-serif leading-tight ${card.textColor}`}>
                {card.title}
              </h3>
            </div>
            
            {/* Overlay spiral SVG for effect on hover */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none z-0">
               <svg className="w-96 h-96 animate-[spin_10s_linear_infinite]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
                 <path d="M 50,50 m -5,0 a 5,5 0 1,0 10,0 a 15,15 0 1,1 -30,0 a 25,25 0 1,0 50,0 a 35,35 0 1,1 -70,0 a 45,45 0 1,0 90,0" />
               </svg>
             </div>
          </div>
        ))}
      </div>

      <div className="max-w-[1440px] mx-auto px-6 mt-4 flex justify-end items-center gap-4">
        <span className="font-bold text-lg font-serif">
          {currentCardIndex + 1} / {cards.length}
        </span>
        <button
          onClick={scrollLeftClick}
          className="p-3 bg-muted rounded-full hover:bg-black hover:text-white transition-colors border-2 border-black"
          aria-label="Scroll Left"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <button
          onClick={scrollRightClick}
          className="p-3 bg-[var(--mozilla-orange)] rounded-full hover:bg-black hover:text-white transition-colors border-2 border-black"
          aria-label="Scroll Right"
        >
          <ArrowRight className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
}
