'use client';

import { useEffect, useState } from 'react';

type ParallaxHeaderProps = {
  title: string;
  subtitle?: string;
  imagePath: string;
};

export default function ParallaxHeader({ title, subtitle, imagePath }: ParallaxHeaderProps) {
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollOffset(window.scrollY * 0.5);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative h-[60vh] md:h-[70vh] lg:h-[80vh] overflow-hidden">
      <div
        className="absolute inset-0 w-full h-full scale-105"
        style={{
          backgroundImage: `url(${imagePath})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transform: `translateY(${scrollOffset}px)`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black/60" />
      <div className="relative h-full flex items-start pt-[8vh] md:pt-[10vh] lg:pt-[12vh]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 drop-shadow-lg">
              {title}
            </h1>
            {subtitle && (
              <p className="text-base sm:text-lg md:text-xl text-white/95 drop-shadow-md">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
