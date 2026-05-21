"use client";

import React, { useEffect, useRef, useState } from "react";
import Player from "@vimeo/player";
import { Play, Pause, Volume2, VolumeX, Maximize, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface CustomVimeoPlayerProps {
  videoId: string;
  onClose: () => void;
  className?: string;
}

function formatTime(seconds: number) {
  if (isNaN(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

export function CustomVimeoPlayer({ videoId, onClose, className }: CustomVimeoPlayerProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<Player | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isHovering, setIsHovering] = useState(true);

  // Auto-hide controls after a delay
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (isPlaying && isHovering) {
      timeout = setTimeout(() => setIsHovering(false), 3000);
    }
    return () => clearTimeout(timeout);
  }, [isHovering, isPlaying]);

  useEffect(() => {
    if (!iframeRef.current) return;

    const player = new Player(iframeRef.current);
    playerRef.current = player;

    player.on("play", () => setIsPlaying(true));
    player.on("pause", () => setIsPlaying(false));
    
    player.on("timeupdate", (data) => {
      setProgress(data.percent);
      setCurrentTime(data.seconds);
    });

    player.getDuration().then((d) => setDuration(d));
    player.getVolume().then((v) => {
      setVolume(v);
      setIsMuted(v === 0);
    });

    // Explicitly attempt to play and sync state
    player.play().then(() => {
      setIsPlaying(true);
    }).catch((error) => {
      console.warn("Autoplay prevented:", error);
      setIsPlaying(false);
    });

    return () => {
      player.destroy();
    };
  }, []);

  const togglePlay = () => {
    if (!playerRef.current) return;
    if (isPlaying) {
      playerRef.current.pause();
    } else {
      playerRef.current.play();
    }
  };

  const toggleMute = () => {
    if (!playerRef.current) return;
    if (isMuted) {
      playerRef.current.setVolume(volume > 0 ? volume : 1);
      setIsMuted(false);
    } else {
      playerRef.current.setVolume(0);
      setIsMuted(true);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!playerRef.current || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, x / rect.width));
    const newTime = percentage * duration;
    playerRef.current.setCurrentTime(newTime);
  };

  const toggleFullscreen = () => {
    if (!iframeRef.current) return;
    
    // We try to request fullscreen on the container holding the iframe
    const container = iframeRef.current.parentElement;
    if (!container) return;

    if (!document.fullscreenElement) {
      container.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <div 
      className={cn("relative w-full h-full bg-black group overflow-hidden", className)}
      onMouseMove={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <iframe
        ref={iframeRef}
        title="vimeo-player"
        src={`https://player.vimeo.com/video/${videoId}?h=a4c4058352&autoplay=1&controls=0&dnt=1`}
        className="w-full h-full border-0 pointer-events-none" 
        allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
        allowFullScreen
      ></iframe>
      
      {/* Invisible overlay to capture clicks on the video to play/pause */}
      <div 
        className="absolute inset-0 z-10 cursor-pointer" 
        onClick={togglePlay} 
      />

      {/* Top Controls (Close) */}
      <div className={cn(
        "absolute top-0 left-0 right-0 p-6 flex justify-end z-20 transition-opacity duration-300",
        isHovering || !isPlaying ? "opacity-100" : "opacity-0"
      )}>
        <button 
          onClick={onClose}
          className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform text-black"
          aria-label="Close video"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Bottom Controls */}
      <div className={cn(
        "absolute bottom-0 left-0 right-0 p-6 md:p-8 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-20 transition-opacity duration-300",
        isHovering || !isPlaying ? "opacity-100" : "opacity-0"
      )}>
        <div className="flex flex-col gap-4 max-w-[1200px] mx-auto">
          
          {/* Main Control Row */}
          <div className="flex items-center gap-4 md:gap-6">
            
            {/* Play/Pause Button */}
            <button 
              onClick={togglePlay}
              className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform text-black shrink-0"
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 fill-black" />
              ) : (
                <Play className="w-6 h-6 fill-black ml-1" />
              )}
            </button>
            
            {/* Volume Button */}
            <button 
              onClick={toggleMute}
              className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform text-black shrink-0 hidden sm:flex"
            >
              {isMuted ? (
                <VolumeX className="w-5 h-5" />
              ) : (
                <Volume2 className="w-5 h-5" />
              )}
            </button>
            
            {/* Time Indicator (Pill shaped) */}
            <div className="bg-white px-4 py-2 rounded-full text-black font-semibold text-sm tracking-wide shadow-lg shrink-0 hidden sm:block">
              {formatTime(currentTime)} / {formatTime(duration)}
            </div>
            
            {/* Progress Bar (Pill shaped track) */}
            <div className="flex-grow flex items-center h-12 cursor-pointer group/progress" onClick={handleSeek}>
              <div className="w-full h-3 bg-white/30 rounded-full relative overflow-hidden group-hover/progress:h-4 transition-all duration-300">
                <div 
                  className="absolute top-0 left-0 h-full bg-white rounded-full transition-all duration-100 ease-linear"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>
            </div>

            {/* Time Indicator for Mobile */}
            <div className="bg-white px-3 py-1.5 rounded-full text-black font-semibold text-xs tracking-wide shadow-lg shrink-0 sm:hidden">
              {formatTime(currentTime)} / {formatTime(duration)}
            </div>
            
            {/* Fullscreen Button */}
            <button 
              onClick={toggleFullscreen}
              className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform text-black shrink-0"
            >
              <Maximize className="w-5 h-5" />
            </button>
          </div>
          
        </div>
      </div>
    </div>
  );
}
