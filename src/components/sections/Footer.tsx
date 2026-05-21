"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { db } from "@/lib/firebase";
import { collection, addDoc, query, where, getDocs } from "firebase/firestore";

const countries = [
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cabo Verde", "Cambodia", "Cameroon", "Canada", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros", "Congo, Democratic Republic of the", "Congo, Republic of the", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czech Republic", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "East Timor", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia", "Fiji", "Finland", "France", "Gabon", "The Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Honduras", "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Korea, North", "Korea, South", "Kosovo", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Macedonia", "Norway", "Oman", "Pakistan", "Palau", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal", "Qatar", "Romania", "Russia", "Rwanda", "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "Spain", "Sri Lanka", "Sudan", "Sudan, South", "Suriname", "Sweden", "Switzerland", "Syria", "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan", "Vanuatu", "Vatican City", "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe"
];

// Inline SVG social icons

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

const LinkedinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const XinityLogoX = () => (
  <svg width="54" height="54" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M 0 0 L 30 0 L 100 100 L 70 100 Z" fill="white" />
    <path d="M 100 0 L 70 0 L 0 100 L 30 100 Z" fill="white" />
    <path d="M 30 0 L 70 0 L 50 25 Z" fill="#ffc82e" />
    <path d="M 30 100 L 70 100 L 50 75 Z" fill="#ff2a2a" />
    <path d="M 0 0 L 0 100 L 25 50 Z" fill="#00d3ff" />
    <path d="M 100 0 L 100 100 L 75 50 Z" fill="#ff7139" />
  </svg>
);

export function Footer() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isAnimationComplete, setIsAnimationComplete] = useState(false);
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [country, setCountry] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSignedUp, setHasSignedUp] = useState(false);
  const [activeCountryIndex, setActiveCountryIndex] = useState(-1);
  const [countrySearch, setCountrySearch] = useState("");

  const filteredCountries = countries.filter(c =>
    c.toLowerCase().includes(countrySearch.toLowerCase())
  );

  useEffect(() => {
    if (typeof window !== "undefined") {
      const signedUp = localStorage.getItem("hasSignedUp");
      if (signedUp === "true") setHasSignedUp(true);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !firstName || !lastName || !country) {
      setError("Please fill out all fields.");
      return;
    }
    setIsLoading(true);
    setError("");
    try {
      const q = query(collection(db, "subscribers"), where("email", "==", email));
      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        setError("This email already exists. Try signing up with another email.");
        setIsLoading(false);
        return;
      }
      await addDoc(collection(db, "subscribers"), {
        email, firstName, lastName, country, timestamp: new Date()
      });
      localStorage.setItem("hasSignedUp", "true");
      window.location.reload();
    } catch (err: any) {
      console.error("Error adding subscriber:", err);
      setError(err.message || "An error occurred. Check your Firebase config.");
      setIsLoading(false);
    }
  };

  return (
    <footer className="bg-[#0f0f0f] text-white pt-16 pb-8 px-6 w-full border-t-[3px] border-border">
      <div className="max-w-[1440px] mx-auto">

        {/* Main Footer Content */}
        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-8 mb-16">

          {/* Left Section: Logo & Newsletter */}
          <div className="flex-1 max-w-md">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-8">
              <XinityLogoX />
              <span className="text-4xl font-serif font-bold tracking-tight leading-none">
                Xinity
              </span>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="text-base font-semibold mb-4">Stay updated with our newsletter</h3>

              {hasSignedUp ? (
                /* Already signed up — compact success state */
                <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-lg px-5 py-4">
                  <div className="w-9 h-9 bg-[#ff7139] rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-white text-sm">You&apos;re In!</p>
                    <p className="text-gray-400 text-xs">Thanks for joining our community.</p>
                  </div>
                </div>
              ) : (
                /* Sign-up form */
                <form onSubmit={handleSubmit} className="w-full">
                  {/* Email row */}
                  <div className="flex w-full">
                    <input
                      type="email"
                      placeholder="Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onClick={() => setIsExpanded(true)}
                      className="flex-1 bg-white text-black px-4 py-3 outline-none focus:ring-2 focus:ring-[#ff7139] min-w-0"
                      required
                    />
                    {!isExpanded && (
                      <button
                        type="button"
                        onClick={() => setIsExpanded(true)}
                        className="group relative bg-transparent border border-white text-white px-5 py-3 overflow-hidden whitespace-nowrap font-medium text-sm flex-shrink-0"
                      >
                        <span className="flex items-center gap-2 transition-all duration-500 ease-in-out group-hover:-translate-y-[150%] group-hover:opacity-0">
                          Sign Up <ArrowRight className="w-4 h-4" />
                        </span>
                        <span className="absolute inset-0 flex items-center justify-center gap-2 transition-all duration-500 ease-in-out translate-y-[150%] opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                          Sign Up <ArrowRight className="w-4 h-4" />
                        </span>
                      </button>
                    )}
                  </div>

                  {/* Expandable extra fields */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                        onAnimationComplete={() => setIsAnimationComplete(true)}
                        onAnimationStart={() => setIsAnimationComplete(false)}
                        style={{ overflow: isAnimationComplete ? "visible" : "hidden" }}
                      >
                        <div className="pt-3 flex flex-col gap-3">
                          {/* First & Last Name */}
                          <div className="flex gap-3">
                            <div className="flex-1">
                              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">First Name</label>
                              <input
                                type="text"
                                placeholder="Jane"
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                className="w-full bg-white/10 border border-white/20 text-white px-3 py-2.5 outline-none focus:border-[#ff7139] transition-colors placeholder:text-gray-500 text-sm"
                                required={isExpanded}
                              />
                            </div>
                            <div className="flex-1">
                              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Last Name</label>
                              <input
                                type="text"
                                placeholder="Doe"
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                                className="w-full bg-white/10 border border-white/20 text-white px-3 py-2.5 outline-none focus:border-[#ff7139] transition-colors placeholder:text-gray-500 text-sm"
                                required={isExpanded}
                              />
                            </div>
                          </div>

                          {/* Country dropdown */}
                          <div className="relative">
                            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Country</label>
                            <div
                              className="w-full bg-white/10 border border-white/20 text-white px-3 py-2.5 flex items-center justify-between cursor-pointer hover:border-[#ff7139] transition-colors text-sm"
                              tabIndex={0}
                              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                              onKeyDown={(e) => {
                                if (!isDropdownOpen && (e.key === "Enter" || e.key === "ArrowDown" || e.key === " ")) {
                                  e.preventDefault();
                                  setIsDropdownOpen(true);
                                } else if (e.key === "Escape") {
                                  setIsDropdownOpen(false);
                                }
                              }}
                            >
                              <span className={country ? "text-white" : "text-gray-500"}>
                                {country || "Select your country"}
                              </span>
                              <svg className={`w-4 h-4 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                              </svg>
                            </div>

                            <AnimatePresence>
                              {isDropdownOpen && (
                                <motion.div
                                  initial={{ opacity: 0, y: -8 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: -8 }}
                                  className="absolute top-full left-0 w-full mt-1 bg-[#1a1a1a] border border-white/20 shadow-2xl z-50 max-h-[220px] overflow-hidden flex flex-col"
                                >
                                  <div className="p-2 border-b border-white/10 shrink-0">
                                    <input
                                      type="text"
                                      placeholder="Search country..."
                                      value={countrySearch}
                                      onChange={(e) => { setCountrySearch(e.target.value); setActiveCountryIndex(-1); }}
                                      onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                          e.preventDefault();
                                          if (activeCountryIndex >= 0 && activeCountryIndex < filteredCountries.length) {
                                            setCountry(filteredCountries[activeCountryIndex]);
                                            setIsDropdownOpen(false);
                                            setCountrySearch("");
                                          }
                                        } else if (e.key === "ArrowDown") {
                                          e.preventDefault();
                                          setActiveCountryIndex(prev => {
                                            const next = prev < filteredCountries.length - 1 ? prev + 1 : prev;
                                            document.getElementById(`footer-country-${next}`)?.scrollIntoView({ block: "nearest" });
                                            return next;
                                          });
                                        } else if (e.key === "ArrowUp") {
                                          e.preventDefault();
                                          setActiveCountryIndex(prev => {
                                            const next = prev > 0 ? prev - 1 : 0;
                                            document.getElementById(`footer-country-${next}`)?.scrollIntoView({ block: "nearest" });
                                            return next;
                                          });
                                        } else if (e.key === "Escape") {
                                          setIsDropdownOpen(false);
                                        }
                                      }}
                                      className="w-full bg-white/10 border border-white/20 text-white px-3 py-2 outline-none focus:border-[#ff7139] text-sm placeholder:text-gray-500"
                                      autoFocus
                                    />
                                  </div>
                                  <div className="overflow-y-auto py-1">
                                    {filteredCountries.length > 0 ? filteredCountries.map((c, idx) => (
                                      <div
                                        key={c}
                                        id={`footer-country-${idx}`}
                                        className={`px-3 py-2 cursor-pointer text-sm transition-all flex items-center gap-2 ${
                                          activeCountryIndex === idx || country === c
                                            ? "bg-[#ff7139] text-white font-semibold"
                                            : "text-gray-300 hover:bg-white/10 hover:text-white"
                                        }`}
                                        onClick={() => {
                                          setCountry(c);
                                          setActiveCountryIndex(idx);
                                          setIsDropdownOpen(false);
                                          setCountrySearch("");
                                        }}
                                        onMouseEnter={() => setActiveCountryIndex(idx)}
                                      >
                                        {(activeCountryIndex === idx || country === c) && (
                                          <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                          </svg>
                                        )}
                                        {c}
                                      </div>
                                    )) : (
                                      <div className="px-3 py-4 text-center text-gray-500 text-sm">No countries found.</div>
                                    )}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>

                          {/* Error */}
                          {error && <p className="text-red-400 text-xs font-semibold">{error}</p>}

                          {/* Submit button */}
                          <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full group relative inline-flex items-center justify-center bg-[#ff7139] text-white hover:text-black py-3 font-bold text-sm overflow-hidden transition-all hover:scale-[1.02] active:scale-[0.98]"
                          >
                            <span className="relative z-10 flex items-center gap-2">
                              {isLoading ? (
                                <div className="flex gap-1.5 items-center justify-center h-5">
                                  {[0, 1, 2].map((i) => (
                                    <motion.div
                                      key={i}
                                      className="w-2 h-2 bg-black rounded-full"
                                      animate={{ y: [0, -5, 0] }}
                                      transition={{ duration: 0.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.15 }}
                                    />
                                  ))}
                                </div>
                              ) : (
                                <>Sign Up <ArrowRight className="w-4 h-4" /></>
                              )}
                            </span>
                            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              )}
            </div>
          </div>

          {/* Middle Section: Links */}
          <div className="flex-1 flex flex-col sm:flex-row gap-8 lg:justify-center">
            <ul className="space-y-3 text-sm font-medium flex-1 max-w-[220px]">
              <li><Link href="#" className="hover:underline hover:text-[#ff7139] transition-colors">Licensing</Link></li>
              <li><Link href="#" className="hover:underline hover:text-[#ff7139] transition-colors">Annual Reports & Financials</Link></li>
              <li><Link href="#" className="hover:underline hover:text-[#ff7139] transition-colors">Press Center</Link></li>
              <li><Link href="#" className="hover:underline hover:text-[#ff7139] transition-colors">Nothing Personal Magazine</Link></li>
              <li><Link href="#" className="hover:underline hover:text-[#ff7139] transition-colors">Xinity Festival</Link></li>
              <li><Link href="#" className="hover:underline hover:text-[#ff7139] transition-colors">Grants & Funding</Link></li>
            </ul>

            <ul className="space-y-3 text-sm font-medium flex-1 max-w-[220px]">
              <li><a href="#" className="flex items-center gap-1.5 hover:underline hover:text-[#ff7139] transition-colors">Careers <ExternalLink className="w-3 h-3" /></a></li>
              <li><a href="#" className="flex items-center gap-1.5 hover:underline hover:text-[#ff7139] transition-colors">Privacy <ExternalLink className="w-3 h-3" /></a></li>
              <li><a href="#" className="flex items-center gap-1.5 hover:underline hover:text-[#ff7139] transition-colors">Cookies <ExternalLink className="w-3 h-3" /></a></li>
              <li><a href="#" className="flex items-center gap-1.5 hover:underline hover:text-[#ff7139] transition-colors">Legal <ExternalLink className="w-3 h-3" /></a></li>
              <li><a href="#" className="flex items-center gap-1.5 hover:underline hover:text-[#ff7139] transition-colors">Participation Guidelines <ExternalLink className="w-3 h-3" /></a></li>
            </ul>
          </div>

        </div>

        {/* Separator Line */}
        <div className="w-full mb-8" style={{ height: "2px", background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.15) 20%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0.15) 80%, transparent 100%)" }} />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-500">
          <p className="max-w-2xl leading-relaxed">
            Xinity is a global non-profit and parent of the{" "}
            <a href="#" className="underline text-gray-400 hover:text-white transition-colors">Xinity Corporation</a>.{" "}
            Most content available under a{" "}
            <a href="#" className="underline text-gray-400 hover:text-white transition-colors">Creative Commons license</a>.
          </p>

          <div className="flex gap-5 items-center flex-shrink-0">
            <a href="https://www.instagram.com/xinitytechcommunity?igsh=bDAzZDJldjFwczU1" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-gray-400 hover:text-[#ff7139] transition-colors"><InstagramIcon /></a>
            <a href="https://www.linkedin.com/company/xinity-tech/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-gray-400 hover:text-[#ff7139] transition-colors"><LinkedinIcon /></a>
          </div>
        </div>

      </div>
    </footer>
  );
}
