"use client";

import React, { useEffect, useRef, useState } from "react";
import { useScroll, useSpring } from "framer-motion";

interface CanvasSequenceProps {
  sequenceName: string;
  frameCount?: number;
  scrollDriven?: boolean;
}

export default function CanvasSequence({
  sequenceName,
  frameCount = 192,
  scrollDriven = true,
}: CanvasSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loaded, setLoaded] = useState(false);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameRef = useRef(0);
  const requestRef = useRef<number>();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    let isCancelled = false;
    const preloadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];

      for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        const paddedIndex = i.toString().padStart(4, "0");
        img.src = `/sequences/${sequenceName}/frame_${paddedIndex}.webp`;
        
        await new Promise<void>((resolve) => {
          img.onload = () => resolve();
          img.onerror = () => resolve(); // Handle missing frame
        });

        loadedImages.push(img);
      }

      if (!isCancelled) {
        imagesRef.current = loadedImages;
        setLoaded(true);
      }
    };

    preloadImages();

    return () => {
      isCancelled = true;
    };
  }, [sequenceName, frameCount]);

  useEffect(() => {
    if (!loaded) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const drawFrame = (frameIndex: number) => {
      const img = imagesRef.current[frameIndex];
      
      if (img && img.complete && img.naturalWidth !== 0) {
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;
        
        let drawWidth = canvas.width;
        let drawHeight = canvas.height;
        let offsetX = 0;
        let offsetY = 0;

        if (canvasRatio > imgRatio) {
          drawHeight = canvas.width / imgRatio;
          offsetY = (canvas.height - drawHeight) / 2;
        } else {
          drawWidth = canvas.height * imgRatio;
          offsetX = (canvas.width - drawWidth) / 2;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
    };

    if (scrollDriven) {
      // Subscribe to scroll progress
      const unsubscribe = smoothProgress.on("change", (latest) => {
        // map 0..1 to 0..frameCount-1
        let targetFrame = Math.floor(latest * (frameCount - 1));
        if (targetFrame < 0) targetFrame = 0;
        if (targetFrame >= frameCount) targetFrame = frameCount - 1;
        
        drawFrame(targetFrame);
      });
      
      // Draw initial frame
      drawFrame(0);

      // Handle resize
      const handleResize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        // Redraw current frame after resize
        drawFrame(Math.floor(smoothProgress.get() * (frameCount - 1)));
      };
      handleResize();
      window.addEventListener("resize", handleResize);

      return () => {
        unsubscribe();
        window.removeEventListener("resize", handleResize);
      };
    } else {
      // Loop rendering
      const render = () => {
        drawFrame(frameRef.current);
        frameRef.current = (frameRef.current + 1) % imagesRef.current.length;
        requestRef.current = requestAnimationFrame(render);
      };

      const handleResize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };
      handleResize();
      window.addEventListener("resize", handleResize);

      requestRef.current = requestAnimationFrame(render);

      return () => {
        window.removeEventListener("resize", handleResize);
        if (requestRef.current) cancelAnimationFrame(requestRef.current);
      };
    }
  }, [loaded, scrollDriven, frameCount, smoothProgress]);

  return (
    <div className="fixed inset-0 z-0 bg-[#050505]">
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#050505] z-10">
          <div className="w-16 h-16 border-4 border-glow-primary/20 border-t-glow-primary rounded-full animate-spin"></div>
        </div>
      )}
      <canvas
        ref={canvasRef}
        className="block w-full h-full object-cover transition-opacity duration-1000"
        style={{ opacity: loaded ? 1 : 0 }}
      />
    </div>
  );
}
