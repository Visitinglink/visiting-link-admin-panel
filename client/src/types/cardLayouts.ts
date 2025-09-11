export interface CardLayout {
  id: string;
  name: string;
  description: string;
  preview: string;
  styles: {
    card: string;
    profile: string;
    sections: string;
    spacing: string;
  };
}

export interface CardTheme {
  id: string;
  name: string;
  description: string;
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
}

export const CARD_LAYOUTS: CardLayout[] = [
  {
    id: 'classic',
    name: 'Classic',
    description: 'Traditional vertical layout with clean sections',
    preview: 'Vertical sections with profile at top',
    styles: {
      card: 'rounded-xl shadow-lg overflow-hidden max-w-sm mx-auto',
      profile: 'p-6 text-center border-b border-white border-opacity-20',
      sections: 'p-4 border-b border-white border-opacity-20',
      spacing: 'space-y-0'
    }
  },
  {
    id: 'modern',
    name: 'Modern',
    description: 'Side-by-side layout with profile on left',
    preview: 'Profile left, content right in two columns',
    styles: {
      card: 'rounded-2xl shadow-2xl overflow-hidden max-w-sm mx-auto',
      profile: 'p-4 text-center border-r border-white border-opacity-20 flex-shrink-0 w-28',
      sections: 'p-4 flex-1 text-sm',
      spacing: 'flex'
    }
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Clean and simple design with minimal elements',
    preview: 'Ultra-clean layout with essential information only',
    styles: {
      card: 'rounded-lg shadow-md overflow-hidden max-w-sm mx-auto',
      profile: 'p-4 text-center',
      sections: 'p-3 text-sm',
      spacing: 'space-y-1'
    }
  },
  {
    id: 'creative',
    name: 'Creative',
    description: 'Bold design with diagonal elements and creative styling',
    preview: 'Artistic layout with creative elements and shapes',
    styles: {
      card: 'rounded-3xl shadow-xl overflow-hidden max-w-sm mx-auto transform',
      profile: 'p-5 text-center border-b-2 border-white border-opacity-30',
      sections: 'p-4 border-l-4 border-white border-opacity-20 ml-4',
      spacing: 'space-y-2'
    }
  },
  {
    id: 'elegant',
    name: 'Elegant',
    description: 'Sophisticated layout with centered profile and side content',
    preview: 'Centered profile with content flowing around it',
    styles: {
      card: 'rounded-2xl shadow-2xl overflow-hidden max-w-sm mx-auto',
      profile: 'p-6 text-center border-b-2 border-white border-opacity-30 mb-4',
      sections: 'p-3 text-sm border-l-2 border-white border-opacity-10 ml-2',
      spacing: 'space-y-1'
    }
  },
  {
    id: 'corporate',
    name: 'Corporate',
    description: 'Professional layout with structured sections',
    preview: 'Structured sections with clear hierarchy',
    styles: {
      card: 'rounded-lg shadow-lg overflow-hidden max-w-sm mx-auto border border-white border-opacity-10',
      profile: 'p-5 text-center bg-white bg-opacity-10',
      sections: 'p-4 border-b border-white border-opacity-10 last:border-b-0',
      spacing: 'space-y-0'
    }
  }
];

export const CARD_THEMES: CardTheme[] = [
  {
    id: 'ocean',
    name: 'Ocean Blue',
    description: 'Calming blue tones inspired by the ocean',
    colors: {
      primary: '#0EA5E9',
      secondary: '#0284C7',
      background: '#0F172A',
      text: '#F8FAFC',
      accent: '#06B6D4'
    },
    fonts: {
      primary: 'Inter, sans-serif',
      secondary: 'Poppins, sans-serif'
    },
    effects: {
      gradient: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 50%, #0F172A 100%)',
      shadow: '0 25px 50px -12px rgba(14, 165, 233, 0.25)'
    }
  },
  {
    id: 'sunset',
    name: 'Sunset Orange',
    description: 'Warm orange and red tones like a sunset',
    colors: {
      primary: '#F97316',
      secondary: '#EA580C',
      background: '#7C2D12',
      text: '#FEF3C7',
      accent: '#F59E0B'
    },
    fonts: {
      primary: 'Poppins, sans-serif',
      secondary: 'Inter, sans-serif'
    },
    effects: {
      gradient: 'linear-gradient(135deg, #F97316 0%, #EA580C 50%, #7C2D12 100%)',
      shadow: '0 25px 50px -12px rgba(249, 115, 22, 0.25)'
    }
  },
  {
    id: 'forest',
    name: 'Forest Green',
    description: 'Natural green tones inspired by forests',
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
  {
    id: 'royal',
    name: 'Royal Purple',
    description: 'Elegant purple tones for a royal feel',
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
  {
    id: 'monochrome',
    name: 'Monochrome',
    description: 'Classic black and white design',
    colors: {
      primary: '#374151',
      secondary: '#1F2937',
      background: '#111827',
      text: '#F9FAFB',
      accent: '#6B7280'
    },
    fonts: {
      primary: 'Helvetica, Arial, sans-serif',
      secondary: 'Arial, sans-serif'
    },
    effects: {
      gradient: 'linear-gradient(135deg, #374151 0%, #1F2937 50%, #111827 100%)',
      shadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
    }
  },
  {
    id: 'rose',
    name: 'Rose Gold',
    description: 'Elegant rose gold and pink tones',
    colors: {
      primary: '#F43F5E',
      secondary: '#E11D48',
      background: '#881337',
      text: '#FDF2F8',
      accent: '#FB7185'
    },
    fonts: {
      primary: 'Crimson Text, serif',
      secondary: 'Inter, sans-serif'
    },
    effects: {
      gradient: 'linear-gradient(135deg, #F43F5E 0%, #E11D48 50%, #881337 100%)',
      shadow: '0 25px 50px -12px rgba(244, 63, 94, 0.25)'
    }
  }
];

export const DEFAULT_LAYOUT = CARD_LAYOUTS[0];
export const DEFAULT_THEME = CARD_THEMES[0];
