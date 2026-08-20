import React from 'react';
import { FaMapMarkerAlt, FaPhone, FaWhatsapp, FaWifi, FaSnowflake, FaUtensils, FaShieldAlt, FaParking, FaTint } from 'react-icons/fa';

const TYPE_STYLES = {
  Gents:  { bg: 'bg-blue-100 text-blue-700',   dot: 'bg-blue-500' },
  Ladies: { bg: 'bg-pink-100 text-pink-700',   dot: 'bg-pink-500' },
  Both:   { bg: 'bg-green-100 text-green-700', dot: 'bg-green-500' },
};

const AMENITY_ICONS = {
  wifi:     { icon: <FaWifi />,      label: 'WiFi' },
  ac:       { icon: <FaSnowflake />, label: 'AC' },
  meals:    { icon: <FaUtensils />,  label: 'Meals' },
  hotwater: { icon: <FaTint />,      label: 'Hot Water' },
  parking:  { icon: <FaParking />,   label: 'Parking' },
  security: { icon: <FaShieldAlt />, label: 'Security' },
};

const FALLBACK = 'https://images.unsplash.com/photo-1555854817-30e7f83eada6?w=500&q=80';

const BoardingCard = ({ house, onClick }) => {
  const typeStyle = TYPE_STYLES[house.type] || { bg: 'bg-gray-100 text-gray-700', dot: 'bg-gray-400' };

  const whatsappNumber = house.phone
    ? house.phone.replace(/\D/g, '').replace(/^0/, '94')
    : null;

  return (
    <div
      className="cartoon-card bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 cursor-pointer overflow-hidden border border-gray-100 group"
      onClick={() => onClick && onClick(house)}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={house.image || FALLBACK}
          alt={house.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => { e.target.src = FALLBACK; }}
        />
        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        {/* Type badge */}
        <div className={`absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${typeStyle.bg}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${typeStyle.dot}`}></span>
          {house.type}
        </div>

        {/* Price badge */}
        <div className="cartoon-card-price absolute bottom-3 right-3 bg-white/95 backdrop-blur px-3 py-1.5 rounded-full shadow-md">
          <span className="text-blue-700 font-extrabold text-sm">
            Rs. {Number(house.price || 0).toLocaleString()}
          </span>
          <span className="text-gray-400 text-xs">/mo</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        {/* Title */}
        <h3 className="font-bold text-gray-800 text-base mb-1 truncate leading-tight">
          {house.title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1.5 text-gray-400 text-xs mb-3">
          <FaMapMarkerAlt className="text-blue-400 flex-shrink-0" />
          <span className="truncate">{house.location}</span>
        </div>

        {/* Amenities */}
        {house.amenities && house.amenities.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {house.amenities.slice(0, 3).map((a, i) => {
              const info = AMENITY_ICONS[a];
              return (
                <span
                  key={i}
                  className="inline-flex items-center gap-1 bg-gray-50 border border-gray-100 text-gray-500 text-xs px-2.5 py-1 rounded-full"
                >
                  {info ? <span className="text-blue-400">{info.icon}</span> : null}
                  {info ? info.label : a}
                </span>
              );
            })}
            {house.amenities.length > 3 && (
              <span className="text-gray-300 text-xs px-2 py-1">
                +{house.amenities.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Footer: Phone + Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100 gap-2">
          <div className="flex items-center gap-1 text-gray-400 text-xs min-w-0">
            <FaPhone className="text-green-400 flex-shrink-0" />
            <span className="truncate">{house.phone || 'Contact for details'}</span>
          </div>

          <div className="flex items-center gap-1.5 flex-shrink-0">
            {/* WhatsApp quick button */}
            {whatsappNumber && (
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="bg-green-50 hover:bg-green-500 text-green-600 hover:text-white p-2 rounded-full transition-all duration-200"
                title="WhatsApp"
              >
                <FaWhatsapp className="text-sm" />
              </a>
            )}
            {/* View Details */}
            <button className="cartoon-card-button bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-full transition-all duration-200">
              Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BoardingCard;
