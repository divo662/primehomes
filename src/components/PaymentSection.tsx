import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { CreditCard, Banknote, Calendar, Shield, ArrowRight, Sparkles } from 'lucide-react';

const PaymentSection = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  
  // Mouse tracking for 3D effects (disabled on mobile)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 700 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // Advanced scroll-based animations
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

  // Background color transition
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

  // Title animation
  const titleOpacity = useTransform(scrollYProgress, [0.05, 0.2], [0, 1]);
  const titleY = useTransform(scrollYProgress, [0.05, 0.2], [30, 0]);
  const titleScale = useTransform(scrollYProgress, [0.05, 0.2], [0.9, 1]);

  // Cards stagger animation
  const cardsOpacity = useTransform(scrollYProgress, [0.15, 0.35], [0, 1]);
  const cardsY = useTransform(scrollYProgress, [0.15, 0.35], [50, 0]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Only enable 3D effects on desktop
      if (window.innerWidth > 768) {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        
        const x = (clientX - innerWidth / 2) / innerWidth;
        const y = (clientY - innerHeight / 2) / innerHeight;
        
        mouseX.set(x * 15);
        mouseY.set(y * 20);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const paymentMethods = [
    {
      id: 1,
      icon: CreditCard,
      title: 'House on Credit',
      description: 'We work with leading banks across the country providing credit options up to 30 years.',
      color: '#10b981',
      gradient: 'linear-gradient(135deg, #10b981, #059669)'
    },
    {
      id: 2,
      icon: Banknote,
      title: 'Maternal Capital',
      description: 'If you have received maternal capital from the government, you can use it for your home purchase.',
      color: '#3b82f6',
      gradient: 'linear-gradient(135deg, #3b82f6, #2563eb)'
    },
    {
      id: 3,
      icon: Calendar,
      title: 'Installments',
      description: 'We work with government installment programs. Get all necessary information from our managers.',
      color: '#8b5cf6',
      gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)'
    },
    {
      id: 4,
      icon: Shield,
      title: 'Cash Payment',
      description: 'Pay in cash and receive a special discount on your purchase without additional fees.',
      color: '#f59e0b',
      gradient: 'linear-gradient(135deg, #f59e0b, #d97706)'
    }
  ];

  // Floating particles component
  const FloatingParticles = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-emerald-400/30 rounded-full"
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

  return (
    <motion.section 
      ref={sectionRef}
      style={{
        background: bgColor,
        height: window.innerWidth > 768 ? '120vh' : '180vh' // Much more height on mobile
      }}
      className="relative overflow-hidden pb-8 sm:pb-12 md:pb-16 lg:pb-20"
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
          <FloatingParticles />
          
          {/* Animated Background Grid */}
          <motion.div 
            className="absolute inset-0 opacity-5"
            style={{ opacity: titleOpacity }}
          >
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,0,0,0.15) 1px, transparent 0)`,
              backgroundSize: '50px 50px'
            }} />
          </motion.div>

          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <motion.div
              style={{
                opacity: titleOpacity,
                y: titleY,
                scale: titleScale
              }}
              className="space-y-3 sm:space-y-4"
            >
              <motion.h2 
                className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 leading-tight"
                whileHover={{ 
                  filter: 'hue-rotate(360deg)',
                  transition: { duration: 2, ease: "easeInOut" }
                }}
              >
                We Offer Payment Methods
              </motion.h2>
              <motion.p 
                className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-600 max-w-2xl mx-auto px-2"
                style={{
                  opacity: titleOpacity,
                  y: titleY
                }}
              >
                Choose the payment option that works best for your financial situation
              </motion.p>
            </motion.div>
          </div>

          {/* Cards Container with STAGGERED SCROLL ANIMATION */}
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 lg:gap-8"
            style={{
              opacity: cardsOpacity,
              y: cardsY
            }}
          >
            {paymentMethods.map((method, index) => {
              const IconComponent = method.icon;
              return (
                <motion.div
                  key={method.id}
                  initial={{ opacity: 0, y: 30, rotateX: window.innerWidth > 768 ? -90 : 0 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ 
                    delay: index * 0.15,
                    duration: 0.8,
                    type: "spring",
                    stiffness: 100
                  }}
                  onHoverStart={() => setHoveredCard(method.id)}
                  onHoverEnd={() => setHoveredCard(null)}
                  onClick={() => setActiveCard(activeCard === method.id ? null : method.id)}
                  className="relative group cursor-pointer"
                  whileHover={{ 
                    scale: window.innerWidth > 768 ? 1.05 : 1.02,
                    z: 50
                  }}
                  whileTap={{ scale: 0.98 }} // Mobile tap feedback
                >
                  {/* 3D Card with Advanced Effects */}
                  <motion.div
                    whileHover={{ 
                      scale: window.innerWidth > 768 ? 1.05 : 1.02, 
                      rotateY: window.innerWidth > 768 ? 5 : 0,
                      rotateX: window.innerWidth > 768 ? 5 : 0,
                      boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
                    }}
                    className="bg-gray-900 text-white p-3 sm:p-4 md:p-6 lg:p-8 rounded-lg sm:rounded-xl lg:rounded-2xl h-full transition-all duration-300 relative overflow-hidden min-h-[200px] sm:min-h-[220px] md:min-h-[240px] lg:min-h-[280px]"
                    style={{
                      transformStyle: 'preserve-3d'
                    }}
                  >
                    {/* Animated background gradient */}
                    <motion.div
                      className="absolute inset-0 rounded-lg sm:rounded-xl lg:rounded-2xl"
                      style={{
                        background: method.gradient,
                        opacity: 0.1
                      }}
                      animate={{
                        background: [
                          method.gradient,
                          `linear-gradient(135deg, ${method.color}40, transparent)`,
                          method.gradient
                        ]
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                    
                    {/* Glowing border effect */}
                    <motion.div
                      className="absolute inset-0 rounded-lg sm:rounded-xl lg:rounded-2xl"
                      animate={{
                        boxShadow: hoveredCard === method.id ? [
                          `0 0 0 0 ${method.color}40`,
                          `0 0 0 8px ${method.color}00`,
                          `0 0 0 0 ${method.color}40`
                        ] : "none"
                      }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                    />
                    
                    {/* Icon Container with 3D effect */}
                    <motion.div 
                      className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-emerald-600 rounded-lg sm:rounded-xl lg:rounded-2xl mb-3 sm:mb-4 md:mb-6 relative"
                      style={{ transform: window.innerWidth > 768 ? `translateZ(20px)` : 'none' }}
                      whileHover={{ 
                        scale: 1.1,
                        rotateY: window.innerWidth > 768 ? 15 : 0,
                        backgroundColor: method.color
                      }}
                    >
                      <motion.div
                        animate={{ 
                          rotate: hoveredCard === method.id ? [0, 360] : 0,
                          scale: hoveredCard === method.id ? 1.2 : 1
                        }}
                        transition={{ duration: 0.5 }}
                      >
                        <IconComponent 
                          className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 lg:h-8 lg:w-8 text-white" 
                        />
                      </motion.div>
                      
                      {/* Sparkle effect */}
                      <motion.div
                        className="absolute inset-0"
                        animate={{
                          background: hoveredCard === method.id ? 
                            `radial-gradient(circle, ${method.color}40, transparent)` : 
                            'transparent'
                        }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.div>
                    
                    {/* Text Content */}
                    <div className="relative" style={{ transform: window.innerWidth > 768 ? `translateZ(10px)` : 'none' }}>
                      <motion.h3 
                        className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-semibold mb-2 sm:mb-3 md:mb-4"
                        animate={{ 
                          color: hoveredCard === method.id ? method.color : '#ffffff'
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {method.title}
                      </motion.h3>
                      <motion.p 
                        className="text-xs sm:text-xs md:text-sm lg:text-base text-gray-300 leading-relaxed"
                        animate={{ 
                          color: hoveredCard === method.id ? '#e5e7eb' : '#d1d5db'
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {method.description}
                      </motion.p>
                    </div>
                    
                    {/* Animated Arrow */}
                    <motion.div
                      animate={{ 
                        x: hoveredCard === method.id ? 5 : 0,
                        scale: hoveredCard === method.id ? 1.2 : 1,
                        opacity: hoveredCard === method.id ? 1 : 0.7
                      }}
                      transition={{ duration: 0.3 }}
                      className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 text-gray-400 group-hover:text-white transition-colors"
                      style={{ transform: window.innerWidth > 768 ? `translateZ(15px)` : 'none' }}
                    >
                      <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5" />
                    </motion.div>
                    
                    {/* Number Badge */}
                    <motion.div 
                      className="absolute top-3 right-3 sm:top-4 sm:right-4 w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 bg-white rounded-full flex items-center justify-center"
                      style={{ transform: window.innerWidth > 768 ? `translateZ(15px)` : 'none' }}
                      whileHover={{ 
                        scale: 1.1,
                        backgroundColor: method.color,
                        color: '#ffffff'
                      }}
                    >
                      <span className="text-gray-900 font-bold text-xs sm:text-xs md:text-sm group-hover:text-white transition-colors">
                        {index + 1}
                      </span>
                    </motion.div>
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default PaymentSection;