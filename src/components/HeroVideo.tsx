"use client";

import { useEffect, useRef, useState } from "react";

/*
  Full-bleed background video for the homepage hero.
  - Muted, looping, inline (required for autoplay on phones).
  - Pauses when scrolled out of view and stays paused for reduced-motion users.
  - If the file is missing or fails to load, it hides itself and the navy
    background behind it shows instead.
*/
export function HeroVideo({ src, poster, className }: { src: string; poster?: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      video.pause();
      return;
    }

    const play = () => {
      video.play().catch(() => {
        /* Autoplay can be refused (e.g. low-power mode); the first frame still shows. */
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) play();
        else video.pause();
      },
      { threshold: 0.05 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  if (failed) return null;

  return (
    <video
      aria-hidden="true"
      autoPlay
      className={className}
      disablePictureInPicture
      loop
      muted
      onError={() => setFailed(true)}
      playsInline
      poster={poster}
      preload="auto"
      ref={ref}
      tabIndex={-1}
    >
      <source onError={() => setFailed(true)} src={src} type="video/mp4" />
    </video>
  );
}
