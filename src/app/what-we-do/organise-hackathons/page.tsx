import React from "react";
import Image from "next/image";

export default function OrganiseHackathons() {
  return (
    <div className="bg-background text-foreground flex flex-col font-inter">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-16 md:py-24 px-6 relative" style={{ backgroundColor: "#00d3ff" }}>
          <div className="max-w-[1440px] mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl text-black mb-8 md:mb-12 font-heading font-bold">
              Organise Hackathons
            </h1>
            <p className="text-xl md:text-3xl font-bold text-black max-w-4xl tracking-wide">
              We empower developers and tech communities to build the future of technology, together.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="w-full py-20 md:py-32 px-6">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 gap-24">
            
            {/* Hackathon Scenes Row */}
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="flex-1 w-full max-w-2xl overflow-hidden rounded-tr-[80px] border-[4px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative group cursor-pointer">
                <div className="w-full aspect-[4/3] overflow-hidden bg-muted">
                  <Image 
                    src="/Images/hackathon_scenes.jpg" 
                    alt="Hackathon Scenes" 
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-110 group-active:scale-110"
                  />
                </div>
              </div>
              <div className="flex-1 space-y-6">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
                  Vibrant Hackathon Scenes
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed font-medium">
                  Experience the energy and excitement of our community-driven hackathons. From ideation to late-night coding sessions, witness the birth of innovative solutions that shape our digital future. Our events bring together the brightest minds to collaborate, build, and disrupt the status quo.
                </p>
              </div>
            </div>

            {/* Hackathon Team Row */}
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="flex-1 w-full max-w-2xl overflow-hidden rounded-bl-[80px] border-[4px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative group cursor-pointer md:order-2">
                <div className="w-full aspect-[4/3] overflow-hidden bg-muted">
                  <Image 
                    src="/Images/hackathon_team.jpg" 
                    alt="Hackathon Team" 
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-110 group-active:scale-110"
                  />
                </div>
              </div>
              <div className="flex-1 space-y-6 md:order-1">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
                  Collaboration & Teamwork
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed font-medium">
                  We believe that the best products are built when diverse voices come together. Our hackathons foster an environment of intense collaboration, where developers, designers, and visionaries form teams to tackle real-world challenges. It's not just about code; it's about community.
                </p>
              </div>
            </div>

          </div>
        </section>
      </main>
    </div>
  );
}
