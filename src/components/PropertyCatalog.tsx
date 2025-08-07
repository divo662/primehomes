import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, MapPin, Bed, Bath, Square } from 'lucide-react';

const PropertyCatalog = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const properties = [
    {
      id: 1,
      image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Luxury Residences",
      location: "Dubai Marina",
      price: "From $2.5M",
      beds: 3,
      baths: 2,
      area: "8000 sqft",
      status: "Available",
      imageCount: 21,
      isVideo: true
    },
    {
      id: 2,
      image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Luxury Residences",
      location: "Downtown Dubai",
      price: "From $1.8M",
      beds: 2,
      baths: 2,
      area: "6500 sqft",
      status: "Available",
      imageCount: 21,
      isVideo: false
    },
    {
      id: 3,
      image: "https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Premium Apartments",
      location: "Palm Jumeirah",
      price: "From $3.2M",
      beds: 4,
      baths: 3,
      area: "12000 sqft",
      status: "Available",
      imageCount: 18,
      isVideo: true
    },
    {
      id: 4,
      image: "https://images.pexels.com/photos/1571471/pexels-photo-1571471.jpeg?auto=compress&cs=tinysrgb&w=800",
      title: "Modern Villas",
      location: "Emirates Hills",
      price: "From $4.1M",
      beds: 5,
      baths: 4,
      area: "15000 sqft",
      status: "Available",
      imageCount: 24,
      isVideo: false
    }
  ];

  const categories = ["Residential", "Villas", "For Rent"];

  return (
    <section className="py-20 bg-[#010101] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 sm:mb-0">
            Explore Our Property Portfolio
          </h2>
          
          {/* Category Filters */}
          <div className="flex space-x-2">
            {categories.map((category, index) => (
              <button
                key={category}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  index === 0 
                    ? 'bg-white text-[#010101]' 
                    : 'bg-transparent text-white border border-gray-600 hover:border-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {properties.map((property, index) => (
            <motion.div
              key={property.id}
              className="relative group cursor-pointer"
              onHoverStart={() => setHoveredCard(property.id)}
              onHoverEnd={() => setHoveredCard(null)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Card Container */}
              <div className="relative bg-white rounded-2xl overflow-hidden shadow-2xl">
                {/* Image Container */}
                <div className="relative h-80 overflow-hidden">
                  <motion.img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  />
                  
                  {/* Top Right Icon */}
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full w-8 h-8 flex items-center justify-center border border-white/30">
                    <span className="text-white text-xs font-medium">{property.imageCount}</span>
                  </div>
                  
                  {/* Play Button for Video Properties */}
                  {property.isVideo && (
                    <motion.div
                      className="absolute inset-0 flex items-center justify-center"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: hoveredCard === property.id ? 1 : 0, scale: hoveredCard === property.id ? 1 : 0.8 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="bg-white/90 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center shadow-lg">
                        <Play className="w-6 h-6 text-[#010101] ml-1" fill="currentColor" />
                      </div>
                    </motion.div>
                  )}
                  
                  {/* Video Progress (for video properties) */}
                  {property.isVideo && (
                    <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-sm rounded-lg px-3 py-1">
                      <span className="text-white text-sm font-medium">1 / 0:30</span>
                    </div>
                  )}
                  
                  {/* Property Details - Small Boxes at Bottom */}
                  <motion.div
                    className="absolute bottom-4 left-4 right-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ 
                      opacity: hoveredCard === property.id ? 1 : 0, 
                      y: hoveredCard === property.id ? 0 : 20 
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Location Tag */}
                    <div className="flex items-center mb-3">
                      <div className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center">
                        <MapPin className="w-3 h-3 mr-1" />
                        {property.location}
                      </div>
                    </div>
                    
                    {/* Property Details Grid - Small Boxes */}
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-white/95 backdrop-blur-sm rounded-lg p-2 text-center">
                        <span className="text-xs font-semibold text-gray-900">{property.price}</span>
                      </div>
                      <div className="bg-white/95 backdrop-blur-sm rounded-lg p-2 text-center">
                        <span className="text-xs font-semibold text-gray-900">{property.beds} Bed Rooms</span>
                      </div>
                      <div className="bg-white/95 backdrop-blur-sm rounded-lg p-2 text-center">
                        <span className="text-xs font-semibold text-gray-900">{property.baths} Bath Rooms</span>
                      </div>
                      <div className="bg-white/95 backdrop-blur-sm rounded-lg p-2 text-center">
                        <span className="text-xs font-semibold text-gray-900">{property.status}</span>
                      </div>
                      <div className="bg-white/95 backdrop-blur-sm rounded-lg p-2 text-center col-span-2">
                        <span className="text-xs font-semibold text-gray-900">{property.area}</span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertyCatalog;