import React, { useState } from 'react';
import { 
  Palette, 
  Camera, 
  Brush, 
  Star, 
  Heart, 
  Share2, 
  ChevronLeft, 
  ChevronRight,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Download,
  ExternalLink,
  Phone,
  Mail,
  Globe,
  Instagram,
  // Behance,
  Dribbble
} from 'lucide-react';

interface CreativeCardProps {
  data: any;
  template: any;
}

const CreativeCard: React.FC<CreativeCardProps> = ({ data, template }) => {
  const [currentPortfolio, setCurrentPortfolio] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [activeTab, setActiveTab] = useState('portfolio');
  const [isLiked, setIsLiked] = useState(false);

  const nextPortfolio = () => {
    setCurrentPortfolio((prev) => (prev + 1) % (data.portfolio?.length || 1));
  };

  const prevPortfolio = () => {
    setCurrentPortfolio((prev) => (prev - 1 + (data.portfolio?.length || 1)) % (data.portfolio?.length || 1));
  };

  return (
    <div 
      className="w-80 mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden transform rotate-1"
      style={{
        background: template.theme.effects.gradient || template.theme.colors.background,
        color: template.theme.colors.text,
        fontFamily: template.theme.fonts.primary
      }}
    >
      {/* Header with Creative Elements */}
      <div className="relative h-56 bg-gradient-to-br from-purple-500 via-pink-500 to-indigo-600 overflow-hidden">
        {/* Creative Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-4 left-4 w-16 h-16 bg-white bg-opacity-20 rounded-full"></div>
          <div className="absolute top-8 right-8 w-8 h-8 bg-white bg-opacity-30 rounded-full"></div>
          <div className="absolute bottom-4 left-8 w-12 h-12 bg-white bg-opacity-25 rounded-full"></div>
          <div className="absolute bottom-8 right-4 w-6 h-6 bg-white bg-opacity-35 rounded-full"></div>
        </div>
        
        <div className="absolute top-4 right-4 flex space-x-2">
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
        
        <div className="absolute bottom-6 left-6 right-6">
          <div className="flex items-center space-x-3">
            <img 
              src={data.profilePic || 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'}
              alt={data.name}
              className="w-16 h-16 rounded-full border-3 border-white shadow-lg"
            />
            <div>
              <h1 className="text-xl font-bold text-white">{data.name || 'Alex Rivera'}</h1>
              <p className="text-purple-100 text-sm">{data.title || 'Creative Director'}</p>
              <p className="text-purple-200 text-xs">{data.company || 'Studio Creative'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-gradient-to-r from-purple-100 to-pink-100 border-b">
        <div className="flex">
          {['portfolio', 'skills', 'about'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-4 py-3 text-sm font-medium capitalize transition-colors ${
                activeTab === tab
                  ? 'bg-purple-600 text-white'
                  : 'text-purple-600 hover:bg-purple-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'portfolio' && (
          <div className="space-y-4">
            {/* Portfolio Carousel */}
            <div className="relative">
              <div className="bg-white rounded-2xl p-4 shadow-lg">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-800 flex items-center">
                    <Camera className="h-4 w-4 mr-2 text-purple-600" />
                    Portfolio
                  </h3>
                  <div className="flex space-x-1">
                    <button onClick={prevPortfolio} className="p-1 bg-purple-100 rounded hover:bg-purple-200">
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button onClick={nextPortfolio} className="p-1 bg-purple-100 rounded hover:bg-purple-200">
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="w-full h-40 bg-gradient-to-br from-purple-200 to-pink-200 rounded-xl mb-3 flex items-center justify-center relative overflow-hidden">
                    <img 
                      src={data.portfolio?.[currentPortfolio]?.image || 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&dpr=1'}
                      alt="Portfolio"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
                      <button 
                        onClick={() => setIsPlaying(!isPlaying)}
                        className="p-3 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition-colors"
                      >
                        {isPlaying ? <Pause className="h-6 w-6 text-white" /> : <Play className="h-6 w-6 text-white" />}
                      </button>
                    </div>
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-1">
                    {data.portfolio?.[currentPortfolio]?.title || 'Project Title'}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {data.portfolio?.[currentPortfolio]?.description || 'Project description'}
                  </p>
                </div>
              </div>
            </div>

            {/* Portfolio Actions */}
            <div className="flex space-x-2">
              <button className="flex-1 bg-purple-600 text-white py-3 rounded-xl font-medium hover:bg-purple-700 transition-colors flex items-center justify-center space-x-2">
                <Download className="h-4 w-4" />
                <span>Download</span>
              </button>
              <button className="px-4 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors">
                <ExternalLink className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="space-y-4">
            {/* Skills */}
            <div className="bg-white bg-opacity-20 rounded-2xl p-4">
              <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                <Brush className="h-4 w-4 mr-2 text-purple-600" />
                Skills & Tools
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {(data.skills || []).map((skill: string, index: number) => (
                  <div key={index} className="bg-white bg-opacity-30 rounded-lg p-3 text-center">
                    <div className="text-sm font-medium">{skill}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Services */}
            <div className="bg-white bg-opacity-20 rounded-2xl p-4">
              <h3 className="font-semibold text-gray-800 mb-3">Services</h3>
              <div className="space-y-2">
                {(data.services || []).map((service: string, index: number) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-sm">{service}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'about' && (
          <div className="space-y-4">
            <div className="bg-white bg-opacity-20 rounded-2xl p-4">
              <h3 className="font-semibold text-gray-800 mb-3">About</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                {data.about || 'Passionate creative director with 8+ years of experience in visual design, branding, and digital art. Always pushing creative boundaries.'}
              </p>
            </div>

            {/* Awards */}
            <div className="bg-white bg-opacity-20 rounded-2xl p-4">
              <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                <Star className="h-4 w-4 mr-2 text-yellow-500" />
                Awards & Recognition
              </h3>
              <div className="space-y-2">
                {(data.awards || []).map((award: any, index: number) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <div>
                      <div className="text-sm font-medium">{award.name || 'Award Name'}</div>
                      <div className="text-xs text-gray-600">{award.organization || 'Organization'}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">Follow My Work</h3>
              <div className="flex space-x-3">
                <button className="p-3 bg-pink-500 text-white rounded-xl hover:bg-pink-600 transition-colors">
                  <Instagram className="h-5 w-5" />
                </button>
                <button className="p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
                  {/* <Behance className="h-5 w-5" /> */}
                </button>
                <button className="p-3 bg-pink-400 text-white rounded-xl hover:bg-pink-500 transition-colors">
                  <Dribbble className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-gradient-to-r from-purple-100 to-pink-100 px-6 py-4">
        <button className="w-full bg-purple-600 text-white py-3 rounded-xl font-medium hover:bg-purple-700 transition-colors flex items-center justify-center space-x-2">
          <Palette className="h-4 w-4" />
          <span>Start a Project</span>
        </button>
      </div>
    </div>
  );
};

export default CreativeCard;
