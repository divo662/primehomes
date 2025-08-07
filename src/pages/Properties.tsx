import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';
import { Filter, Grid, List, Search, Heart, Star, MapPin, Home, Building, Crown, Sparkles, ArrowRight, X } from 'lucide-react';
import { properties } from '../data/properties';
import { storage } from '../utils/localStorage';
import PropertyCard from '../components/PropertyCard';

const Properties = () => {
  const [searchParams] = useSearchParams();
  const [filteredProperties, setFilteredProperties] = useState(properties);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filters, setFilters] = useState({
    type: '',
    minPrice: '',
    maxPrice: '',
    beds: '',
    location: '',
    search: ''
  });
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  
  const pageRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  
  // Mouse tracking for 3D effects
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springConfig = { damping: 25, stiffness: 700 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // Scroll-based animations
  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ["start end", "end start"]
  });

  // Page animations
  const pageOpacity = useTransform(scrollYProgress, [0, 0.1], [0.8, 1]);
  const pageScale = useTransform(scrollYProgress, [0, 0.1], [0.95, 1]);
  const headerY = useTransform(scrollYProgress, [0, 0.2], [50, 0]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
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

  useEffect(() => {
    const favoritesParam = searchParams.get('favorites');
    if (favoritesParam === 'true') {
      setShowFavoritesOnly(true);
    }
  }, [searchParams]);

  useEffect(() => {
    let filtered = properties;

    // Filter by favorites
    if (showFavoritesOnly) {
      const favorites = storage.getFavorites();
      filtered = filtered.filter(property => favorites.includes(property.id));
    }

    // Apply other filters
    if (filters.type) {
      filtered = filtered.filter(property => property.type === filters.type);
    }
    if (filters.beds) {
      filtered = filtered.filter(property => property.beds >= parseInt(filters.beds));
    }
    if (filters.location) {
      filtered = filtered.filter(property => 
        property.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }
    if (filters.search) {
      filtered = filtered.filter(property =>
        property.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        property.description.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    setFilteredProperties(filtered);
  }, [filters, showFavoritesOnly]);

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setActiveFilter(key);
    setTimeout(() => setActiveFilter(null), 2000);
  };

  const clearFilters = () => {
    setFilters({
      type: '',
      minPrice: '',
      maxPrice: '',
      beds: '',
      location: '',
      search: ''
    });
    setShowFavoritesOnly(false);
  };

  // Floating particles component
  const FloatingParticles = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-emerald-400/20 rounded-full"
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
            duration: Math.random() * 10 + 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 3
          }}
        />
      ))}
    </div>
  );

  // Animated background gradient
  const AnimatedBackground = () => (
    <motion.div
      className="absolute inset-0 opacity-30"
      animate={{
        background: [
          'linear-gradient(45deg, #10b981, #3b82f6, #8b5cf6)',
          'linear-gradient(45deg, #8b5cf6, #10b981, #3b82f6)',
          'linear-gradient(45deg, #3b82f6, #8b5cf6, #10b981)',
          'linear-gradient(45deg, #10b981, #3b82f6, #8b5cf6)'
        ]
      }}
      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      style={{
        backgroundSize: '400% 400%',
        filter: 'blur(100px)'
      }}
    />
  );

  return (
    <motion.div 
      ref={pageRef}
      className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-emerald-50 relative overflow-hidden"
      style={{
        opacity: pageOpacity,
        scale: pageScale
      }}
    >
      <AnimatedBackground />
      <FloatingParticles />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-8 sm:py-12 lg:py-16">
        
        {/* Hero Header */}
        <motion.div
          style={{
            y: headerY,
            opacity: headerOpacity
          }}
          className="text-center mb-12 sm:mb-16 lg:mb-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <motion.h1 
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight"
              style={{
                background: 'linear-gradient(135deg, #1f2937, #374151, #4b5563)',
                backgroundSize: '200% 200%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                animation: 'gradientShift 4s ease-in-out infinite'
              }}
              whileHover={{ 
                filter: 'hue-rotate(360deg)',
                transition: { duration: 2, ease: "easeInOut" }
              }}
            >
              {showFavoritesOnly ? 'Your Dream Collection' : 'Discover Your Perfect Home'}
            </motion.h1>
            
            <motion.p 
              className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              {showFavoritesOnly 
                ? `${filteredProperties.length} carefully selected properties that captured your heart`
                : `${filteredProperties.length} exceptional properties waiting to become your home`
              }
            </motion.p>

            {/* Stats Cards */}
            <motion.div 
              className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              {[
                { icon: Home, label: 'Properties', value: filteredProperties.length },
                { icon: Heart, label: 'Favorites', value: storage.getFavorites().length },
                { icon: Star, label: 'Premium', value: filteredProperties.filter(p => p.type === 'villa').length }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="bg-white/80 backdrop-blur-sm rounded-xl p-4 sm:p-6 shadow-lg border border-white/20"
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                    y: -5
                  }}
                  style={{
                    transform: window.innerWidth > 768 ? `translateZ(${index * 10}px)` : 'none'
                  }}
                >
                  <div className="flex items-center space-x-3">
                    <motion.div
                      className="p-2 bg-emerald-100 rounded-lg"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <stat.icon className="w-5 h-5 text-emerald-600" />
                    </motion.div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Advanced Filters */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20 p-6 sm:p-8 mb-8 sm:mb-12"
          style={{
            transform: window.innerWidth > 768 ? `rotateY(${springX.get() * 0.1}deg) rotateX(${springY.get() * 0.1}deg)` : 'none'
          }}
        >
          <div className="flex flex-wrap gap-4 mb-6">
            
            {/* Search Input with Advanced Animation */}
            <motion.div 
              className="flex-1 min-w-64"
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative">
                <motion.div
                  className="absolute left-3 top-1/2 transform -translate-y-1/2"
                  animate={{ 
                    scale: isSearchFocused ? 1.1 : 1,
                    color: isSearchFocused ? '#10b981' : '#9ca3af'
                  }}
                >
                  <Search className="h-5 w-5" />
                </motion.div>
                <motion.input
                  ref={searchRef}
                  type="text"
                  placeholder="Search your dream property..."
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 bg-white/80 backdrop-blur-sm"
                  whileFocus={{ scale: 1.02 }}
                />
                <AnimatePresence>
                  {filters.search && (
                    <motion.button
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0 }}
                      onClick={() => handleFilterChange('search', '')}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full transition-colors"
                    >
                      <X className="h-4 w-4 text-gray-400" />
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
            
            {/* Filter Dropdowns with Hover Effects */}
            {[
              { key: 'type', options: ['All Types', 'House', 'Apartment', 'Villa'], icons: [Home, Building, Crown] },
              { key: 'beds', options: ['Any Beds', '1+ Beds', '2+ Beds', '3+ Beds', '4+ Beds'] }
            ].map((filter) => (
              <motion.div
                key={filter.key}
                className="relative"
                whileHover={{ scale: 1.05 }}
              >
                <motion.select
                  value={filters[filter.key as keyof typeof filters]}
                  onChange={(e) => handleFilterChange(filter.key, e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 bg-white/80 backdrop-blur-sm appearance-none cursor-pointer"
                  whileFocus={{ scale: 1.02 }}
                  animate={{
                    borderColor: activeFilter === filter.key ? '#10b981' : '#d1d5db',
                    boxShadow: activeFilter === filter.key ? '0 0 0 3px rgba(16, 185, 129, 0.1)' : 'none'
                  }}
                >
                  {filter.options.map((option, index) => (
                    <option key={index} value={option === 'All Types' || option === 'Any Beds' ? '' : option.toLowerCase()}>
                      {option}
                    </option>
                  ))}
                </motion.select>
                <motion.div
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none"
                  animate={{ rotate: activeFilter === filter.key ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ArrowRight className="h-4 w-4 text-gray-400" />
                </motion.div>
              </motion.div>
            ))}

            <motion.div
              className="relative"
              whileHover={{ scale: 1.05 }}
            >
              <motion.input
                type="text"
                placeholder="Location"
                value={filters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-300 bg-white/80 backdrop-blur-sm"
                whileFocus={{ scale: 1.02 }}
                animate={{
                  borderColor: activeFilter === 'location' ? '#10b981' : '#d1d5db',
                  boxShadow: activeFilter === 'location' ? '0 0 0 3px rgba(16, 185, 129, 0.1)' : 'none'
                }}
              />
              <MapPin className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </motion.div>
          </div>

          {/* Filter Actions */}
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div className="flex items-center space-x-4">
              <motion.button
                onClick={clearFilters}
                className="text-emerald-600 hover:text-emerald-700 font-medium flex items-center space-x-2 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Sparkles className="h-4 w-4" />
                <span>Clear All Filters</span>
              </motion.button>
              
              <motion.label 
                className="flex items-center space-x-2 cursor-pointer"
                whileHover={{ scale: 1.05 }}
              >
                <motion.input
                  type="checkbox"
                  checked={showFavoritesOnly}
                  onChange={(e) => setShowFavoritesOnly(e.target.checked)}
                  className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                  whileTap={{ scale: 0.9 }}
                />
                <span className="text-sm text-gray-700">Show favorites only</span>
              </motion.label>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center space-x-2 bg-gray-100 rounded-xl p-1">
              {[
                { mode: 'grid', icon: Grid, label: 'Grid' },
                { mode: 'list', icon: List, label: 'List' }
              ].map(({ mode, icon: Icon, label }) => (
                <motion.button
                  key={mode}
                  onClick={() => setViewMode(mode as 'grid' | 'list')}
                  className={`p-2 rounded-lg flex items-center space-x-2 transition-all duration-300 ${
                    viewMode === mode 
                      ? 'bg-white text-emerald-600 shadow-md' 
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-sm font-medium">{label}</span>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Properties Grid with Staggered Animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className={`grid gap-6 sm:gap-8 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
              : 'grid-cols-1'
          }`}
        >
          <AnimatePresence>
            {filteredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -30, scale: 0.9 }}
                transition={{ 
                  delay: index * 0.1,
                  duration: 0.6,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  y: -5,
                  transition: { duration: 0.3 }
                }}
              >
                <PropertyCard property={property} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* No Results State */}
        <AnimatePresence>
          {filteredProperties.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="text-center py-16 sm:py-20"
            >
              <motion.div
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 sm:p-12 shadow-xl border border-white/20"
                whileHover={{ scale: 1.02 }}
              >
                <motion.div
                  className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <Search className="w-8 h-8 text-emerald-600" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">No properties found</h3>
                <p className="text-gray-600 mb-6">Try adjusting your search criteria or clear all filters to see all available properties.</p>
                <motion.button
                  onClick={clearFilters}
                  className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-emerald-700 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Clear All Filters
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes gradientShift {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }
        `
      }} />
    </motion.div>
  );
};

export default Properties;