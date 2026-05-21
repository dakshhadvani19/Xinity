"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "framer-motion";
import { NavigationLink } from "./NavigationLink";
import { XinityLogo } from "../ui/XinityLogo";

export function Header() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [matchCount, setMatchCount] = useState(0);
  const [currentMatchIndex, setCurrentMatchIndex] = useState(-1);
  const matchesRef = useRef<HTMLElement[]>([]);
  const router = useRouter();
  const [showLogo, setShowLogo] = useState(false);
  const [hasSignedUp, setHasSignedUp] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const signedUp = localStorage.getItem("hasSignedUp");
      if (signedUp === "true") {
        setHasSignedUp(true);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("hasSignedUp");
    setHasSignedUp(false);
    window.location.reload();
  };

  const pathname = usePathname();

  useEffect(() => {
    const titleEl = document.getElementById('main-hero-title');
    if (!titleEl) {
      setShowLogo(true);
      return;
    }

    // Immediately hide logo if we are on the homepage
    if (pathname === '/') {
      setShowLogo(false);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && entry.boundingClientRect.bottom < 100) {
          setShowLogo(true);
        } else {
          setShowLogo(false);
        }
      },
      { root: null, threshold: 0, rootMargin: "-80px 0px 0px 0px" }
    );

    observer.observe(titleEl);
    return () => observer.disconnect();
  }, [pathname]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 100 && !isScrolled) {
      setIsScrolled(true);
    } else if (latest <= 100 && isScrolled) {
      setIsScrolled(false);
    }
  });

  const clearHighlights = useCallback(() => {
    if (typeof document === 'undefined') return;
    const marks = document.querySelectorAll('.search-highlight');
    marks.forEach(mark => {
      const parent = mark.parentNode;
      if (parent) {
        parent.replaceChild(document.createTextNode(mark.textContent || ''), mark);
        parent.normalize();
      }
    });
    matchesRef.current = [];
    setMatchCount(0);
    setCurrentMatchIndex(-1);
  }, []);

  const handleSearch = useCallback((query: string) => {
    clearHighlights();
    
    if (!query.trim()) return;
    
    const container = document.body;
    const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escapedQuery})`, 'gi');
    
    const textNodes: Node[] = [];
    const walk = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
      acceptNode: (node) => {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        const tag = parent.tagName.toLowerCase();
        if (tag === 'script' || tag === 'style' || tag === 'noscript') return NodeFilter.FILTER_REJECT;
        if (parent.closest('.search-overlay-container')) {
           return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    let currentNode;
    while ((currentNode = walk.nextNode())) {
      textNodes.push(currentNode);
    }

    const newMatches: HTMLElement[] = [];
    
    textNodes.forEach(node => {
      if (node.nodeValue && regex.test(node.nodeValue)) {
        const fragment = document.createDocumentFragment();
        let lastIndex = 0;
        
        node.nodeValue.replace(regex, (match, p1, offset) => {
          const textBefore = node.nodeValue!.substring(lastIndex, offset);
          if (textBefore) {
            fragment.appendChild(document.createTextNode(textBefore));
          }
          const mark = document.createElement('mark');
          mark.className = 'search-highlight bg-mozilla-yellow text-black px-1 rounded-sm transition-all duration-200';
          mark.textContent = match;
          newMatches.push(mark);
          fragment.appendChild(mark);
          lastIndex = offset + match.length;
          return match;
        });
        
        const textAfter = node.nodeValue.substring(lastIndex);
        if (textAfter) {
          fragment.appendChild(document.createTextNode(textAfter));
        }
        
        if (node.parentNode) {
          node.parentNode.replaceChild(fragment, node);
        }
      }
    });
    
    matchesRef.current = newMatches;
    setMatchCount(newMatches.length);
    if (newMatches.length > 0) {
      setCurrentMatchIndex(0);
      scrollToMatch(0, newMatches);
    }
  }, [clearHighlights]);

  useEffect(() => {
    const timer = setTimeout(() => {
      handleSearch(searchQuery);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery, handleSearch]);

  useEffect(() => {
    if (!isSearchOpen) {
      clearHighlights();
      setSearchQuery("");
      return;
    }

    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsSearchOpen(false);
      } else if (event.key === "Enter") {
        event.preventDefault();
        handleNextMatch(event as any);
      }
    };

    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  }, [isSearchOpen, clearHighlights]);

  const scrollToMatch = (index: number, matchArray = matchesRef.current) => {
    if (index >= 0 && index < matchArray.length) {
      matchArray.forEach(m => {
        m.classList.remove('ring-2', 'ring-black', 'ring-offset-2', 'scale-110', 'z-10', 'relative', 'bg-mozilla-orange', 'text-white', 'bg-white');
        m.classList.add('bg-mozilla-yellow', 'text-black');
      });
      
      const activeMatch = matchArray[index];
      activeMatch.classList.remove('bg-mozilla-yellow', 'text-black');
      
      let isOrangeBg = false;
      let el: HTMLElement | null = activeMatch.parentElement;
      while (el && el !== document.body) {
        if (el.classList.contains('bg-[var(--mozilla-orange)]')) {
          isOrangeBg = true;
          break;
        }
        const bg = window.getComputedStyle(el).backgroundColor;
        if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
          const rgbMatch = bg.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
          if (rgbMatch) {
            const r = parseInt(rgbMatch[1], 10);
            const g = parseInt(rgbMatch[2], 10);
            const b = parseInt(rgbMatch[3], 10);
            if (r > 200 && g > 60 && g < 160 && b < 80) {
              isOrangeBg = true;
            }
          }
          break;
        }
        el = el.parentElement;
      }

      if (isOrangeBg) {
        activeMatch.classList.add('bg-white', 'text-black', 'ring-2', 'ring-black', 'ring-offset-2', 'scale-110', 'z-10', 'relative');
      } else {
        activeMatch.classList.add('bg-mozilla-orange', 'text-white', 'ring-2', 'ring-black', 'ring-offset-2', 'scale-110', 'z-10', 'relative');
      }
      
      activeMatch.scrollIntoView({ behavior: 'smooth', block: 'center' });
      
      // Dispatch event to allow UI components (like Accordions) to open
      window.dispatchEvent(new CustomEvent('search-match-focus', {
        detail: { element: activeMatch }
      }));
    }
  };

  const handleNextMatch = (e?: React.MouseEvent | KeyboardEvent) => {
    e?.preventDefault();
    if (matchesRef.current.length > 0) {
      const nextIndex = (currentMatchIndex + 1) % matchesRef.current.length;
      setCurrentMatchIndex(nextIndex);
      scrollToMatch(nextIndex);
    }
  };

  const handlePrevMatch = (e?: React.MouseEvent | KeyboardEvent) => {
    e?.preventDefault();
    if (matchesRef.current.length > 0) {
      const prevIndex = (currentMatchIndex - 1 + matchesRef.current.length) % matchesRef.current.length;
      setCurrentMatchIndex(prevIndex);
      scrollToMatch(prevIndex);
    }
  };

  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleNextMatch();
  };

  return (
    <>
      <header className="sticky top-0 z-[1000] w-full bg-background transition-all duration-300">
        <div className="max-w-[1440px] mx-auto px-6 h-20 flex items-center justify-between relative">
          
          {/* Left: Logo - Appears on scroll */}
          <div className="flex-1 flex items-center overflow-hidden">
            <AnimatePresence>
              {showLogo && (
                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 50, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="whitespace-nowrap"
                >
                  <Link href="/" className="mr-8 inline-flex items-center justify-center cursor-pointer">
                    <div>
                      <XinityLogo showText={true} />
                    </div>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Center: Navigation Links (Desktop) */}
          <nav className="absolute left-1/2 -translate-x-1/2 hidden lg:flex items-center gap-8 text-[1.125rem] font-bold z-[1001] h-full">
            {/* Step 5: Dropdown menu for What We Do */}
            <div className="flex items-center gap-1 group/dropdown relative cursor-pointer hover:text-mozilla-orange transition-colors h-20">
              <NavigationLink href="/what-we-do">What We Do</NavigationLink>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="transition-transform duration-200 group-hover/dropdown:scale-110">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
              {/* Dropdown Box */}
              <div className="absolute top-[100%] left-0 w-64 bg-background text-foreground border-2 border-border shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] opacity-0 invisible group-hover/dropdown:opacity-100 group-hover/dropdown:visible transition-all duration-200 flex flex-col z-[1002]">
                <Link href="/what-we-do/organise-hackathons" className="p-4 border-b-2 border-border hover:bg-mozilla-yellow hover:text-black transition-colors font-medium">Organise Hackathons</Link>
                <Link href="#" className="p-4 hover:bg-mozilla-green hover:text-black transition-colors font-medium">Provide Oppurtunities</Link>
              </div>
            </div>
            <div className="h-20 flex items-center">
              <NavigationLink href="#">Meet Xinity</NavigationLink>
            </div>
            <div className="h-20 flex items-center">
              <NavigationLink href="/manifesto">Manifesto</NavigationLink>
            </div>
            {/* Step 2: Add Join Us to navbar */}
            <div className="h-20 flex items-center">
              <NavigationLink href="#">Join Us</NavigationLink>
            </div>
          </nav>

          {/* Right: Actions */}
          <div className="flex-1 flex justify-end items-center gap-6">
            {/* Search Button (Visual Only) */}
            <div className="relative flex flex-col justify-center h-20">
              <button 
                className="text-foreground hover:text-mozilla-orange transition-colors flex items-center justify-center relative w-8 h-8 group"
                onClick={() => {
                  if (isSearchOpen) {
                    setIsSearchOpen(false);
                  } else {
                    setSearchQuery("");
                    setIsSearchOpen(true);
                  }
                }}
              >
                {isSearchOpen ? (
                  <>
                    <svg className="transition-transform duration-200 group-hover:scale-110" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                    <span className="absolute -bottom-2 w-[24px] h-[2px] bg-[#d74000]"></span>
                  </>
                ) : (
                  <svg className="transition-transform duration-200 group-hover:scale-110" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" strokeLinejoin="miter">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  </svg>
                )}
              </button>
            </div>

            {hasSignedUp && (
              <div className="relative flex flex-col justify-center h-20 group/logout">
                <button
                  onClick={handleLogout}
                  className="text-foreground hover:text-mozilla-orange transition-colors flex items-center justify-center relative w-8 h-8"
                  aria-label="Logout"
                >
                  <svg className="transition-transform duration-200 hover:scale-110" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" strokeLinejoin="miter">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                    <polyline points="16 17 21 12 16 7"></polyline>
                    <line x1="21" y1="12" x2="9" y2="12"></line>
                  </svg>
                </button>
                <div className="absolute top-16 left-1/2 -translate-x-1/2 bg-foreground text-background text-xs font-bold px-2 py-1 rounded opacity-0 invisible group-hover/logout:opacity-100 group-hover/logout:visible transition-all whitespace-nowrap">
                  Logout
                </div>
              </div>
            )}

            {/* Hamburger Button (Mobile Only) */}
            <div className="relative flex flex-col justify-center h-20 lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-foreground hover:text-mozilla-orange transition-colors flex items-center justify-center relative w-8 h-8 z-[1002]"
                aria-label="Toggle Mobile Menu"
              >
                {isMobileMenuOpen ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 w-full bg-background border-b-2 border-border z-[1001] lg:hidden flex flex-col px-6 py-4 shadow-xl"
            >
              <div className="flex flex-col gap-4">
                {/* What We Do Dropdown (Mobile) */}
                <div className="flex flex-col border-b-2 border-border/20 pb-4">
                  <div className="flex items-center justify-between text-xl font-bold mb-2">
                    <NavigationLink href="/what-we-do" onClick={() => setIsMobileMenuOpen(false)}>What We Do</NavigationLink>
                  </div>
                  <div className="flex flex-col pl-4 gap-3 border-l-2 border-border/20 ml-2 mt-2">
                    <Link href="/what-we-do/organise-hackathons" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-mozilla-orange active:text-mozilla-orange transition-colors">Organise Hackathons</Link>
                    <Link href="#" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium hover:text-mozilla-orange active:text-mozilla-orange transition-colors">Provide Oppurtunities</Link>
                  </div>
                </div>
                
                <div className="text-xl font-bold border-b-2 border-border/20 pb-4">
                  <NavigationLink href="#" onClick={() => setIsMobileMenuOpen(false)}>Meet Xinity</NavigationLink>
                </div>
                <div className="text-xl font-bold border-b-2 border-border/20 pb-4">
                  <NavigationLink href="/manifesto" onClick={() => setIsMobileMenuOpen(false)}>Manifesto</NavigationLink>
                </div>
                <div className="text-xl font-bold pb-2">
                  <NavigationLink href="#" onClick={() => setIsMobileMenuOpen(false)}>Join Us</NavigationLink>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Search Overlay Dropdown */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            className="fixed top-20 left-0 w-full bg-background border-b-2 border-border z-[999]"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            style={{ overflow: "hidden" }}
          >
            <div className="max-w-[1440px] mx-auto w-full px-6 py-12 flex flex-col items-center justify-center relative">
              <motion.form
                className="w-full max-w-3xl flex items-stretch h-[3.25rem]"
                onSubmit={handleSearchSubmit}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, ease: "easeOut", delay: 0.1 }}
              >
                <div className="relative flex-1 flex">
                  {/* Input wrapper with border */}
                  <div className="relative flex-1 flex items-center border-2 border-[#d74000] focus-within:border-[3px] transition-all bg-background pr-2 search-overlay-container">
                    <div className="px-4 text-foreground flex items-center justify-center group">
                      <svg className="transition-transform duration-200 group-hover:scale-110" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                      </svg>
                    </div>
                    <input
                      type="text"
                      placeholder="Search on this page..."
                      autoFocus
                      value={searchQuery}
                      onChange={(event) => setSearchQuery(event.target.value)}
                      className="w-full h-full min-h-[3.25rem] bg-transparent outline-none placeholder:text-muted-foreground/60 text-foreground text-lg pr-4"
                    />
                    {matchCount > 0 && (
                      <div className="flex items-center gap-3 bg-background">
                        <span className="text-sm font-bold text-muted-foreground whitespace-nowrap">
                          {currentMatchIndex + 1} / {matchCount}
                        </span>
                        <div className="flex items-center gap-1 border-l-2 border-border pl-2 py-1">
                          <button
                            type="button"
                            onClick={handlePrevMatch}
                            className="p-1 hover:bg-black/10 rounded transition-colors text-foreground group flex items-center justify-center"
                            aria-label="Previous match"
                          >
                            <svg className="transition-transform duration-200 group-hover:scale-110" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="18 15 12 9 6 15"></polyline>
                            </svg>
                          </button>
                          <button
                            type="button"
                            onClick={handleNextMatch}
                            className="p-1 hover:bg-black/10 rounded transition-colors text-foreground group flex items-center justify-center"
                            aria-label="Next match"
                          >
                            <svg className="transition-transform duration-200 group-hover:scale-110" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="6 9 12 15 18 9"></polyline>
                            </svg>
                          </button>
                        </div>
                      </div>
                    )}
                    {searchQuery && matchCount === 0 && (
                      <div className="flex items-center pr-4 text-sm font-bold text-muted-foreground whitespace-nowrap bg-background">
                        0 / 0
                      </div>
                    )}
                  </div>
                </div>
                <button
                  type="submit"
                  className="px-6 ml-3 bg-[#0B0B0B] text-white hover:bg-black/90 font-medium transition-colors flex items-center justify-center gap-2 text-[15px] group"
                >
                  Find
                  <svg className="transition-transform duration-200 group-hover:scale-110" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>
              </motion.form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

