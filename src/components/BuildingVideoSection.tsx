import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const BuildingVideoSection = () => {
  const ref = useRef(null);
  // Use scroll progress for the section
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  // Video width: Mobile starts at 90%, Desktop starts at 40%
  const width = useTransform(
    scrollYProgress,
    [0, 0.4, 0.85, 1],
    [window.innerWidth > 768 ? '40%' : '90%', '100%', '100%', window.innerWidth > 768 ? '80%' : '95%']
  );

  // Fade and scale effects for smooth transitions
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.1, 0.9, 1],
    [0.8, 1, 1, 0.9]
  );
  
  const scale = useTransform(
    scrollYProgress,
    [0, 0.1, 0.9, 1],
    [0.98, 1, 1, 0.98]
  );

  // Text animation
  const textOpacity = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.1, 0.4], [40, 0]);
  const textScale = useTransform(scrollYProgress, [0.1, 0.4], [0.95, 1]);

  // Background color: white/gradient (0-0.85), #010101 (0.85-1)
  const bgColor = useTransform(
    scrollYProgress,
    [0, 0.85, 1],
    ['linear-gradient(to bottom right, #f8fafc, #f3f4f6)', 'linear-gradient(to bottom right, #f8fafc, #f3f4f6)', '#010101']
  );

  return (
    <motion.section
      ref={ref}
      style={{
        background: bgColor,
        height: window.innerWidth > 768 ? '200vh' : '150vh' // Shorter height on mobile
      }}
      className="relative hidden md:block" // Hide on mobile, show on medium screens and up
    >
      {/* Sticky container that centers the video */}
      <div className="sticky top-0 h-screen flex items-center justify-center px-2 sm:px-4 md:px-6 lg:px-8">
        <motion.div
          style={{ 
            width, 
            opacity,
            scale,
            aspectRatio: '16/9', 
            minWidth: 0, 
            maxWidth: '100vw' 
          }}
          className="relative overflow-hidden rounded-xl sm:rounded-2xl shadow-xl sm:shadow-2xl bg-black"
        >
          <video
            src="https://videos.pexels.com/video-files/7578542/7578542-uhd_2560_1440_30fps.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
          {/* Animated Text Overlay */}
          <motion.div
            style={{ opacity: textOpacity, y: textY, scale: textScale }}
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-3 sm:px-4 md:px-6"
          >
            <h2 className="text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold drop-shadow-lg text-center leading-tight">
              See How We Build
            </h2>
            <p className="text-white text-sm sm:text-base md:text-lg lg:text-xl mt-2 sm:mt-3 md:mt-4 font-medium drop-shadow-md text-center max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl leading-relaxed">
              Watch as our building comes to life through innovative design and sustainable construction.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default BuildingVideoSection; 