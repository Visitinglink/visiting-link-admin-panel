import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  Globe, 
  MapPin, 
  Linkedin, 
  Twitter, 
  User, 
  Briefcase, 
  ChevronDown,
  ChevronUp,
  Star,
  Award,
  Calendar,
  MessageSquare
} from 'lucide-react';

interface CorporateCardProps {
  data: any;
  template: any;
}

const CorporateCard: React.FC<CorporateCardProps> = ({ data, template }) => {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('overview');

  const toggleSection = (sectionId: string) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId);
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
      {/* Header Section */}
      <div className="relative bg-gradient-to-r from-blue-900 to-blue-700 p-6 text-center">
        <div className="absolute top-4 right-4">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
        </div>
        
        <img 
          src={data.profilePic || 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'}
          alt={data.name}
          className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-white shadow-lg"
        />
        
        <h1 className="text-2xl font-bold text-white mb-1">{data.name || 'John Doe'}</h1>
        <p className="text-blue-100 text-lg mb-1">{data.title || 'Senior Executive'}</p>
        <p className="text-blue-200 text-sm">{data.company || 'Global Corp'}</p>
        
        {data.tagline && (
          <p className="text-blue-100 text-sm italic mt-2">"{data.tagline}"</p>
        )}
      </div>

      {/* Navigation Tabs */}
      <div className="bg-gray-50 border-b">
        <div className="flex">
          {['overview', 'contact', 'about'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-4 py-3 text-sm font-medium capitalize transition-colors ${
                activeTab === tab
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6">
        {activeTab === 'overview' && (
          <div className="space-y-4">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white bg-opacity-20 rounded-lg p-3 text-center">
                <div className="text-2xl font-bold text-blue-600">15+</div>
                <div className="text-xs text-gray-600">Years Experience</div>
              </div>
              <div className="bg-white bg-opacity-20 rounded-lg p-3 text-center">
                <div className="text-2xl font-bold text-green-600">50+</div>
                <div className="text-xs text-gray-600">Projects</div>
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                <Briefcase className="h-4 w-4 mr-2" />
                Core Services
              </h3>
              <div className="flex flex-wrap gap-2">
                {(data.services || []).slice(0, 4).map((service: string, index: number) => (
                  <span 
                    key={index}
                    className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium"
                  >
                    {service}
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
                <Phone className="h-5 w-5 text-blue-600" />
                <div>
                  <div className="font-medium">{data.phone || '+1 (555) 123-4567'}</div>
                  <div className="text-sm text-gray-600">Phone</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-white bg-opacity-20 rounded-lg">
                <Mail className="h-5 w-5 text-blue-600" />
                <div>
                  <div className="font-medium">{data.email || 'john@company.com'}</div>
                  <div className="text-sm text-gray-600">Email</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-white bg-opacity-20 rounded-lg">
                <Globe className="h-5 w-5 text-blue-600" />
                <div>
                  <div className="font-medium">{data.website || 'www.company.com'}</div>
                  <div className="text-sm text-gray-600">Website</div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">Connect With Me</h3>
              <div className="flex space-x-4">
                <button className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Linkedin className="h-5 w-5" />
                </button>
                <button className="p-2 bg-blue-400 text-white rounded-lg hover:bg-blue-500 transition-colors">
                  <Twitter className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'about' && (
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">About</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                {data.about || 'Experienced executive with a proven track record in strategic planning and team leadership. Passionate about driving innovation and delivering exceptional results.'}
              </p>
            </div>

            {/* Achievements */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                <Award className="h-4 w-4 mr-2" />
                Key Achievements
              </h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span className="text-sm">Led digital transformation initiatives</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span className="text-sm">Increased team productivity by 40%</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="h-4 w-4 text-yellow-500" />
                  <span className="text-sm">Awarded Executive of the Year 2023</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-gray-50 px-6 py-4">
        <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
          <MessageSquare className="h-4 w-4" />
          <span>Get In Touch</span>
        </button>
      </div>
    </div>
  );
};

export default CorporateCard;
