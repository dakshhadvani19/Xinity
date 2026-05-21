"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { db } from "@/lib/firebase";
import { collection, addDoc, query, where, getDocs } from "firebase/firestore";

const countries = [
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cabo Verde", "Cambodia", "Cameroon", "Canada", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros", "Congo, Democratic Republic of the", "Congo, Republic of the", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czech Republic", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "East Timor", "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia", "Fiji", "Finland", "France", "Gabon", "The Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Honduras", "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Korea, North", "Korea, South", "Kosovo", "Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Macedonia", "Norway", "Oman", "Pakistan", "Palau", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal", "Qatar", "Romania", "Russia", "Rwanda", "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "Spain", "Sri Lanka", "Sudan", "Sudan, South", "Suriname", "Sweden", "Switzerland", "Syria", "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan", "Vanuatu", "Vatican City", "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe"
];

export function SignupBanner() {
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
  
  const filteredCountries = countries.filter(c => c.toLowerCase().includes(countrySearch.toLowerCase()));
  
  useEffect(() => {
    if (typeof window !== "undefined") {
      const signedUp = localStorage.getItem("hasSignedUp");
      if (signedUp === "true") {
        setHasSignedUp(true);
      }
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
      // Check if email already exists
      const q = query(collection(db, "subscribers"), where("email", "==", email));
      const querySnapshot = await getDocs(q);
      
      if (!querySnapshot.empty) {
        setError("This email already exists. Try signing up with another email.");
        setIsLoading(false);
        return;
      }

      await addDoc(collection(db, "subscribers"), {
        email,
        firstName,
        lastName,
        country,
        timestamp: new Date()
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
    <section className="w-full max-w-[1440px] mx-auto px-6 py-12 mb-24 relative">
      <div className={`bg-muted rounded-[32px] ${hasSignedUp ? 'p-8 md:py-10 md:px-16' : 'p-8 md:p-16'} relative overflow-visible border-[3px] border-border shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] transition-all duration-500`}>
        
        {/* Spiral SVG on Top Left */}
        <div className="absolute -top-12 -left-12 pointer-events-none z-10 hidden md:block">
          <svg className="w-32 h-32 text-muted-foreground opacity-60" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M 50,50 m -5,0 a 5,5 0 1,0 10,0 a 15,15 0 1,1 -30,0 a 25,25 0 1,0 50,0 a 35,35 0 1,1 -70,0 a 45,45 0 1,0 90,0" />
          </svg>
        </div>

        <div className="max-w-2xl mx-auto relative z-20 text-center">
          <h2 className={`text-4xl md:text-5xl font-bold font-serif ${hasSignedUp ? 'mb-4' : 'mb-6'} text-foreground transition-all duration-500`}>
            Stay in the loop
          </h2>
          <p className={`text-lg md:text-xl text-muted-foreground ${hasSignedUp ? 'mb-6' : 'mb-10'} transition-all duration-500`}>
            Join our newsletter for the latest updates, hackathons, and tech community news.
          </p>

          {hasSignedUp ? (
            <div className="relative w-full max-w-sm mx-auto text-center bg-background rounded-2xl border-[3px] border-border p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]">
              <div className="w-14 h-14 bg-[var(--mozilla-green)] rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold font-serif mb-1 text-foreground">You're In!</h3>
              <p className="text-sm text-muted-foreground">Thank you for joining our community.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="relative w-full text-left">
            <div className="bg-background rounded-2xl border-[3px] border-border overflow-visible p-2">
              
              <div className="flex flex-col md:flex-row gap-4 items-end md:items-center">
                <div className="flex-1 w-full px-4 py-2">
                  <label htmlFor="email" className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Email Address</label>
                  <input 
                    id="email"
                    type="email" 
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onClick={() => setIsExpanded(true)}
                    className="w-full bg-transparent text-lg md:text-xl outline-none placeholder:text-muted-foreground/50 text-foreground"
                    required
                  />
                </div>

                {!isExpanded && (
                   <div className="px-2 pb-2 md:pb-0 w-full md:w-auto">
                     <button
                       type="button"
                       onClick={() => setIsExpanded(true)}
                       className="w-full md:w-auto bg-foreground text-background px-8 py-4 rounded-xl font-bold text-lg transition-transform active:scale-95 group overflow-hidden relative"
                     >
                       <span className="block transition-all duration-500 ease-in-out group-hover:-translate-y-[150%] group-hover:opacity-0">
                         Join
                       </span>
                       <span className="absolute inset-0 flex items-center justify-center transition-all duration-500 ease-in-out translate-y-[150%] opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                         Join
                       </span>
                     </button>
                   </div>
                )}
              </div>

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
                     <div className="px-4 pb-4 pt-4 border-t-[3px] border-border mt-2 grid grid-cols-1 md:grid-cols-2 gap-4 relative">
                        <div>
                          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">First Name</label>
                          <input 
                            type="text" 
                            placeholder="Jane"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                            className="w-full bg-muted border-2 border-border rounded-lg px-4 py-3 outline-none focus:border-foreground transition-colors text-foreground"
                            required={isExpanded}
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Last Name</label>
                          <input 
                            type="text" 
                            placeholder="Doe"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}
                            className="w-full bg-muted border-2 border-border rounded-lg px-4 py-3 outline-none focus:border-foreground transition-colors text-foreground"
                            required={isExpanded}
                          />
                        </div>
                        <div className="md:col-span-2 relative">
                          <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Country</label>
                          <div 
                            className="w-full bg-muted border-2 border-border rounded-lg px-4 py-3 flex items-center justify-between cursor-pointer focus:outline-none focus:border-foreground transition-colors"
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
                            <span className={country ? "text-foreground font-medium" : "text-muted-foreground"}>{country || "Select your country"}</span>
                            <svg className={`w-5 h-5 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                          </div>
                          
                          <AnimatePresence>
                            {isDropdownOpen && (
                              <motion.div 
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="absolute top-full left-0 w-full mt-2 bg-background border-2 border-border rounded-lg shadow-xl z-50 max-h-[300px] overflow-hidden flex flex-col"
                              >
                                <div className="p-2 border-b-2 border-border bg-background z-10 shrink-0">
                                  <input
                                    type="text"
                                    placeholder="Search country..."
                                    value={countrySearch}
                                    onChange={(e) => {
                                      setCountrySearch(e.target.value);
                                      setActiveCountryIndex(-1);
                                    }}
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
                                          document.getElementById(`country-${next}`)?.scrollIntoView({ block: 'nearest' });
                                          return next;
                                        });
                                      } else if (e.key === "ArrowUp") {
                                        e.preventDefault();
                                        setActiveCountryIndex(prev => {
                                          const next = prev > 0 ? prev - 1 : 0;
                                          document.getElementById(`country-${next}`)?.scrollIntoView({ block: 'nearest' });
                                          return next;
                                        });
                                      } else if (e.key === "Escape") {
                                        setIsDropdownOpen(false);
                                      }
                                    }}
                                    className="w-full bg-muted border-2 border-border rounded-lg px-4 py-3 outline-none focus:border-foreground transition-colors text-foreground"
                                    autoFocus
                                  />
                                </div>
                                <div className="overflow-y-auto py-2">
                                  {filteredCountries.length > 0 ? filteredCountries.map((c, idx) => (
                                    <div 
                                      key={c} 
                                      id={`country-${idx}`}
                                      className={`px-4 py-3 cursor-pointer transition-all font-medium flex items-center ${
                                        activeCountryIndex === idx || country === c 
                                        ? "bg-foreground text-background scale-[0.98] rounded-md mx-2 my-1 font-bold shadow-[3px_3px_0px_0px_var(--mozilla-orange)]" 
                                        : "text-foreground hover:bg-foreground hover:text-background hover:scale-[0.98] hover:rounded-md mx-2 my-1 hover:font-bold hover:shadow-[3px_3px_0px_0px_var(--mozilla-orange)]"
                                      }`}
                                      onClick={() => {
                                        setCountry(c);
                                        setActiveCountryIndex(idx);
                                        setIsDropdownOpen(false);
                                        setCountrySearch("");
                                      }}
                                      onMouseEnter={() => setActiveCountryIndex(idx)}
                                    >
                                      {activeCountryIndex === idx || country === c ? (
                                        <svg className="w-4 h-4 mr-2 text-[var(--mozilla-orange)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                                      ) : (
                                        <span className="w-4 h-4 mr-2 inline-block"></span>
                                      )}
                                      {c}
                                    </div>
                                  )) : (
                                    <div className="px-4 py-8 text-center text-muted-foreground text-sm font-bold">
                                      No countries found.
                                    </div>
                                  )}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                        
                        <div className="md:col-span-2 pt-4">
                           {error && <p className="text-red-500 mb-4 text-sm font-semibold">{error}</p>}
                           <button
                             type="submit"
                             disabled={isLoading}
                             className="w-full group relative inline-flex items-center justify-center bg-[var(--mozilla-orange)] text-white px-8 py-4 rounded-xl font-bold text-xl overflow-hidden transition-all hover:scale-[1.02] active:scale-[0.98]"
                           >
                             <span className="relative z-10 flex items-center gap-2">
                               {isLoading ? (
                                 <div className="flex gap-1.5 items-center justify-center h-6 px-4">
                                   {[0, 1, 2].map((index) => (
                                     <motion.div
                                       key={index}
                                       className="w-2.5 h-2.5 bg-white rounded-full"
                                       animate={{ y: [0, -6, 0] }}
                                       transition={{
                                         duration: 0.6,
                                         repeat: Infinity,
                                         ease: "easeInOut",
                                         delay: index * 0.15,
                                       }}
                                     />
                                   ))}
                                 </div>
                               ) : "Sign Up"}
                               {!isLoading && (
                                 <svg className="w-5 h-5 transition-transform group-hover:translate-x-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                                 </svg>
                               )}
                             </span>
                             <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
                           </button>
                        </div>
                     </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
