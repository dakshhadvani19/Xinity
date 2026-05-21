"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX, Maximize, X, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface CustomLocalVideoPlayerProps {
  videoUrl: string;
  onClose: () => void;
  className?: string;
}

function formatTime(seconds: number) {
  if (isNaN(seconds) || !isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

export function CustomLocalVideoPlayer({ videoUrl, onClose, className }: CustomLocalVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isHovering, setIsHovering] = useState(true);
  const [isBuffering, setIsBuffering] = useState(true); // Start true until first chunk loads

  // Auto-hide controls
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (isPlaying && isHovering) {
      timeout = setTimeout(() => setIsHovering(false), 3000);
    }
    return () => clearTimeout(timeout);
  }, [isHovering, isPlaying]);

  // Basic Video Source Assignment
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    
    video.src = videoUrl;
    video.load();
  }, [videoUrl]);

  // Video Event Listeners
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onTimeUpdate = () => {
      setCurrentTime(video.currentTime);
      if (video.duration) {
        setProgress(video.currentTime / video.duration);
      }
    };
    const onLoadedMetadata = () => setDuration(video.duration);
    const onWaiting = () => setIsBuffering(true);
    const onPlaying = () => setIsBuffering(false);

    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("loadedmetadata", onLoadedMetadata);
    video.addEventListener("waiting", onWaiting);
    video.addEventListener("playing", onPlaying);
    video.addEventListener("canplay", onPlaying);

    // Initial play attempt (Autoplay logic)
    video.play().catch((e) => {
      console.warn("Autoplay blocked:", e);
      setIsPlaying(false);
    });

    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.removeEventListener("loadedmetadata", onLoadedMetadata);
      video.removeEventListener("waiting", onWaiting);
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("canplay", onPlaying);
    };
  }, []);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const newMutedState = !isMuted;
    videoRef.current.muted = newMutedState;
    setIsMuted(newMutedState);
    if (!newMutedState && volume === 0) {
      videoRef.current.volume = 1;
      setVolume(1);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!videoRef.current || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, x / rect.width));
    videoRef.current.currentTime = percentage * duration;
  };

  const toggleFullscreen = () => {
    const container = videoRef.current?.parentElement;
    if (!container) return;

    if (!document.fullscreenElement) {
      container.requestFullscreen().catch(console.error);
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
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        playsInline
      />
      
      {/* Loading Overlay */}
      {isBuffering && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 pointer-events-none">
          <Loader2 className="w-16 h-16 text-white animate-spin drop-shadow-md" />
        </div>
      )}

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
          className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform text-black"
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
              className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform text-black shrink-0"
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
              className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform text-black shrink-0 hidden sm:flex"
            >
              {isMuted ? (
                <VolumeX className="w-5 h-5" />
              ) : (
                <Volume2 className="w-5 h-5" />
              )}
            </button>
            
            {/* Time Indicator */}
            <div className="bg-white px-4 py-2 rounded-full text-black font-semibold text-sm tracking-wide shadow-lg shrink-0 hidden sm:block">
              {formatTime(currentTime)} / {formatTime(duration)}
            </div>
            
            {/* Progress Bar */}
            <div className="flex-grow flex items-center h-12 cursor-pointer group/progress" onClick={handleSeek}>
              <div className="w-full h-3 bg-white/30 rounded-full relative overflow-hidden group-hover/progress:h-4 transition-all duration-300">
                <div 
                  className="absolute top-0 left-0 h-full bg-white rounded-full transition-all duration-100 ease-linear"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>
            </div>

            {/* Mobile Time */}
            <div className="bg-white px-3 py-1.5 rounded-full text-black font-semibold text-xs tracking-wide shadow-lg shrink-0 sm:hidden">
              {formatTime(currentTime)} / {formatTime(duration)}
            </div>
            
            {/* Fullscreen Button */}
            <button 
              onClick={toggleFullscreen}
              className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform text-black shrink-0"
            >
              <Maximize className="w-5 h-5" />
            </button>
          </div>
          
        </div>
      </div>
    </div>
  );
}
