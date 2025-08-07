import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bed, Bath, MapPin, Heart } from 'lucide-react';
import { Property } from '../data/properties';
import { storage } from '../utils/localStorage';

interface PropertyCardProps {
  property: Property;
  index?: number;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, index = 0 }) => {
  const favorites = storage.getFavorites();
  const isFavorite = favorites.includes(property.id);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isFavorite) {
      storage.removeFromFavorites(property.id);
    } else {
      storage.addToFavorites(property.id);
    }
    // Force re-render by dispatching a custom event
    window.dispatchEvent(new CustomEvent('favoritesChanged'));
  };

  const handleClick = () => {
    storage.addToRecentlyViewed(property.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
    >
      <Link to={`/properties/${property.id}`} onClick={handleClick}>
        <div className="relative h-48 overflow-hidden group">
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4 bg-emerald-600 text-white px-3 py-1 rounded-full text-sm font-medium">
            {property.status === 'available' ? 'Available' : property.status}
          </div>
          <button
            onClick={toggleFavorite}
            className={`absolute top-4 right-4 p-2 rounded-full transition-all duration-300 ${
              isFavorite 
                ? 'bg-red-500 text-white' 
                : 'bg-white/80 text-gray-600 hover:bg-white'
            }`}
          >
            <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {property.title}
          </h3>
          <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
            <span>{property.area}</span>
            <div className="flex items-center space-x-3">
              <span className="flex items-center">
                <Bed className="h-4 w-4 mr-1" />
                {property.beds}
              </span>
              <span className="flex items-center">
                <Bath className="h-4 w-4 mr-1" />
                {property.baths}
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-gray-900">
              {property.price}
            </span>
            <div className="flex items-center text-sm text-gray-500">
              <MapPin className="h-4 w-4 mr-1" />
              {property.location}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default PropertyCard;