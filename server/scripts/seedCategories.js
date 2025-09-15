import mongoose from 'mongoose';
import Category from '../models/Category.js';

// Updated categories data structure to match provided JSON format
const categoriesData = [
  {
    categoryId: 'business',
    categoryName: 'Business',
    description: 'Professional business cards for corporate executives and professionals',
    icon: '🏢',
    order: 1,
    isActive: true,
    templates: [
      {
        templateId: 'business-classic',
        type: 'static',
        name: 'Classic Business Card',
        description: 'Clean and professional design for corporate executives',
        icon: '💼',
        preview: 'Professional layout with contact details and company info',
        fields: [
          { name: 'name', type: 'text', label: 'Full Name', placeholder: 'John Doe' },
          { name: 'title', type: 'text', label: 'Job Title', placeholder: 'CEO / Manager' },
          { name: 'company', type: 'text', label: 'Company Name', placeholder: 'Company XYZ' },
          { name: 'email', type: 'email', label: 'Email', placeholder: 'john@xyz.com' },
          { name: 'phone', type: 'tel', label: 'Phone Number', placeholder: '+91 98765 43210' },
          { name: 'website', type: 'url', label: 'Website', placeholder: 'https://company.com' },
          { name: 'about', type: 'textarea', label: 'About', placeholder: 'Short description...' }
        ],
        sampleData: {
          name: 'John Doe',
          title: 'Chief Executive Officer',
          company: 'Tech Innovations Inc.',
          email: 'john.doe@techinnovations.com',
          phone: '+91 98765 43210',
          website: 'https://techinnovations.com',
          about: 'Experienced technology leader with 15+ years in software development and business strategy.'
        },
        layout: { card: 'classic' },
        theme: {
          colors: { primary: '#1f2937', background: '#ffffff', accent: '#3b82f6' },
          fonts: { primary: 'Inter', secondary: 'Roboto' }
        },
        isActive: true,
        isDefault: true
      }
    ]
  },
  {
    categoryId: 'doctor',
    categoryName: 'Doctor',
    description: 'Medical and healthcare professional cards for doctors and medical staff',
    icon: '👨‍⚕️',
    order: 2,
    isActive: true,
    templates: [
      {
        templateId: 'doctor-classic',
        type: 'static',
        name: 'Doctor Card',
        description: 'Professional medical practitioner card',
        icon: '👨‍⚕️',
        preview: 'Clean medical professional layout with credentials',
        fields: [
          { name: 'name', type: 'text', label: 'Doctor Name', placeholder: 'Dr. John Smith' },
          { name: 'specialization', type: 'text', label: 'Specialization', placeholder: 'Cardiologist' },
          { name: 'clinic', type: 'text', label: 'Clinic/Hospital Name', placeholder: 'ABC Hospital' },
          { name: 'phone', type: 'tel', label: 'Phone', placeholder: '+91 98765 43210' },
          { name: 'email', type: 'email', label: 'Email', placeholder: 'doctor@clinic.com' },
          { name: 'address', type: 'textarea', label: 'Address', placeholder: 'Clinic Address' },
          { name: 'timings', type: 'text', label: 'Available Timings', placeholder: 'Mon-Fri 10AM-6PM' }
        ],
        sampleData: {
          name: 'Dr. John Smith',
          title: 'Cardiologist',
          clinic: 'ABC Hospital',
          email: 'dr.john@abchospital.com',
          phone: '+91 98765 43210',
          address: '123 Medical Center, Health City, Mumbai 400001',
          timings: 'Mon-Fri 10AM-6PM'
        },
        layout: { card: 'medical' },
        theme: {
          colors: { primary: '#059669', background: '#ffffff', accent: '#3b82f6' },
          fonts: { primary: 'Inter', secondary: 'Roboto' }
        },
        isActive: true,
        isDefault: true
      }
    ]
  },
  {
    categoryId: 'lawyer',
    categoryName: 'Lawyer',
    description: 'Legal professional cards for lawyers and legal practitioners',
    icon: '⚖️',
    order: 3,
    isActive: true,
    templates: [
      {
        templateId: 'lawyer-classic',
        type: 'static',
        name: 'Lawyer Card',
        description: 'Professional legal practitioner card',
        icon: '⚖️',
        preview: 'Clean legal professional layout with credentials',
        fields: [
          { name: 'name', type: 'text', label: 'Lawyer Name', placeholder: 'Adv. John Doe' },
          { name: 'specialization', type: 'text', label: 'Specialization', placeholder: 'Criminal / Corporate' },
          { name: 'chamber', type: 'text', label: 'Chamber Name', placeholder: 'XYZ Chambers' },
          { name: 'email', type: 'email', label: 'Email', placeholder: 'lawyer@xyz.com' },
          { name: 'phone', type: 'tel', label: 'Phone', placeholder: '+91 98765 43210' },
          { name: 'experience', type: 'text', label: 'Experience', placeholder: '10+ years' }
        ],
        sampleData: {
          name: 'Adv. John Doe',
          specialization: 'Corporate Law',
          chamber: 'XYZ Chambers',
          email: 'john.doe@xyzchambers.com',
          phone: '+91 98765 43210',
          experience: '10+ years'
        },
        layout: { card: 'legal' },
        theme: {
          colors: { primary: '#7c3aed', background: '#ffffff', accent: '#f59e0b' },
          fonts: { primary: 'Inter', secondary: 'Roboto' }
        },
        isActive: true,
        isDefault: true
      }
    ]
  },
  {
    categoryId: 'artist',
    categoryName: 'Artist',
    description: 'Creative professional cards for artists, designers, and creative practitioners',
    icon: '🎨',
    order: 4,
    isActive: true,
    templates: [
      {
        templateId: 'artist-classic',
        type: 'static',
        name: 'Artist Card',
        description: 'Creative professional card for artists and designers',
        icon: '🎨',
        preview: 'Creative layout with portfolio showcase and artistic flair',
        fields: [
          { name: 'name', type: 'text', label: 'Artist Name', placeholder: 'John Doe' },
          { name: 'artform', type: 'text', label: 'Art Form', placeholder: 'Painter / Singer / Dancer' },
          { name: 'instagram', type: 'url', label: 'Instagram', placeholder: 'https://instagram.com/artist' },
          { name: 'website', type: 'url', label: 'Portfolio Website', placeholder: 'https://portfolio.com' },
          { name: 'about', type: 'textarea', label: 'About', placeholder: 'Brief intro about art journey' }
        ],
        sampleData: {
          name: 'John Doe',
          artform: 'Digital Artist',
          instagram: 'https://instagram.com/johndoe_art',
          website: 'https://johndoe.art',
          about: 'Passionate digital artist creating stunning visual experiences through innovative design and creative expression.'
        },
        layout: { card: 'creative' },
        theme: {
          colors: { primary: '#ec4899', background: '#ffffff', accent: '#8b5cf6' },
          fonts: { primary: 'Inter', secondary: 'Roboto' }
        },
        isActive: true,
        isDefault: true
      }
    ]
  },
  {
    categoryId: 'freelancer',
    categoryName: 'Freelancer',
    description: 'Freelance professional cards for independent contractors and service providers',
    icon: '💼',
    order: 5,
    isActive: true,
    templates: [
      {
        templateId: 'freelancer-classic',
        type: 'static',
        name: 'Freelancer Card',
        description: 'Professional card for freelancers and independent contractors',
        icon: '💼',
        preview: 'Modern layout showcasing skills and services',
        fields: [
          { name: 'name', type: 'text', label: 'Full Name', placeholder: 'John Doe' },
          { name: 'skills', type: 'text', label: 'Skills', placeholder: 'Web Development, UI/UX' },
          { name: 'email', type: 'email', label: 'Email', placeholder: 'freelancer@email.com' },
          { name: 'phone', type: 'tel', label: 'Phone', placeholder: '+91 98765 43210' },
          { name: 'linkedin', type: 'url', label: 'LinkedIn', placeholder: 'https://linkedin.com/in/user' },
          { name: 'about', type: 'textarea', label: 'About', placeholder: 'Describe your services' }
        ],
        sampleData: {
          name: 'John Doe',
          skills: 'Web Development, UI/UX Design',
          email: 'john.doe@freelancer.com',
          phone: '+91 98765 43210',
          linkedin: 'https://linkedin.com/in/johndoe',
          about: 'Experienced freelancer specializing in web development and UI/UX design with 5+ years of experience.'
        },
        layout: { card: 'freelancer' },
        theme: {
          colors: { primary: '#06b6d4', background: '#ffffff', accent: '#10b981' },
          fonts: { primary: 'Inter', secondary: 'Roboto' }
        },
        isActive: true,
        isDefault: true
      }
    ]
  }
];

// Function to seed categories and templates
async function seedCategories() {
  try {
    // Connect to MongoDB
    const mongoURI = process.env.MONGO_URI || 'mongodb+srv://harshlhagency:PeI4UI7rhKVn5GZC@lh-admin-panel.mujv4.mongodb.net/cardgen?retryWrites=true&w=majority&appName=LH-admin-panel';
    console.log('🔌 Connecting to MongoDB:', mongoURI);
    await mongoose.connect(mongoURI);
    console.log('✅ Connected to MongoDB successfully');

    // Clear existing categories
    console.log('🗑️ Clearing existing categories...');
    await Category.deleteMany({});
    console.log('✅ Existing categories cleared');

    // Insert new categories
    console.log('📊 Inserting categories and templates...');
    const insertedCategories = await Category.insertMany(categoriesData);
    console.log(`✅ Successfully inserted ${insertedCategories.length} categories`);

    // Log summary
    let totalTemplates = 0;
    insertedCategories.forEach(category => {
      const templateCount = category.templates?.length || 0;
      totalTemplates += templateCount;
      console.log(`  📁 ${category.categoryName}: ${templateCount} templates`);
    });

    console.log('\n🎉 Seeding completed successfully!');
    console.log(`📊 Summary:`);
    console.log(`  - Categories: ${insertedCategories.length}`);
    console.log(`  - Templates: ${totalTemplates}`);

  } catch (error) {
    console.error('❌ Seeding failed:', error);
    throw error;
  } finally {
    // Close connection
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
}

// Run seeding if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedCategories()
    .then(() => {
      console.log('✅ Seeding script completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Seeding script failed:', error);
      process.exit(1);
    });
}

export { seedCategories, categoriesData };