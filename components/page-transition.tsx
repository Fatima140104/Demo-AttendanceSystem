'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';

interface PageTransitionProps {
  children: React.ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const tl = gsap.timeline();

    // Set initial state - blurred and faded
    gsap.set(containerRef.current, {
      opacity: 0,
      filter: 'blur(10px)',
    });

    // Animate in with blur fade effect
    tl.to(containerRef.current, {
      opacity: 1,
      filter: 'blur(0px)',
      duration: 0.8,
      ease: 'power2.out',
    });

    // Cleanup function to animate out on unmount
    return () => {
      if (containerRef.current) {
        gsap.to(containerRef.current, {
          opacity: 0,
          filter: 'blur(5px)',
          duration: 0.3,
          ease: 'power2.in',
        });
      }
    };
  }, [pathname]);

  return (
    <div ref={containerRef} className='w-full h-full'>
      {children}
    </div>
  );
}
