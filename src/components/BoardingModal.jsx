import React, { useEffect } from 'react';
import { FaTimes, FaMapMarkerAlt, FaPhone, FaCheck } from 'react-icons/fa';

const typeColors = {
  Gents: 'bg-blue-100 text-blue-700',
  Ladies: 'bg-pink-100 text-pink-700',
  Both: 'bg-green-100 text-green-700',
};

const amenityIcons = {
  wifi: '📶 WiFi',
  ac: '❄️ AC',
  meals: '🍽️ Meals Provided',
  hotwater: '🚿 Hot Water',
  parking: '🅿️ Parking',
  security: '🔒 Security',
};

const BoardingModal = ({ house, isOpen, onClose }) => {
  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !house) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
      onClick={handleBackdropClick}
    >
      <div className="cartoon-modal-panel bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header with Image */}
        <div className="relative h-72 overflow-hidden">
          <img
            src={house.image || 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800'}
            alt={house.title}
            className="w-full h-full object-cover"
          />
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="cartoon-modal-close absolute top-4 right-4 bg-white/90 hover:bg-white text-gray-800 rounded-full p-2 transition-all shadow-lg hover:scale-110"
          >
            <FaTimes size={20} />
          </button>

          {/* Type Badge */}
          <div className="absolute top-4 left-4">
            <span className={`px-4 py-2 rounded-full text-sm font-bold ${typeColors[house.type] || 'bg-gray-100 text-gray-700'}`}>
              {house.type}
            </span>
          </div>

          {/* Price Badge */}
          <div className="cartoon-modal-price absolute bottom-4 right-4 bg-white/95 backdrop-blur px-4 py-2 rounded-full shadow-lg">
            <p className="text-2xl font-bold text-blue-700">Rs. {house.price?.toLocaleString()}</p>
            <p className="text-xs text-gray-500 text-right">/month</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Title */}
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{house.title}</h1>

          {/* Location */}
          <div className="flex items-center gap-2 text-gray-600 mb-6">
            <FaMapMarkerAlt className="text-blue-500" />
            <span className="text-lg">{house.location}</span>
          </div>

          {/* Description */}
          {house.description && (
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-gray-800 mb-3">About</h2>
              <p className="text-gray-600 leading-relaxed">{house.description}</p>
            </div>
          )}

          {/* Amenities */}
          {house.amenities && house.amenities.length > 0 && (
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {house.amenities.map((amenity, idx) => (
                  <div key={idx} className="cartoon-modal-amenity flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg p-3">
                    <FaCheck className="text-green-600 flex-shrink-0" />
                    <span className="text-gray-700 font-medium text-sm">
                      {amenityIcons[amenity] || amenity}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Additional Info */}
          {(house.distance || house.rooms) && (
            <div className="mb-8 grid grid-cols-2 gap-4">
              {house.distance && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-xs text-gray-600 mb-1">Distance</p>
                  <p className="text-lg font-semibold text-blue-700">{house.distance}</p>
                </div>
              )}
              {house.rooms && (
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <p className="text-xs text-gray-600 mb-1">Rooms Available</p>
                  <p className="text-lg font-semibold text-purple-700">{house.rooms}</p>
                </div>
              )}
            </div>
          )}

          {/* Contact Section */}
          <div className="border-t pt-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Get in Touch</h2>
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Phone Button */}
              {house.phone && (
                <a
                  href={`tel:${house.phone}`}
                  className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-all hover:scale-105"
                >
                  <FaPhone /> Call Now
                </a>
              )}

              {/* Message Button */}
              {house.phone && (
                <a
                  href={`https://wa.me/${house.phone.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all hover:scale-105"
                >
                  💬 WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BoardingModal;
