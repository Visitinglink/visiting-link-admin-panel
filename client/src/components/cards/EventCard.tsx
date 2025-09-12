import React, { useState } from 'react';
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Users, 
  Phone, 
  Mail, 
  Globe, 
  Facebook, 
  Instagram, 
  Twitter,
  ChevronRight,
  Star,
  Heart,
  Share2,
  Ticket,
  Camera
} from 'lucide-react';

interface EventCardProps {
  data: any;
  template: any;
}

const EventCard: React.FC<EventCardProps> = ({ data, template }) => {
  const [selectedEvent, setSelectedEvent] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div 
      className="w-80 mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden"
      style={{
        background: template.theme.effects.gradient || template.theme.colors.background,
        color: template.theme.colors.text,
        fontFamily: template.theme.fonts.primary
      }}
    >
      {/* Header with Event Image */}
      <div className="relative h-48 bg-gradient-to-br from-orange-400 to-red-500">
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
          <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full px-3 py-1">
            <span className="text-white text-sm font-medium">EVENTS</span>
          </div>
          <div className="flex space-x-2">
            <button 
              onClick={() => setIsLiked(!isLiked)}
              className="p-2 bg-white bg-opacity-20 backdrop-blur-sm rounded-full hover:bg-opacity-30 transition-colors"
            >
              <Heart className={`h-5 w-5 ${isLiked ? 'text-red-500 fill-current' : 'text-white'}`} />
            </button>
            <button className="p-2 bg-white bg-opacity-20 backdrop-blur-sm rounded-full hover:bg-opacity-30 transition-colors">
              <Share2 className="h-5 w-5 text-white" />
            </button>
          </div>
        </div>
        
        <div className="absolute bottom-4 left-4 right-4">
          <h1 className="text-2xl font-bold text-white mb-1">{data.name || 'Mike Rodriguez'}</h1>
          <p className="text-orange-100 text-lg">{data.title || 'Event Director'}</p>
          <p className="text-orange-200 text-sm">{data.company || 'Premier Events Co.'}</p>
        </div>
      </div>

      {/* Profile Section */}
      <div className="relative -mt-12 mx-4">
        <img 
          src={data.profilePic || 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'}
          alt={data.name}
          className="w-20 h-20 rounded-full border-4 border-white shadow-lg mx-auto"
        />
      </div>

      {/* Event Carousel */}
      <div className="px-6 pt-4">
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
          <Calendar className="h-5 w-5 mr-2 text-orange-500" />
          Upcoming Events
        </h3>
        
        <div className="space-y-3">
          {(data.upcomingEvents || []).map((event: any, index: number) => (
            <div 
              key={index}
              className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                selectedEvent === index 
                  ? 'border-orange-500 bg-orange-50' 
                  : 'border-gray-200 hover:border-orange-300'
              }`}
              onClick={() => setSelectedEvent(index)}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800">{event.name || 'Event Name'}</h4>
                  <div className="flex items-center space-x-4 mt-1">
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="h-4 w-4 mr-1" />
                      {event.date || 'March 15, 2024'}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="h-4 w-4 mr-1" />
                      {event.location || 'Venue'}
                    </div>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Event Details */}
      <div className="px-6 py-4">
        <div className="bg-white bg-opacity-20 rounded-xl p-4">
          <h4 className="font-semibold text-gray-800 mb-3">Event Details</h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Time</span>
              <span className="text-sm font-medium">7:00 PM - 11:00 PM</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Capacity</span>
              <span className="text-sm font-medium">200 Guests</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Price</span>
              <span className="text-sm font-medium text-orange-600">$75 - $150</span>
            </div>
          </div>
        </div>
      </div>

      {/* Services */}
      <div className="px-6 pb-4">
        <h3 className="font-semibold text-gray-800 mb-3">Our Services</h3>
        <div className="grid grid-cols-2 gap-2">
          {(data.services || []).map((service: string, index: number) => (
            <div key={index} className="bg-white bg-opacity-20 rounded-lg p-3 text-center">
              <div className="text-sm font-medium">{service}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact & Social */}
      <div className="px-6 pb-4">
        <div className="flex space-x-4 mb-4">
          <button className="flex-1 bg-orange-500 text-white py-3 rounded-lg font-medium hover:bg-orange-600 transition-colors flex items-center justify-center space-x-2">
            <Ticket className="h-4 w-4" />
            <span>Book Event</span>
          </button>
          <button className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
            <Phone className="h-4 w-4" />
          </button>
        </div>
        
        <div className="flex justify-center space-x-4">
          <button className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Facebook className="h-5 w-5" />
          </button>
          <button className="p-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors">
            <Instagram className="h-5 w-5" />
          </button>
          <button className="p-2 bg-blue-400 text-white rounded-lg hover:bg-blue-500 transition-colors">
            <Twitter className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
