import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, MapPin, Calendar, Home, X } from 'lucide-react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { Link } from 'react-router-dom';
import QuoteModal from './QuoteModal';

const HeroSection = () => {
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  
  // Mouse tracking for 3D effects (disabled on mobile)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 700 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Only enable 3D effects on desktop
      if (window.innerWidth > 768) {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        
        const x = (clientX - innerWidth / 2) / innerWidth;
        const y = (clientY - innerHeight / 2) / innerHeight;
        
        mouseX.set(x * 20);
        mouseY.set(y * 20);
        setMousePosition({ x: clientX, y: clientY });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const stats = [
    { icon: Home, value: '65+', label: 'Years of Experience' },
    { icon: Calendar, value: '7+', label: 'Projects Completed' },
    { icon: MapPin, value: '180+', label: 'Houses Since 2019' }
  ];

  // Character animation variants
  const characterVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.8,
        ease: "easeOut" as const
      }
    })
  };

  return (
    <>
      <section 
        ref={containerRef}
        className="bg-gradient-to-br from-gray-50 via-blue-50 to-emerald-50 py-8 sm:py-12 md:py-16 lg:py-20 overflow-hidden relative"
        style={{ perspective: '1000px' }}
      >
        {/* Animated Background Particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 sm:w-2 sm:h-2 bg-emerald-400/20 rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
              }}
              animate={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          ))}
        </div>

        <motion.div 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
          style={{ 
            y: window.innerWidth > 768 ? y : 0, 
            opacity: window.innerWidth > 768 ? opacity : 1 
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">
            <motion.div 
              className="space-y-6 sm:space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="space-y-3 sm:space-y-4">
                <motion.h1 
                  className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight"
                  whileHover={{ 
                    filter: 'hue-rotate(360deg)',
                    transition: { duration: 2, ease: "easeInOut" }
                  }}
                >
                  {/* Character-by-character animation */}
                  {"Ready-to-Move".split('').map((char, i) => (
                    <motion.span
                      key={i}
                      custom={i}
                      variants={characterVariants}
                      initial="hidden"
                      animate="visible"
                      className="inline-block"
                      style={{
                        textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
                        transformStyle: 'preserve-3d'
                      }}
                    >
                      {char === ' ' ? '\u00A0' : char}
                    </motion.span>
                  ))}
                  <br />
                  <motion.span 
                    className="text-emerald-600 block"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      delay: 1.2, 
                      duration: 0.8,
                      ease: "easeOut"
                    }}
                    style={{
                      background: 'linear-gradient(45deg, #10b981, #059669, #047857)',
                      backgroundSize: '200% 200%',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      animation: 'gradientShift 3s ease-in-out infinite'
                    }}
                  >
                    Modern Home
                  </motion.span>
                </motion.h1>
                
                <motion.p 
                  className="text-lg sm:text-xl text-gray-600 leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  From 100m² turnkey ready in just 2 months
                </motion.p>
                <motion.p 
                  className="text-sm sm:text-base text-gray-500 leading-relaxed"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  Built with premium materials and ecological technologies for your comfort and style. Our skilled craftsmen ensure every detail meets the highest standards.
                </motion.p>
              </div>

              <motion.div 
                className="flex flex-col sm:flex-row gap-3 sm:gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <motion.button 
                  onClick={() => setShowQuoteModal(true)}
                  className="relative bg-gray-900 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 overflow-hidden group text-sm sm:text-base"
                  whileHover={{ 
                    scale: 1.05,
                    backgroundColor: '#1f2937'
                  }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <span className="relative z-10">Request Quote</span>
                  <motion.div
                    className="relative z-10"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
                  </motion.div>
                </motion.button>
                
                <motion.button 
                  className="relative border border-gray-300 text-gray-700 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-medium transition-all duration-300 text-center overflow-hidden group text-sm sm:text-base"
                  whileHover={{ 
                    scale: 1.05,
                    backgroundColor: '#f9fafb',
                    borderColor: '#10b981'
                  }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  <Link to="/portfolio" className="relative z-10 block">
                    View Gallery
                  </Link>
                </motion.button>
              </motion.div>

              <motion.div 
                className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 pt-6 sm:pt-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
              >
                {stats.map((stat, index) => (
                  <motion.div 
                    key={index}
                    className="text-center relative group"
                    whileHover={{ 
                      scale: 1.05,
                      rotateY: window.innerWidth > 768 ? 5 : 0,
                      rotateX: window.innerWidth > 768 ? 5 : 0
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ 
                      delay: 1.2 + index * 0.1,
                      type: "spring", 
                      stiffness: 300,
                      damping: 20
                    }}
                  >
                    <motion.div 
                      className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3 relative overflow-hidden"
                      whileHover={{ 
                        scale: 1.1,
                        rotate: 360
                      }}
                      transition={{ duration: 0.6 }}
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-blue-400"
                        initial={{ scale: 0 }}
                        whileHover={{ scale: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                      <stat.icon className="h-4 w-4 sm:h-6 sm:w-6 text-emerald-600 relative z-10" />
                    </motion.div>
                    <motion.div 
                      className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ 
                        delay: 1.4 + index * 0.1,
                        type: "spring",
                        stiffness: 200
                      }}
                    >
                      {stat.value}
                    </motion.div>
                    <div className="text-xs sm:text-sm text-gray-500">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div 
              className="relative order-first lg:order-last"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              style={{
                transformStyle: 'preserve-3d',
                transform: window.innerWidth > 768 ? `rotateY(${springX}deg) rotateX(${springY}deg)` : 'none'
              }}
            >
              <motion.div 
                className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl"
                ref={imageRef}
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
                }}
                transition={{ duration: 0.3 }}
              >
                <motion.img
                  src="https://i.pinimg.com/1200x/09/49/35/094935004fe94d7fc940504e7cfb6919.jpg"
                  alt="Modern House"
                  className="w-full h-[300px] sm:h-[400px] md:h-[450px] lg:h-[500px] object-cover"
                  style={{
                    transform: window.innerWidth > 768 ? `translateZ(20px)` : 'none',
                    filter: 'brightness(1.1) contrast(1.1)'
                  }}
                />
                
                {/* Parallax overlay elements */}
                <motion.div 
                  className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-white/90 backdrop-blur-sm rounded-full px-3 py-2 sm:px-6 sm:py-3 flex items-center space-x-2 sm:space-x-3"
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.2 }}
                  style={{ transform: window.innerWidth > 768 ? `translateZ(30px)` : 'none' }}
                  whileHover={{ 
                    scale: 1.05,
                    backgroundColor: 'rgba(255, 255, 255, 0.95)'
                  }}
                >
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  >
                    <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-600" />
                  </motion.div>
                  <span className="text-xs sm:text-sm font-medium text-gray-900">Submit Request</span>
                </motion.div>
                
                <motion.div 
                  className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 bg-white/90 backdrop-blur-sm rounded-full px-3 py-2 sm:px-6 sm:py-3 flex items-center space-x-2 sm:space-x-3"
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.4 }}
                  style={{ transform: window.innerWidth > 768 ? `translateZ(30px)` : 'none' }}
                  whileHover={{ 
                    scale: 1.05,
                    backgroundColor: 'rgba(255, 255, 255, 0.95)'
                  }}
                >
                  <span className="text-xs sm:text-sm font-medium text-gray-900">+1 (999) 999-99-99</span>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes gradientShift {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }
        `
      }} />

      <QuoteModal 
        isOpen={showQuoteModal} 
        onClose={() => setShowQuoteModal(false)} 
      />
    </>
  );
};

export default HeroSection;