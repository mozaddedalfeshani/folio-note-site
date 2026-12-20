"use client";

import { Volume2Icon, VolumeXIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function PhoneVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !prefersReducedMotion) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  function toggleSound() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
    if (video.paused) video.play().catch(() => {});
  }

  return (
    <div className="relative">
      <video
        ref={videoRef}
        src="/ad-720.mp4"
        poster="/ad-poster.jpg"
        width={720}
        height={1280}
        muted
        loop
        playsInline
        preload="none"
        aria-label="Folio Note ad"
        className="block aspect-[9/16] w-full rounded-[2rem] bg-ink object-cover"
      />
      <button
        type="button"
        onClick={toggleSound}
        aria-label={isMuted ? "Turn sound on" : "Turn sound off"}
        className="absolute right-4 bottom-4 flex size-11 items-center justify-center rounded-full bg-ink/75 text-paper backdrop-blur transition hover:bg-ink"
      >
        {isMuted ? <VolumeXIcon className="size-5" /> : <Volume2Icon className="size-5" />}
      </button>
    </div>
  );
}
