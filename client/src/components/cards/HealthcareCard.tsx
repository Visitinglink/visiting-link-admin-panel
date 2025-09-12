import React, { useState } from 'react';
import { 
  Stethoscope, 
  Calendar, 
  Clock, 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  Star, 
  Award, 
  Shield, 
  CheckCircle, 
  AlertCircle,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  Video,
  FileText,
  Heart,
  Activity
} from 'lucide-react';

interface HealthcareCardProps {
  data: any;
  template: any;
}

const HealthcareCard: React.FC<HealthcareCardProps> = ({ data, template }) => {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('appointments');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const toggleSection = (sectionId: string) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId);
  };

  const getAvailableSlots = (day: string) => {
    return data.appointments?.filter((slot: any) => slot.day === day && slot.available) || [];
  };

  return (
    <div 
      className="w-80 mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden"
      style={{
        background: template.theme.effects.gradient || template.theme.colors.background,
        color: template.theme.colors.text,
        fontFamily: template.theme.fonts.primary
      }}
    >
      {/* Header */}
      <div className="relative bg-gradient-to-r from-green-600 to-green-800 p-6">
        <div className="absolute top-4 right-4">
          <div className="flex items-center space-x-2 bg-white bg-opacity-20 rounded-full px-3 py-1">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-white text-xs font-medium">Available</span>
          </div>
        </div>
        
        <div className="text-center">
          <img 
            src={data.profilePic || 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'}
            alt={data.name}
            className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-white shadow-lg"
          />
          <h1 className="text-2xl font-bold text-white mb-1">{data.name || 'Dr. Maria Santos'}</h1>
          <p className="text-green-100 text-lg mb-1">{data.title || 'Cardiologist'}</p>
          <p className="text-green-200 text-sm">{data.specialization || 'Heart & Vascular Specialist'}</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-gray-50 border-b">
        <div className="flex">
          {['appointments', 'info', 'contact'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-4 py-3 text-sm font-medium capitalize transition-colors ${
                activeTab === tab
                  ? 'bg-green-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'appointments' && (
          <div className="space-y-4">
            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white bg-opacity-20 rounded-lg p-3 text-center">
                <div className="text-xl font-bold text-green-600">12+</div>
                <div className="text-xs text-gray-600">Years Exp</div>
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg p-3 text-center">
                <div className="text-xl font-bold text-blue-600">500+</div>
                <div className="text-xs text-gray-600">Patients</div>
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg p-3 text-center">
                <div className="text-xl font-bold text-purple-600">4.9</div>
                <div className="text-xs text-gray-600">Rating</div>
              </div>
            </div>

            {/* Appointment Slots */}
            <div className="bg-white bg-opacity-20 rounded-xl p-4">
              <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-green-600" />
                Available Appointments
              </h3>
              <div className="space-y-2">
                {(data.appointments || []).slice(0, 5).map((slot: any, index: number) => (
                  <div 
                    key={index}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      slot.available 
                        ? 'border-green-200 bg-green-50 hover:border-green-300' 
                        : 'border-red-200 bg-red-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${
                          slot.available ? 'bg-green-500' : 'bg-red-500'
                        }`}></div>
                        <div>
                          <div className="font-medium text-sm">{slot.day || 'Monday'}</div>
                          <div className="text-xs text-gray-600">{slot.time || '9:00 AM - 5:00 PM'}</div>
                        </div>
                      </div>
                      <div className={`px-2 py-1 rounded text-xs font-medium ${
                        slot.available 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {slot.available ? 'Available' : 'Booked'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Book Appointment Button */}
            <button className="w-full bg-green-600 text-white py-3 rounded-xl font-medium hover:bg-green-700 transition-colors flex items-center justify-center space-x-2">
              <Calendar className="h-4 w-4" />
              <span>Book Appointment</span>
            </button>
          </div>
        )}

        {activeTab === 'info' && (
          <div className="space-y-4">
            {/* Credentials */}
            <div className="bg-white bg-opacity-20 rounded-xl p-4">
              <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                <Award className="h-4 w-4 mr-2 text-green-600" />
                Credentials
              </h3>
              <div className="space-y-2">
                {(data.credentials || []).map((credential: string, index: number) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">{credential}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Services */}
            <div className="bg-white bg-opacity-20 rounded-xl p-4">
              <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                <Stethoscope className="h-4 w-4 mr-2 text-green-600" />
                Services
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {(data.services || []).map((service: string, index: number) => (
                  <div key={index} className="bg-white bg-opacity-30 rounded-lg p-2 text-center">
                    <div className="text-xs font-medium">{service}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Insurance Accepted */}
            <div className="bg-white bg-opacity-20 rounded-xl p-4">
              <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                <Shield className="h-4 w-4 mr-2 text-green-600" />
                Insurance Accepted
              </h3>
              <div className="flex flex-wrap gap-1">
                {(data.insuranceAccepted || []).map((insurance: string, index: number) => (
                  <span key={index} className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                    {insurance}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="space-y-4">
            {/* Contact Information */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-white bg-opacity-20 rounded-lg">
                <Phone className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">{data.phone || '+1 (555) 654-3210'}</div>
                  <div className="text-sm text-gray-600">Phone</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-white bg-opacity-20 rounded-lg">
                <Mail className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">{data.email || 'dr.santos@clinic.com'}</div>
                  <div className="text-sm text-gray-600">Email</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-white bg-opacity-20 rounded-lg">
                <MapPin className="h-5 w-5 text-green-600" />
                <div>
                  <div className="font-medium">{data.location?.address || '456 Medical Plaza'}</div>
                  <div className="text-sm text-gray-600">{data.location?.city || 'San Francisco, CA'}</div>
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-2">
                <AlertCircle className="h-5 w-5 text-red-600" />
                <h3 className="font-semibold text-red-800">Emergency Contact</h3>
              </div>
              <p className="text-sm text-red-700 mb-2">For urgent medical matters, call:</p>
              <div className="text-lg font-bold text-red-800">911</div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button className="bg-green-600 text-white py-3 rounded-xl font-medium hover:bg-green-700 transition-colors flex items-center justify-center space-x-2">
                <MessageSquare className="h-4 w-4" />
                <span>Message</span>
              </button>
              <button className="bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
                <Video className="h-4 w-4" />
                <span>Video Call</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HealthcareCard;
