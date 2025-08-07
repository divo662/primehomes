import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { Play, ArrowDown, ArrowRight, Zap, Sparkles, Target } from 'lucide-react';

const SolutionsSection = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const [glitchText, setGlitchText] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  
  // Mouse tracking for 3D effects
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 700 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // Advanced scroll-based animations like BuildingVideoSection
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  // COOL SCROLL TRANSITIONS - FAST AND COMPACT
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

  // Background color transition: dark -> gradient -> dark (FAST)
  const bgColor = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [
      '#010101',
      'linear-gradient(135deg, #010101 0%, #1a1a1a 50%, #010101 100%)',
      'linear-gradient(135deg, #010101 0%, #1a1a1a 50%, #010101 100%)',
      '#010101'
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

  // Cards stagger animation (FAST)
  const cardsOpacity = useTransform(scrollYProgress, [0.15, 0.35], [0, 1]);
  const cardsY = useTransform(scrollYProgress, [0.15, 0.35], [50, 0]);

  // Title text animation (FAST)
  const titleOpacity = useTransform(scrollYProgress, [0.05, 0.2], [0, 1]);
  const titleY = useTransform(scrollYProgress, [0.05, 0.2], [30, 0]);
  const titleScale = useTransform(scrollYProgress, [0.05, 0.2], [0.9, 1]);

  // Call to action animation (FAST)
  const ctaOpacity = useTransform(scrollYProgress, [0.25, 0.4], [0, 1]);
  const ctaX = useTransform(scrollYProgress, [0.25, 0.4], [-20, 0]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Only enable 3D effects on desktop
      if (window.innerWidth > 768) {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        
        const x = (clientX - innerWidth / 2) / innerWidth;
        const y = (clientY - innerHeight / 2) / innerHeight;
        
        mouseX.set(x * 15);
        mouseY.set(y * 15);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Glitch effect for title
  useEffect(() => {
    const glitchInterval = setInterval(() => {
      if (Math.random() < 0.15) { // 15% chance to glitch
        setGlitchText(true);
        setTimeout(() => setGlitchText(false), 150);
      }
    }, 3000);

    return () => clearInterval(glitchInterval);
  }, []);

  const solutions = [
    {
      id: 1,
      image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=150",
      title: "Market Analysis",
      description: "Comprehensive market insights and trends",
      icon: Zap,
      color: "#10b981"
    },
    {
      id: 2,
      image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=150",
      title: "Investment Strategy",
      description: "Investment opportunities and ROI analysis",
      icon: Target,
      color: "#3b82f6"
    },
    {
      id: 3,
      image: "https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=150",
      title: "Property Valuation",
      description: "Property valuation and assessment",
      icon: Sparkles,
      color: "#8b5cf6"
    },
    {
      id: 4,
      image: "https://images.pexels.com/photos/1571471/pexels-photo-1571471.jpeg?auto=compress&cs=tinysrgb&w=150",
      title: "Portfolio Management",
      description: "Luxury property portfolio management",
      icon: Play,
      color: "#f59e0b"
    }
  ];

  // Floating particles component
  const FloatingParticles = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-emerald-400/40 rounded-full"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            scale: 0
          }}
          animate={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            scale: [0, 1, 0]
          }}
          transition={{
            duration: Math.random() * 8 + 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 2
          }}
        />
      ))}
    </div>
  );

  // Glitch text component
  const GlitchText = ({ children, className }: { children: React.ReactNode, className?: string }) => (
    <motion.div
      className={className}
      animate={glitchText ? {
        x: [0, -2, 2, 0],
        filter: ['hue-rotate(0deg)', 'hue-rotate(90deg)', 'hue-rotate(0deg)'],
        textShadow: [
          'none',
          '2px 0 #ff0000, -2px 0 #00ff00',
          'none'
        ]
      } : {}}
      transition={{ duration: 0.1 }}
    >
      {children}
    </motion.div>
  );

  return (
    <motion.section 
      ref={sectionRef}
      style={{
        background: bgColor,
        height: window.innerWidth > 768 ? '140vh' : '120vh' // Shorter height on mobile
      }}
      className="relative overflow-hidden"
    >
      {/* Sticky container for smooth scroll effects */}
      <div className="sticky top-0 h-screen flex items-center justify-center">
        <motion.div 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
          style={{ 
            width: sectionWidth,
            opacity: sectionOpacity,
            scale: sectionScale
          }}
        >
          <FloatingParticles />
          
          {/* Animated Background Grid */}
          <motion.div 
            className="absolute inset-0 opacity-10"
            style={{ opacity: titleOpacity }}
          >
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
              backgroundSize: '50px 50px'
            }} />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
            
            {/* Left Panel - Information with COOL SCROLL ANIMATIONS */}
            <motion.div
              style={{
                x: window.innerWidth > 768 ? leftPanelX : 0,
                opacity: leftPanelOpacity,
                scale: leftPanelScale,
                transformStyle: 'preserve-3d',
                transform: window.innerWidth > 768 ? `rotateY(${springX.get() * 0.5}deg) rotateX(${springY.get() * 0.5}deg)` : 'none'
              }}
              className="space-y-6 sm:space-y-8 order-2 lg:order-1"
            >
              {/* Main Title with Glitch Effect and SCROLL ANIMATION */}
              <motion.div 
                className="space-y-3 sm:space-y-4"
                style={{
                  opacity: titleOpacity,
                  y: titleY,
                  scale: titleScale
                }}
              >
                <GlitchText className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight">
                  Tailored Solutions
                </GlitchText>
                <GlitchText className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight">
                  for Your Real Estate
                </GlitchText>
                <GlitchText className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight">
                  Needs
                </GlitchText>
              </motion.div>
              
              {/* Animated Call to Action with SCROLL ANIMATION */}
              <motion.button
                style={{
                  opacity: ctaOpacity,
                  x: window.innerWidth > 768 ? ctaX : 0
                }}
                whileHover={{ 
                  x: window.innerWidth > 768 ? 10 : 0,
                  scale: 1.05,
                  boxShadow: "0 10px 25px rgba(16, 185, 129, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-3 text-white text-base sm:text-lg font-medium group relative overflow-hidden"
              >
                <motion.div 
                  className="w-2 h-2 bg-emerald-400 rounded-full"
                  animate={{
                    scale: [1, 1.5, 1],
                    boxShadow: [
                      "0 0 0 0 rgba(16, 185, 129, 0.4)",
                      "0 0 0 10px rgba(16, 185, 129, 0)",
                      "0 0 0 0 rgba(16, 185, 129, 0)"
                    ]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
                <span>Explore More</span>
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </motion.div>
                
                {/* Hover effect background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 rounded-lg"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '0%' }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </motion.div>

            {/* Right Panel - Interactive Cards with COOL SCROLL ANIMATIONS */}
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
              {/* Cards Container with STAGGERED SCROLL ANIMATION */}
              <motion.div 
                className="space-y-3 sm:space-y-4"
                style={{
                  opacity: cardsOpacity,
                  y: cardsY
                }}
              >
                {solutions.map((solution, index) => {
                  const IconComponent = solution.icon;
                  return (
                    <motion.div
                      key={solution.id}
                      initial={{ opacity: 0, y: 20, rotateX: window.innerWidth > 768 ? -90 : 0 }}
                      animate={{ opacity: 1, y: 0, rotateX: 0 }}
                      transition={{ 
                        delay: index * 0.2,
                        duration: 0.8,
                        type: "spring",
                        stiffness: 100
                      }}
                      onHoverStart={() => setHoveredCard(solution.id)}
                      onHoverEnd={() => setHoveredCard(null)}
                      onClick={() => setActiveCard(activeCard === solution.id ? null : solution.id)}
                      className="relative group cursor-pointer"
                      whileHover={{ 
                        scale: window.innerWidth > 768 ? 1.02 : 1.01,
                        z: 50
                      }}
                    >
                      {/* Card with 3D effects */}
                      <motion.div
                        whileHover={{ 
                          scale: window.innerWidth > 768 ? 1.02 : 1.01, 
                          x: window.innerWidth > 768 ? 10 : 0,
                          rotateY: window.innerWidth > 768 ? 5 : 0,
                          boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
                        }}
                        className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 flex items-center space-x-3 sm:space-x-4 shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden"
                        style={{
                          transformStyle: 'preserve-3d'
                        }}
                      >
                        {/* Animated background gradient */}
                        <motion.div
                          className="absolute inset-0 rounded-xl sm:rounded-2xl"
                          style={{
                            background: `linear-gradient(45deg, ${solution.color}20, transparent)`
                          }}
                          animate={{
                            background: [
                              `linear-gradient(45deg, ${solution.color}20, transparent)`,
                              `linear-gradient(45deg, transparent, ${solution.color}20)`,
                              `linear-gradient(45deg, ${solution.color}20, transparent)`
                            ]
                          }}
                          transition={{ duration: 3, repeat: Infinity }}
                        />
                        
                        {/* Circular Image with 3D effect */}
                        <motion.div 
                          className="w-12 h-12 sm:w-16 sm:h-16 rounded-full overflow-hidden flex-shrink-0 relative"
                          style={{ transform: window.innerWidth > 768 ? `translateZ(20px)` : 'none' }}
                          whileHover={{ 
                            scale: 1.1,
                            rotateY: window.innerWidth > 768 ? 15 : 0
                          }}
                        >
                          <motion.img
                            src={solution.image}
                            alt={solution.title}
                            className="w-full h-full object-cover"
                            whileHover={{ scale: 1.1 }}
                          />
                          {/* Glowing border effect */}
                          <motion.div
                            className="absolute inset-0 rounded-full"
                            animate={{
                              boxShadow: [
                                `0 0 0 0 ${solution.color}40`,
                                `0 0 0 8px ${solution.color}00`,
                                `0 0 0 0 ${solution.color}40`
                              ]
                            }}
                            transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                          />
                        </motion.div>
                        
                        {/* Text Content */}
                        <div className="flex-1 relative" style={{ transform: window.innerWidth > 768 ? `translateZ(10px)` : 'none' }}>
                          <div className="flex items-center space-x-2">
                            <motion.div
                              animate={{ 
                                rotate: hoveredCard === solution.id ? [0, 360] : 0,
                                scale: hoveredCard === solution.id ? 1.2 : 1
                              }}
                              transition={{ duration: 0.5 }}
                            >
                              <IconComponent 
                                className="w-4 h-4 sm:w-5 sm:h-5" 
                                style={{ color: solution.color }}
                              />
                            </motion.div>
                            <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-gray-900">
                              {solution.title}
                              {index > 0 && (
                                <motion.sup 
                                  className="text-xs sm:text-sm text-gray-500 ml-1"
                                  animate={{ 
                                    color: hoveredCard === solution.id ? solution.color : '#6b7280'
                                  }}
                                >
                                  0{index + 1}
                                </motion.sup>
                              )}
                            </h3>
                          </div>
                          <motion.p 
                            className="text-xs sm:text-sm text-gray-600"
                            animate={{ 
                              color: hoveredCard === solution.id ? '#374151' : '#6b7280'
                            }}
                          >
                            {solution.description}
                          </motion.p>
                        </div>
                        
                        {/* Animated Arrow */}
                        <motion.div
                          animate={{ 
                            y: hoveredCard === solution.id ? -2 : 0,
                            rotate: hoveredCard === solution.id ? 180 : 0,
                            scale: hoveredCard === solution.id ? 1.2 : 1
                          }}
                          transition={{ duration: 0.3 }}
                          className="text-gray-400 group-hover:text-gray-600 transition-colors relative"
                          style={{ transform: window.innerWidth > 768 ? `translateZ(15px)` : 'none' }}
                        >
                          <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5" />
                          {/* Arrow trail effect */}
                          <motion.div
                            className="absolute inset-0 w-4 h-4 sm:w-5 sm:h-5"
                            animate={{
                              background: hoveredCard === solution.id ? 
                                `radial-gradient(circle, ${solution.color}40, transparent)` : 
                                'transparent'
                            }}
                            transition={{ duration: 0.3 }}
                          />
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default SolutionsSection; 