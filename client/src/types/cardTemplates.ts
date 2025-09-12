export interface CardTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  preview: string;
  fields: {
    required: string[];
    optional: string[];
    sections: {
      id: string;
      name: string;
      enabled: boolean;
      order: number;
      fields: string[];
    }[];
  };
  layout: {
    card: string;
    profile: string;
    sections: string;
    spacing: string;
  };
  theme: {
    colors: {
      primary: string;
      secondary: string;
      background: string;
      text: string;
      accent: string;
    };
    fonts: {
      primary: string;
      secondary: string;
    };
    effects: {
      gradient?: string;
      shadow?: string;
      border?: string;
    };
  };
  sampleData: Record<string, any>;
}

export const CARD_TEMPLATES: CardTemplate[] = [
  {
    id: 'corporate',
    name: 'Corporate Professional',
    description: 'Clean and professional design for corporate executives',
    category: 'Business',
    icon: '👔',
    preview: 'Professional layout with contact details and company info',
    fields: {
      required: ['name', 'title', 'company', 'email', 'phone'],
      optional: ['website', 'linkedin', 'about', 'services'],
      sections: [
        { id: 'profile', name: 'Profile Header', enabled: true, order: 1, fields: ['name', 'title', 'company', 'profilePic'] },
        { id: 'contact', name: 'Contact Details', enabled: true, order: 2, fields: ['email', 'phone', 'website'] },
        { id: 'social', name: 'Social Media', enabled: true, order: 3, fields: ['linkedin', 'twitter'] },
        { id: 'about', name: 'About', enabled: true, order: 4, fields: ['about'] },
        { id: 'services', name: 'Services', enabled: false, order: 5, fields: ['services'] },
        { id: 'location', name: 'Location', enabled: false, order: 6, fields: ['address'] },
        { id: 'contactForm', name: 'Contact Form', enabled: true, order: 7, fields: ['contactForm'] }
      ]
    },
    layout: {
      card: 'rounded-lg shadow-lg overflow-hidden max-w-sm mx-auto border border-white border-opacity-10',
      profile: 'p-6 text-center bg-white bg-opacity-10',
      sections: 'p-4 border-b border-white border-opacity-10 last:border-b-0',
      spacing: 'space-y-0'
    },
    theme: {
      colors: {
        primary: '#1E40AF',
        secondary: '#1E3A8A',
        background: '#0F172A',
        text: '#F8FAFC',
        accent: '#3B82F6'
      },
      fonts: {
        primary: 'Inter, sans-serif',
        secondary: 'Helvetica, Arial, sans-serif'
      },
      effects: {
        gradient: 'linear-gradient(135deg, #1E40AF 0%, #1E3A8A 50%, #0F172A 100%)',
        shadow: '0 25px 50px -12px rgba(30, 64, 175, 0.25)'
      }
    },
    sampleData: {
      name: 'Sarah Johnson',
      title: 'Senior Vice President',
      company: 'Global Tech Solutions',
      email: 'sarah.johnson@globaltech.com',
      phone: '+1 (555) 123-4567',
      website: 'www.globaltech.com',
      linkedin: 'linkedin.com/in/sarahjohnson',
      twitter: '@sarahjohnson',
      about: 'Experienced executive with 15+ years in technology leadership, specializing in digital transformation and strategic planning.',
      services: ['Strategic Planning', 'Digital Transformation', 'Team Leadership', 'Process Optimization'],
      address: '123 Business Plaza, New York, NY 10001',
      profilePic: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
    }
  },
  {
    id: 'events',
    name: 'Event Organizer',
    description: 'Dynamic design for event planners and organizers',
    category: 'Events',
    icon: '🎉',
    preview: 'Event-focused layout with upcoming events and booking info',
    fields: {
      required: ['name', 'title', 'company', 'email', 'phone', 'upcomingEvents'],
      optional: ['website', 'social', 'about', 'services', 'bookingInfo'],
      sections: [
        { id: 'profile', name: 'Profile Header', enabled: true, order: 1, fields: ['name', 'title', 'company', 'profilePic'] },
        { id: 'contact', name: 'Contact Details', enabled: true, order: 2, fields: ['email', 'phone', 'website'] },
        { id: 'upcomingEvents', name: 'Upcoming Events', enabled: true, order: 3, fields: ['upcomingEvents'] },
        { id: 'bookingInfo', name: 'Booking Info', enabled: true, order: 4, fields: ['bookingInfo'] },
        { id: 'social', name: 'Social Media', enabled: true, order: 5, fields: ['social'] },
        { id: 'about', name: 'About', enabled: false, order: 6, fields: ['about'] },
        { id: 'services', name: 'Services', enabled: true, order: 7, fields: ['services'] }
      ]
    },
    layout: {
      card: 'rounded-2xl shadow-2xl overflow-hidden max-w-sm mx-auto',
      profile: 'p-6 text-center border-b-2 border-white border-opacity-30 mb-4',
      sections: 'p-3 text-sm border-l-2 border-white border-opacity-10 ml-2',
      spacing: 'space-y-1'
    },
    theme: {
      colors: {
        primary: '#F59E0B',
        secondary: '#D97706',
        background: '#7C2D12',
        text: '#FEF3C7',
        accent: '#FBBF24'
      },
      fonts: {
        primary: 'Poppins, sans-serif',
        secondary: 'Inter, sans-serif'
      },
      effects: {
        gradient: 'linear-gradient(135deg, #F59E0B 0%, #D97706 50%, #7C2D12 100%)',
        shadow: '0 25px 50px -12px rgba(245, 158, 11, 0.25)'
      }
    },
    sampleData: {
      name: 'Mike Rodriguez',
      title: 'Event Director',
      company: 'Premier Events Co.',
      email: 'mike@premierevents.com',
      phone: '+1 (555) 987-6543',
      website: 'www.premierevents.com',
      social: {
        facebook: 'facebook.com/premierevents',
        instagram: 'instagram.com/premierevents',
        twitter: '@premierevents'
      },
      about: 'Passionate event organizer with 10+ years creating unforgettable experiences for corporate and private events.',
      services: ['Corporate Events', 'Weddings', 'Conferences', 'Private Parties'],
      upcomingEvents: [
        { name: 'Tech Conference 2024', date: 'March 15, 2024', location: 'Convention Center' },
        { name: 'Summer Gala', date: 'June 20, 2024', location: 'Grand Hotel' }
      ],
      bookingInfo: {
        title: 'Book Your Event',
        description: 'Contact us to plan your perfect event',
        contactMethod: 'Call or email for consultation'
      },
      profilePic: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
    }
  },
  {
    id: 'ecommerce',
    name: 'E-commerce Business',
    description: 'Modern design for online stores and e-commerce businesses',
    category: 'E-commerce',
    icon: '🛒',
    preview: 'E-commerce layout with products and store info',
    fields: {
      required: ['name', 'title', 'company', 'email', 'phone', 'website', 'products'],
      optional: ['social', 'about', 'services', 'storeHours', 'shippingInfo'],
      sections: [
        { id: 'profile', name: 'Profile Header', enabled: true, order: 1, fields: ['name', 'title', 'company', 'profilePic'] },
        { id: 'contact', name: 'Contact Details', enabled: true, order: 2, fields: ['email', 'phone', 'website'] },
        { id: 'products', name: 'Featured Products', enabled: true, order: 3, fields: ['products'] },
        { id: 'storeHours', name: 'Store Hours', enabled: true, order: 4, fields: ['storeHours'] },
        { id: 'shippingInfo', name: 'Shipping Info', enabled: true, order: 5, fields: ['shippingInfo'] },
        { id: 'social', name: 'Social Media', enabled: true, order: 6, fields: ['social'] },
        { id: 'about', name: 'About', enabled: false, order: 7, fields: ['about'] }
      ]
    },
    layout: {
      card: 'rounded-xl shadow-lg overflow-hidden max-w-sm mx-auto',
      profile: 'p-6 text-center border-b border-white border-opacity-20',
      sections: 'p-4 border-b border-white border-opacity-20',
      spacing: 'space-y-0'
    },
    theme: {
      colors: {
        primary: '#10B981',
        secondary: '#059669',
        background: '#064E3B',
        text: '#ECFDF5',
        accent: '#34D399'
      },
      fonts: {
        primary: 'Roboto, sans-serif',
        secondary: 'Open Sans, sans-serif'
      },
      effects: {
        gradient: 'linear-gradient(135deg, #10B981 0%, #059669 50%, #064E3B 100%)',
        shadow: '0 25px 50px -12px rgba(16, 185, 129, 0.25)'
      }
    },
    sampleData: {
      name: 'Lisa Chen',
      title: 'Store Owner',
      company: 'EcoFriendly Store',
      email: 'lisa@ecofriendlystore.com',
      phone: '+1 (555) 456-7890',
      website: 'www.ecofriendlystore.com',
      social: {
        facebook: 'facebook.com/ecofriendlystore',
        instagram: 'instagram.com/ecofriendlystore',
        twitter: '@ecofriendlystore'
      },
      about: 'Passionate about sustainable living and eco-friendly products. Committed to providing quality products that help protect our planet.',
      services: ['Eco Products', 'Sustainable Living', 'Green Solutions', 'Organic Items'],
      products: [
        { name: 'Bamboo Toothbrush Set', price: '$24.99', image: 'https://images.pexels.com/photos/3989821/pexels-photo-3989821.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1' },
        { name: 'Reusable Water Bottle', price: '$19.99', image: 'https://images.pexels.com/photos/3989821/pexels-photo-3989821.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1' }
      ],
      storeHours: [
        { day: 'Monday - Friday', hours: '9:00 AM - 7:00 PM' },
        { day: 'Saturday', hours: '10:00 AM - 6:00 PM' },
        { day: 'Sunday', hours: '12:00 PM - 5:00 PM' }
      ],
      shippingInfo: {
        title: 'Free Shipping',
        description: 'Free shipping on orders over $50',
        deliveryTime: '2-3 business days'
      },
      profilePic: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
    }
  },
  {
    id: 'creative',
    name: 'Creative Professional',
    description: 'Artistic design for designers, artists, and creatives',
    category: 'Creative',
    icon: '🎨',
    preview: 'Creative layout with portfolio and artistic elements',
    fields: {
      required: ['name', 'title', 'email', 'phone', 'portfolio', 'skills'],
      optional: ['website', 'social', 'about', 'services', 'awards'],
      sections: [
        { id: 'profile', name: 'Profile Header', enabled: true, order: 1, fields: ['name', 'title', 'profilePic'] },
        { id: 'contact', name: 'Contact Details', enabled: true, order: 2, fields: ['email', 'phone', 'website'] },
        { id: 'portfolio', name: 'Portfolio', enabled: true, order: 3, fields: ['portfolio'] },
        { id: 'skills', name: 'Skills', enabled: true, order: 4, fields: ['skills'] },
        { id: 'social', name: 'Social Media', enabled: true, order: 5, fields: ['social'] },
        { id: 'about', name: 'About', enabled: true, order: 6, fields: ['about'] },
        { id: 'awards', name: 'Awards', enabled: false, order: 7, fields: ['awards'] }
      ]
    },
    layout: {
      card: 'rounded-3xl shadow-xl overflow-hidden max-w-sm mx-auto transform',
      profile: 'p-5 text-center border-b-2 border-white border-opacity-30',
      sections: 'p-4 border-l-4 border-white border-opacity-20 ml-4',
      spacing: 'space-y-2'
    },
    theme: {
      colors: {
        primary: '#8B5CF6',
        secondary: '#7C3AED',
        background: '#4C1D95',
        text: '#F3E8FF',
        accent: '#A78BFA'
      },
      fonts: {
        primary: 'Playfair Display, serif',
        secondary: 'Inter, sans-serif'
      },
      effects: {
        gradient: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 50%, #4C1D95 100%)',
        shadow: '0 25px 50px -12px rgba(139, 92, 246, 0.25)'
      }
    },
    sampleData: {
      name: 'Alex Rivera',
      title: 'Creative Director',
      company: 'Studio Creative',
      email: 'alex@studiocreative.com',
      phone: '+1 (555) 321-0987',
      website: 'www.studiocreative.com',
      social: {
        instagram: 'instagram.com/alexrivera',
        behance: 'behance.net/alexrivera',
        dribbble: 'dribbble.com/alexrivera'
      },
      about: 'Passionate creative director with 8+ years of experience in visual design, branding, and digital art. Always pushing creative boundaries.',
      services: ['Brand Design', 'Web Design', 'Illustration', 'Creative Direction'],
      skills: ['Adobe Creative Suite', 'Figma', 'Sketch', 'After Effects', 'Cinema 4D'],
      portfolio: [
        { title: 'Brand Identity Project', description: 'Complete brand redesign for tech startup', image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&dpr=1' },
        { title: 'Website Design', description: 'Modern e-commerce website design', image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&dpr=1' }
      ],
      awards: [
        { name: 'Best Design Award 2023', organization: 'Design Excellence' },
        { name: 'Creative Innovation Award', organization: 'Creative Guild' }
      ],
      profilePic: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
    }
  },
  {
    id: 'healthcare',
    name: 'Healthcare Professional',
    description: 'Trustworthy design for doctors, nurses, and healthcare providers',
    category: 'Healthcare',
    icon: '🏥',
    preview: 'Healthcare layout with credentials and appointment info',
    fields: {
      required: ['name', 'title', 'specialization', 'email', 'phone', 'credentials', 'appointments'],
      optional: ['website', 'about', 'services', 'location', 'insuranceAccepted'],
      sections: [
        { id: 'profile', name: 'Profile Header', enabled: true, order: 1, fields: ['name', 'title', 'specialization', 'profilePic'] },
        { id: 'credentials', name: 'Credentials', enabled: true, order: 2, fields: ['credentials'] },
        { id: 'contact', name: 'Contact Details', enabled: true, order: 3, fields: ['email', 'phone', 'website'] },
        { id: 'appointments', name: 'Appointments', enabled: true, order: 4, fields: ['appointments'] },
        { id: 'services', name: 'Services', enabled: true, order: 5, fields: ['services'] },
        { id: 'location', name: 'Location', enabled: true, order: 6, fields: ['location'] },
        { id: 'insuranceAccepted', name: 'Insurance', enabled: false, order: 7, fields: ['insuranceAccepted'] }
      ]
    },
    layout: {
      card: 'rounded-lg shadow-lg overflow-hidden max-w-sm mx-auto',
      profile: 'p-6 text-center border-b border-white border-opacity-20',
      sections: 'p-4 border-b border-white border-opacity-20',
      spacing: 'space-y-0'
    },
    theme: {
      colors: {
        primary: '#059669',
        secondary: '#047857',
        background: '#064E3B',
        text: '#ECFDF5',
        accent: '#10B981'
      },
      fonts: {
        primary: 'Inter, sans-serif',
        secondary: 'Helvetica, Arial, sans-serif'
      },
      effects: {
        gradient: 'linear-gradient(135deg, #059669 0%, #047857 50%, #064E3B 100%)',
        shadow: '0 25px 50px -12px rgba(5, 150, 105, 0.25)'
      }
    },
    sampleData: {
      name: 'Dr. Maria Santos',
      title: 'Cardiologist',
      specialization: 'Heart & Vascular Specialist',
      email: 'dr.santos@heartclinic.com',
      phone: '+1 (555) 654-3210',
      website: 'www.heartclinic.com',
      about: 'Board-certified cardiologist with 12+ years of experience in heart disease prevention and treatment. Committed to providing compassionate care.',
      services: ['Cardiac Consultation', 'Echocardiogram', 'Stress Testing', 'Heart Disease Prevention'],
      credentials: [
        'MD - Johns Hopkins University',
        'Board Certified in Cardiology',
        'Fellow of American College of Cardiology'
      ],
      appointments: [
        { day: 'Monday', time: '9:00 AM - 5:00 PM', available: true },
        { day: 'Tuesday', time: '9:00 AM - 5:00 PM', available: true },
        { day: 'Wednesday', time: '9:00 AM - 3:00 PM', available: false },
        { day: 'Thursday', time: '9:00 AM - 5:00 PM', available: true },
        { day: 'Friday', time: '9:00 AM - 4:00 PM', available: true }
      ],
      location: {
        address: '456 Medical Plaza, Suite 200',
        city: 'San Francisco, CA 94102',
        phone: '+1 (555) 654-3210'
      },
      insuranceAccepted: ['Blue Cross', 'Aetna', 'Cigna', 'UnitedHealth'],
      profilePic: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=1'
    }
  }
];

export const DEFAULT_TEMPLATE = CARD_TEMPLATES[0];
