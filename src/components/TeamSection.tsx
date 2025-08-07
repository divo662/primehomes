import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { Phone, User, MapPin } from 'lucide-react';

const TeamSection = () => {
  const [counters, setCounters] = useState({ first: 0, second: 0, third: 0 });
  const sectionRef = useRef<HTMLElement>(null);
  
  // Mouse tracking for 3D effects (disabled on mobile)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 700 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // COOL SCROLL TRANSITIONS - FAST AND COMPACT
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  // Section animations
  const sectionWidth = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    ['90%', '100%', '100%', '85%']
  );

  const sectionOpacity = useTransform(
    scrollYProgress,
    [0, 0.05, 0.95, 1],
    [0.7, 1, 1, 0.8]
  );
  
  const sectionScale = useTransform(
    scrollYProgress,
    [0, 0.05, 0.95, 1],
    [0.95, 1, 1, 0.98]
  );

  // Background color transition: white -> gradient -> white
  const bgColor = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [
      '#ffffff',
      'linear-gradient(135deg, #ffffff 0%, #f8fafc 50%, #ffffff 100%)',
      'linear-gradient(135deg, #ffffff 0%, #f8fafc 50%, #ffffff 100%)',
      '#ffffff'
    ]
  );

  // Left panel slide-in animation (FAST)
  const leftPanelX = useTransform(scrollYProgress, [0.05, 0.25], [-100, 0]);
  const leftPanelOpacity = useTransform(scrollYProgress, [0.05, 0.25], [0, 1]);
  const leftPanelScale = useTransform(scrollYProgress, [0.05, 0.25], [0.8, 1]);

  // Right panel slide-in animation (FAST)
  const rightPanelX = useTransform(scrollYProgress, [0.1, 0.3], [100, 0]);
  const rightPanelOpacity = useTransform(scrollYProgress, [0.1, 0.3], [0, 1]);
  const rightPanelScale = useTransform(scrollYProgress, [0.1, 0.3], [0.8, 1]);

  // Title animation
  const titleOpacity = useTransform(scrollYProgress, [0.05, 0.2], [0, 1]);
  const titleY = useTransform(scrollYProgress, [0.05, 0.2], [30, 0]);
  const titleScale = useTransform(scrollYProgress, [0.05, 0.2], [0.9, 1]);

  // Team avatars animation
  const avatarsOpacity = useTransform(scrollYProgress, [0.15, 0.35], [0, 1]);
  const avatarsY = useTransform(scrollYProgress, [0.15, 0.35], [20, 0]);

  // Stats animation
  const statsOpacity = useTransform(scrollYProgress, [0.25, 0.45], [0, 1]);
  const statsY = useTransform(scrollYProgress, [0.25, 0.45], [30, 0]);

  // Video panel animation
  const videoOpacity = useTransform(scrollYProgress, [0.1, 0.3], [0, 1]);
  const videoScale = useTransform(scrollYProgress, [0.1, 0.3], [0.9, 1]);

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
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Counter animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animateCounters();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const animateCounters = () => {
    const targets = { first: 96, second: 94, third: 480 };
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const easeProgress = 1 - Math.pow(1 - progress, 3); // Ease out cubic

      setCounters({
        first: Math.floor(targets.first * easeProgress),
        second: Math.floor(targets.second * easeProgress),
        third: Math.floor(targets.third * easeProgress)
      });

      if (step >= steps) {
        clearInterval(timer);
        setCounters(targets);
      }
    }, stepDuration);
  };

  const teamMembers = [
    {
      id: 1,
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150",
      name: "Michael Johnson"
    },
    {
      id: 2,
      image: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150",
      name: "Sarah Davis"
    },
    {
      id: 3,
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150",
      name: "David Wilson"
    },
    {
      id: 4,
      image: "https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?auto=compress&cs=tinysrgb&w=150",
      name: "Emily Chen"
    }
  ];

  const stats = [
    { number: counters.first, label: "Successful Transactions Monthly", suffix: "+" },
    { number: counters.second, label: "Customer Satisfaction Rate", suffix: "%" },
    { number: counters.third, label: "Exquisite Properties Ready for Your Selection", suffix: "" }
  ];

  // Glitch effect for numbers
  const GlitchNumber = ({ children, className }: { children: React.ReactNode, className?: string }) => {
    const [isGlitching, setIsGlitching] = useState(false);

    useEffect(() => {
      const glitchInterval = setInterval(() => {
        if (Math.random() < 0.1) { // 10% chance to glitch
          setIsGlitching(true);
          setTimeout(() => setIsGlitching(false), 100);
        }
      }, 2000);

      return () => clearInterval(glitchInterval);
    }, []);

    return (
      <motion.div
        className={className}
        animate={isGlitching ? {
          x: [0, -2, 2, 0],
          filter: ['hue-rotate(0deg)', 'hue-rotate(90deg)', 'hue-rotate(0deg)']
        } : {}}
        transition={{ duration: 0.1 }}
      >
        {children}
      </motion.div>
    );
  };

  return (
    <motion.section 
      ref={sectionRef}
      style={{
        background: bgColor,
        height: window.innerWidth > 768 ? '150vh' : '150vh' // Shorter height on mobile
      }}
      className="relative overflow-hidden"
    >
      {/* Sticky container for smooth scroll effects */}
      <div className="sticky top-0 h-screen flex flex-col justify-start pt-8 sm:pt-12 md:pt-16 lg:pt-20">
        <motion.div 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full"
          style={{ 
            width: sectionWidth,
            opacity: sectionOpacity,
            scale: sectionScale
          }}
        >
          {/* Animated Background Particles */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-emerald-400/30 rounded-full"
                initial={{
                  x: Math.random() * window.innerWidth,
                  y: Math.random() * window.innerHeight,
                }}
                animate={{
                  x: Math.random() * window.innerWidth,
                  y: Math.random() * window.innerHeight,
                }}
                transition={{
                  duration: Math.random() * 15 + 10,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
            
            {/* Left Section - Information Panel with COOL SCROLL ANIMATIONS */}
            <motion.div
              style={{
                x: window.innerWidth > 768 ? leftPanelX : 0,
                opacity: leftPanelOpacity,
                scale: leftPanelScale
              }}
              className="space-y-8 sm:space-y-12 order-2 lg:order-1"
            >
              {/* Company Description */}
              <div className="space-y-4 sm:space-y-6">
                <motion.h2 
                  className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight"
                  style={{
                    opacity: titleOpacity,
                    y: titleY,
                    scale: titleScale,
                    background: 'linear-gradient(45deg, #1f2937, #374151, #4b5563)',
                    backgroundSize: '200% 200%',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    animation: 'gradientShift 4s ease-in-out infinite'
                  }}
                >
                  Golden Gate Properties
                </motion.h2>
                <motion.p 
                  className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed"
                  style={{
                    opacity: titleOpacity,
                    y: titleY
                  }}
                >
                  We offer more than just real estate services. We provide an unparalleled experience 
                  that transforms your property dreams into reality.
                </motion.p>
              </div>

              {/* Team Section */}
              <motion.div 
                className="space-y-3 sm:space-y-4"
                style={{
                  opacity: avatarsOpacity,
                  y: avatarsY
                }}
              >
                <motion.h3 
                  className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900"
                >
                  Meet Our Professional Team
                </motion.h3>
                <div className="flex -space-x-2 sm:-space-x-4">
                  {teamMembers.map((member, index) => (
                    <motion.div
                      key={member.id}
                      initial={{ opacity: 0, scale: 0.8, rotateY: window.innerWidth > 768 ? -90 : 0 }}
                      animate={{ 
                        opacity: 1, 
                        scale: 1, 
                        rotateY: 0,
                        y: window.innerWidth > 768 ? [-10, 10, -10] : 0
                      }}
                      transition={{ 
                        delay: index * 0.2,
                        duration: 0.8,
                        type: "spring",
                        stiffness: 100,
                        y: window.innerWidth > 768 ? {
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut"
                        } : {}
                      }}
                      className="relative group"
                      style={{ zIndex: teamMembers.length - index }}
                      whileHover={{ 
                        scale: 1.1,
                        rotateY: window.innerWidth > 768 ? 10 : 0,
                        rotateX: window.innerWidth > 768 ? 5 : 0,
                        z: 50
                      }}
                    >
                      <motion.img
                        src={member.image}
                        alt={member.name}
                        className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full object-cover shadow-lg transition-all duration-300"
                        style={{
                          filter: 'brightness(1.1) contrast(1.1)'
                        }}
                        whileHover={{
                          scale: 1.05
                        }}
                      />
                      {/* Particle effect around avatar */}
                      <motion.div
                        className="absolute inset-0 rounded-full"
                        animate={{
                          boxShadow: [
                            "0 0 0 0 rgba(16, 185, 129, 0.4)",
                            "0 0 0 10px rgba(16, 185, 129, 0)",
                            "0 0 0 0 rgba(16, 185, 129, 0)"
                          ]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: index * 0.5
                        }}
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Statistics */}
              <motion.div 
                className="space-y-6 sm:space-y-8"
                style={{
                  opacity: statsOpacity,
                  y: statsY
                }}
              >
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    className="space-y-2"
                    whileHover={{ 
                      scale: window.innerWidth > 768 ? 1.02 : 1.01,
                      x: window.innerWidth > 768 ? 10 : 0
                    }}
                  >
                    <GlitchNumber className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-black">
                      {stat.number}{stat.suffix}
                    </GlitchNumber>
                    <motion.div 
                      className="text-xs sm:text-sm text-gray-600"
                      whileHover={{ color: '#10b981' }}
                      transition={{ duration: 0.3 }}
                    >
                      {stat.label}
                    </motion.div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Section - Video Panel with COOL SCROLL ANIMATIONS */}
            <motion.div
              style={{
                x: window.innerWidth > 768 ? rightPanelX : 0,
                opacity: rightPanelOpacity,
                scale: rightPanelScale,
                transformStyle: 'preserve-3d',
                transform: window.innerWidth > 768 ? `rotateY(${springX.get() * 0.3}deg) rotateX(${springY.get() * 0.3}deg)` : 'none'
              }}
              className="relative order-1 lg:order-2"
            >
              {/* Main Video Container */}
              <motion.div 
                className="relative bg-gray-100 rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl"
                style={{
                  opacity: videoOpacity,
                  scale: videoScale
                }}
                whileHover={{ 
                  scale: window.innerWidth > 768 ? 1.02 : 1.01,
                  boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Video/Image */}
                <div className="relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] xl:h-[700px] overflow-hidden">
                  <motion.img
                    src="https://images.pexels.com/photos/1031593/pexels-photo-1031593.jpeg"
                    alt="Cityscape View"
                    className="w-full h-full object-cover"
                    style={{
                      transform: window.innerWidth > 768 ? `translateZ(20px)` : 'none',
                      filter: 'brightness(1.1) contrast(1.1)'
                    }}
                  />
                  
                  {/* Overlay Elements */}
                  
                  {/* Contact Button - Top Right */}
                  <motion.div 
                    className="absolute top-3 right-3 sm:top-6 sm:right-6"
                    style={{ transform: window.innerWidth > 768 ? `translateZ(30px)` : 'none' }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <motion.button 
                      className="bg-white/90 backdrop-blur-sm text-gray-900 px-2 py-1 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium flex items-center space-x-1 sm:space-x-2 hover:bg-white transition-colors shadow-lg"
                      whileHover={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <motion.div
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                      >
                        <Phone className="w-3 h-3 sm:w-4 sm:h-4" />
                      </motion.div>
                      <span>Contact Us Now</span>
                    </motion.button>
                  </motion.div>

                  {/* Building Your Dreams Text - Bottom Left */}
                  <motion.div 
                    className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6"
                    style={{ transform: window.innerWidth > 768 ? `translateZ(30px)` : 'none' }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <motion.h3 
                      className="text-white text-sm sm:text-lg lg:text-xl font-bold drop-shadow-lg"
                      animate={{ 
                        textShadow: [
                          "2px 2px 4px rgba(0,0,0,0.5)",
                          "2px 2px 20px rgba(16, 185, 129, 0.8)",
                          "2px 2px 4px rgba(0,0,0,0.5)"
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      Building Your Dreams
                    </motion.h3>
                  </motion.div>

                  {/* Location Icon - Bottom Right */}
                  <motion.div 
                    className="absolute bottom-3 right-3 sm:bottom-6 sm:right-6"
                    style={{ transform: window.innerWidth > 768 ? `translateZ(30px)` : 'none' }}
                    whileHover={{ scale: 1.1 }}
                  >
                    <motion.div 
                      className="bg-white/20 backdrop-blur-sm rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center border border-white/30"
                      whileHover={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.3)',
                        borderColor: '#10b981'
                      }}
                      animate={{ 
                        boxShadow: [
                          "0 0 0 0 rgba(255,255,255,0.4)",
                          "0 0 0 10px rgba(255,255,255,0)",
                          "0 0 0 0 rgba(255,255,255,0)"
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </motion.div>
                  </motion.div>

                  {/* Video Progress - Bottom Center */}
                  <motion.div 
                    className="absolute bottom-2 sm:bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 backdrop-blur-sm rounded-lg px-2 py-1 sm:px-3 sm:py-1"
                    style={{ transform: window.innerWidth > 768 ? `translateZ(30px)` : 'none' }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <span className="text-white text-xs sm:text-sm font-medium">0:15 / 0:38</span>
                  </motion.div>

                  {/* Special Offer Floating Box - Bottom Center */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ 
                      opacity: 1, 
                      y: window.innerWidth > 768 ? [-10, 10, -10] : 0
                    }}
                    transition={{ 
                      delay: 1,
                      y: window.innerWidth > 768 ? {
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                      } : {}
                    }}
                    className="absolute bottom-12 sm:bottom-20 left-1/2 transform -translate-x-1/2 bg-gray-900/90 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 shadow-2xl"
                    style={{ transform: window.innerWidth > 768 ? `translateZ(40px)` : 'none' }}
                    whileHover={{ 
                      scale: 1.05,
                      backgroundColor: 'rgba(17, 24, 39, 0.95)'
                    }}
                  >
                    <div className="text-center">
                      <motion.div 
                        className="text-emerald-400 text-xs sm:text-sm font-semibold mb-1"
                        animate={{ 
                          color: ['#10b981', '#3b82f6', '#8b5cf6', '#10b981']
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                      >
                        Special Offer
                      </motion.div>
                      <div className="text-white text-xs sm:text-sm flex items-center justify-center space-x-1 sm:space-x-2">
                        <motion.div
                          animate={{ rotate: [0, 360] }}
                          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        >
                          <User className="w-3 h-3 sm:w-4 sm:h-4" />
                        </motion.div>
                        <span>Get The Consultation With Our Expert</span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes gradientShift {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }
        `
      }} />
    </motion.section>
  );
};

export default TeamSection; 