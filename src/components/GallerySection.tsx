import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowUpRight } from 'lucide-react';

const GallerySection = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section className="py-20 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Property Type
          </h2>
        </motion.div>

        {/* Exact Layout from Reference Image - Mobile Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-4 auto-rows-fr">
          
          {/* LEFT COLUMN */}
          {/* 01 - Luxury Villas (Tall) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onHoverStart={() => setHoveredCard(1)}
            onHoverEnd={() => setHoveredCard(null)}
            className="col-span-1 sm:col-span-1 lg:col-span-4 lg:row-span-2 relative group cursor-pointer"
          >
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-full min-h-[300px] sm:min-h-[350px] lg:min-h-0">
              <div className="relative w-full h-full overflow-hidden">
                <motion.img
                  src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Luxury Villas"
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: hoveredCard === 1 ? 1 : 0, scale: hoveredCard === 1 ? 1 : 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center shadow-lg"
                >
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900" />
                </motion.div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-3 sm:p-4">
                  <div className="space-y-1">
                    <div className="text-gray-300 text-xs sm:text-sm font-medium">01</div>
                    <h3 className="text-white text-base sm:text-lg font-semibold">Luxury Villas</h3>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* MIDDLE TOP - 02 Penthouse Suites */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onHoverStart={() => setHoveredCard(2)}
            onHoverEnd={() => setHoveredCard(null)}
            className="col-span-1 sm:col-span-1 lg:col-span-4 lg:row-span-1 relative group cursor-pointer"
          >
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-full min-h-[250px] sm:min-h-[280px] lg:min-h-0">
              <div className="relative w-full h-full overflow-hidden">
                <motion.img
                  src="https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Penthouse Suites"
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: hoveredCard === 2 ? 1 : 0, scale: hoveredCard === 2 ? 1 : 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center shadow-lg"
                >
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900" />
                </motion.div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-3 sm:p-4">
                  <div className="space-y-1">
                    <div className="text-gray-300 text-xs sm:text-sm font-medium">02</div>
                    <h3 className="text-white text-base sm:text-lg font-semibold">Penthouse Suites</h3>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT TOP - 04 Beachfront Properties (Tall) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            onHoverStart={() => setHoveredCard(4)}
            onHoverEnd={() => setHoveredCard(null)}
            className="col-span-1 sm:col-span-1 lg:col-span-4 lg:row-span-2 relative group cursor-pointer"
          >
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-full min-h-[300px] sm:min-h-[350px] lg:min-h-0">
              <div className="relative w-full h-full overflow-hidden">
                <motion.img
                  src="https://images.pexels.com/photos/1571471/pexels-photo-1571471.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Beachfront Properties"
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: hoveredCard === 4 ? 1 : 0, scale: hoveredCard === 4 ? 1 : 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center shadow-lg"
                >
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900" />
                </motion.div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-3 sm:p-4">
                  <div className="space-y-1">
                    <div className="text-gray-300 text-xs sm:text-sm font-medium">04</div>
                    <h3 className="text-white text-base sm:text-lg font-semibold">Beachfront Properties</h3>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* LEFT MIDDLE - 03 Apartments */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            onHoverStart={() => setHoveredCard(3)}
            onHoverEnd={() => setHoveredCard(null)}
            className="col-span-1 sm:col-span-1 lg:col-span-4 lg:row-span-1 relative group cursor-pointer"
          >
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-full min-h-[250px] sm:min-h-[280px] lg:min-h-0">
              <div className="relative w-full h-full overflow-hidden">
                <motion.img
                  src="https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Apartments"
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: hoveredCard === 3 ? 1 : 0, scale: hoveredCard === 3 ? 1 : 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center shadow-lg"
                >
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900" />
                </motion.div>
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: hoveredCard === 3 ? 1 : 0, scale: hoveredCard === 3 ? 1 : 0.8 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="bg-white/90 backdrop-blur-sm rounded-full w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center shadow-lg">
                    <Play className="w-4 h-4 sm:w-6 sm:h-6 text-gray-900 ml-1" fill="currentColor" />
                  </div>
                </motion.div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-3 sm:p-4">
                  <div className="space-y-1">
                    <div className="text-gray-300 text-xs sm:text-sm font-medium">03</div>
                    <h3 className="text-white text-base sm:text-lg font-semibold">Apartments</h3>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* MIDDLE - 07 Minimalist Homes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            onHoverStart={() => setHoveredCard(7)}
            onHoverEnd={() => setHoveredCard(null)}
            className="col-span-1 sm:col-span-1 lg:col-span-4 lg:row-span-1 relative group cursor-pointer"
          >
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-full min-h-[250px] sm:min-h-[280px] lg:min-h-0">
              <div className="relative w-full h-full overflow-hidden">
                <motion.img
                  src="https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Minimalist Homes"
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: hoveredCard === 7 ? 1 : 0, scale: hoveredCard === 7 ? 1 : 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center shadow-lg"
                >
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900" />
                </motion.div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-3 sm:p-4">
                  <div className="space-y-1">
                    <div className="text-gray-300 text-xs sm:text-sm font-medium">07</div>
                    <h3 className="text-white text-base sm:text-lg font-semibold">Minimalist Homes</h3>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT MIDDLE - 05 Golf Course Residences */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            onHoverStart={() => setHoveredCard(5)}
            onHoverEnd={() => setHoveredCard(null)}
            className="col-span-1 sm:col-span-1 lg:col-span-4 lg:row-span-1 relative group cursor-pointer"
          >
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-full min-h-[250px] sm:min-h-[280px] lg:min-h-0">
              <div className="relative w-full h-full overflow-hidden">
                <motion.img
                  src="https://images.pexels.com/photos/1005058/pexels-photo-1005058.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Golf Course Residences"
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: hoveredCard === 5 ? 1 : 0, scale: hoveredCard === 5 ? 1 : 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center shadow-lg"
                >
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900" />
                </motion.div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-3 sm:p-4">
                  <div className="space-y-1">
                    <div className="text-gray-300 text-xs sm:text-sm font-medium">05</div>
                    <h3 className="text-white text-base sm:text-lg font-semibold">Golf Course Residences</h3>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* BOTTOM ROW */}
          {/* LEFT BOTTOM - 08 Waterfront Estates */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            onHoverStart={() => setHoveredCard(8)}
            onHoverEnd={() => setHoveredCard(null)}
            className="col-span-1 sm:col-span-1 lg:col-span-4 lg:row-span-1 relative group cursor-pointer"
          >
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-full min-h-[250px] sm:min-h-[280px] lg:min-h-0">
              <div className="relative w-full h-full overflow-hidden">
                <motion.img
                  src="https://images.pexels.com/photos/1571470/pexels-photo-1571470.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Waterfront Estates"
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: hoveredCard === 8 ? 1 : 0, scale: hoveredCard === 8 ? 1 : 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center shadow-lg"
                >
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900" />
                </motion.div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-3 sm:p-4">
                  <div className="space-y-1">
                    <div className="text-gray-300 text-xs sm:text-sm font-medium">08</div>
                    <h3 className="text-white text-base sm:text-lg font-semibold">Waterfront Estates</h3>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* MIDDLE BOTTOM - 06 Modern Interiors */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            onHoverStart={() => setHoveredCard(6)}
            onHoverEnd={() => setHoveredCard(null)}
            className="col-span-1 sm:col-span-1 lg:col-span-4 lg:row-span-1 relative group cursor-pointer"
          >
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-full min-h-[250px] sm:min-h-[280px] lg:min-h-0">
              <div className="relative w-full h-full overflow-hidden">
                <motion.img
                  src="https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Modern Interiors"
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: hoveredCard === 6 ? 1 : 0, scale: hoveredCard === 6 ? 1 : 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center shadow-lg"
                >
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900" />
                </motion.div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-3 sm:p-4">
                  <div className="space-y-1">
                    <div className="text-gray-300 text-xs sm:text-sm font-medium">06</div>
                    <h3 className="text-white text-base sm:text-lg font-semibold">Modern Interiors</h3>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* BOTTOM RIGHT - 09 Holiday Homes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            onHoverStart={() => setHoveredCard(9)}
            onHoverEnd={() => setHoveredCard(null)}
            className="col-span-1 sm:col-span-1 lg:col-span-4 lg:row-span-1 relative group cursor-pointer"
          >
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-full min-h-[250px] sm:min-h-[280px] lg:min-h-0">
              <div className="relative w-full h-full overflow-hidden">
                <motion.img
                  src="https://images.pexels.com/photos/33054910/pexels-photo-33054910.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Holiday Homes"
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: hoveredCard === 9 ? 1 : 0, scale: hoveredCard === 9 ? 1 : 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center shadow-lg"
                >
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900" />
                </motion.div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-3 sm:p-4">
                  <div className="space-y-1">
                    <div className="text-gray-300 text-xs sm:text-sm font-medium">09</div>
                    <h3 className="text-white text-base sm:text-lg font-semibold">Holiday Homes</h3>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

           {/* LEFT COLUMN */}
          {/* 01 - Luxury Villas (Tall) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onHoverStart={() => setHoveredCard(1)}
            onHoverEnd={() => setHoveredCard(null)}
            className="col-span-1 sm:col-span-1 lg:col-span-4 lg:row-span-2 relative group cursor-pointer"
          >
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-full min-h-[300px] sm:min-h-[350px] lg:min-h-0">
              <div className="relative w-full h-full overflow-hidden">
                <motion.img
                  src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Luxury Villas"
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: hoveredCard === 1 ? 1 : 0, scale: hoveredCard === 1 ? 1 : 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center shadow-lg"
                >
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900" />
                </motion.div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-3 sm:p-4">
                  <div className="space-y-1">
                    <div className="text-gray-300 text-xs sm:text-sm font-medium">01</div>
                    <h3 className="text-white text-base sm:text-lg font-semibold">Luxury Villas</h3>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* MIDDLE TOP - 02 Penthouse Suites */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onHoverStart={() => setHoveredCard(2)}
            onHoverEnd={() => setHoveredCard(null)}
            className="col-span-1 sm:col-span-1 lg:col-span-4 lg:row-span-1 relative group cursor-pointer"
          >
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-full min-h-[250px] sm:min-h-[280px] lg:min-h-0">
              <div className="relative w-full h-full overflow-hidden">
                <motion.img
                  src="https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Penthouse Suites"
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: hoveredCard === 2 ? 1 : 0, scale: hoveredCard === 2 ? 1 : 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center shadow-lg"
                >
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900" />
                </motion.div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-3 sm:p-4">
                  <div className="space-y-1">
                    <div className="text-gray-300 text-xs sm:text-sm font-medium">02</div>
                    <h3 className="text-white text-base sm:text-lg font-semibold">Penthouse Suites</h3>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT TOP - 04 Beachfront Properties (Tall) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            onHoverStart={() => setHoveredCard(4)}
            onHoverEnd={() => setHoveredCard(null)}
            className="col-span-1 sm:col-span-1 lg:col-span-4 lg:row-span-2 relative group cursor-pointer"
          >
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-full min-h-[300px] sm:min-h-[350px] lg:min-h-0">
              <div className="relative w-full h-full overflow-hidden">
                <motion.img
                  src="https://images.pexels.com/photos/1571471/pexels-photo-1571471.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Beachfront Properties"
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: hoveredCard === 4 ? 1 : 0, scale: hoveredCard === 4 ? 1 : 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center shadow-lg"
                >
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900" />
                </motion.div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-3 sm:p-4">
                  <div className="space-y-1">
                    <div className="text-gray-300 text-xs sm:text-sm font-medium">04</div>
                    <h3 className="text-white text-base sm:text-lg font-semibold">Beachfront Properties</h3>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* LEFT MIDDLE - 03 Apartments */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            onHoverStart={() => setHoveredCard(3)}
            onHoverEnd={() => setHoveredCard(null)}
            className="col-span-1 sm:col-span-1 lg:col-span-4 lg:row-span-1 relative group cursor-pointer"
          >
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-full min-h-[250px] sm:min-h-[280px] lg:min-h-0">
              <div className="relative w-full h-full overflow-hidden">
                <motion.img
                  src="https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Apartments"
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: hoveredCard === 3 ? 1 : 0, scale: hoveredCard === 3 ? 1 : 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center shadow-lg"
                >
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900" />
                </motion.div>
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: hoveredCard === 3 ? 1 : 0, scale: hoveredCard === 3 ? 1 : 0.8 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="bg-white/90 backdrop-blur-sm rounded-full w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center shadow-lg">
                    <Play className="w-4 h-4 sm:w-6 sm:h-6 text-gray-900 ml-1" fill="currentColor" />
                  </div>
                </motion.div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-3 sm:p-4">
                  <div className="space-y-1">
                    <div className="text-gray-300 text-xs sm:text-sm font-medium">03</div>
                    <h3 className="text-white text-base sm:text-lg font-semibold">Apartments</h3>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* MIDDLE - 07 Minimalist Homes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            onHoverStart={() => setHoveredCard(7)}
            onHoverEnd={() => setHoveredCard(null)}
            className="col-span-1 sm:col-span-1 lg:col-span-4 lg:row-span-1 relative group cursor-pointer"
          >
            <div className="relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-full min-h-[250px] sm:min-h-[280px] lg:min-h-0">
              <div className="relative w-full h-full overflow-hidden">
                <motion.img
                  src="https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Minimalist Homes"
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: hoveredCard === 7 ? 1 : 0, scale: hoveredCard === 7 ? 1 : 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center shadow-lg"
                >
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900" />
                </motion.div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-3 sm:p-4">
                  <div className="space-y-1">
                    <div className="text-gray-300 text-xs sm:text-sm font-medium">07</div>
                    <h3 className="text-white text-base sm:text-lg font-semibold">Minimalist Homes</h3>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default GallerySection;