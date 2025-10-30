import mongoose from 'mongoose';
import Category from '../models/Category.js';

// Updated categories data structure - only categories with corresponding card components
const categoriesData = [
  {
    "categoryId": "makeup-artist",
    "categoryName": "Makeup Artist",
    "description": "Professional makeup artist cards for beauty and cosmetic professionals",
    "icon": "💄",
    "order": 1,
    "isActive": true,
    "templates": [
      {
        "templateId": "makeup-artist-classic",
        "type": "static",
        "name": "Makeup Artist Card",
        "description": "Professional makeup artist card with portfolio showcase",
        "icon": "💄",
        "preview": "Elegant makeup artist layout with work gallery and services",
        "fields": [
          { "name": "customCardData", "type": "object", "label": "Custom Card Data" },
          { "name": "profileImage", "type": "image", "label": "Profile Image" },
          { "name": "companyName", "type": "text", "label": "Company Name", "required": true },
          { "name": "tagline", "type": "text", "label": "Tagline" },
          { "name": "aboutUs", "type": "textarea", "label": "About Us" },
          { "name": "certifications", "type": "text", "label": "Certifications", "multiple": true },
          { "name": "certificationsText", "type": "text", "label": "Certification Description" },
          { "name": "features", "type": "text", "label": "Features", "multiple": true, "itemSchema": { "title": "", "description": "", "image": "" } },
          { "name": "workImages", "type": "image", "label": "Work Images", "multiple": true },
          { "name": "services", "type": "text", "label": "Services", "multiple": true, "itemSchema": { "serviceName": "", "serviceDescription": "", "serviceImage": "", "price": "" } },
          { "name": "socialLinks", "type": "text", "label": "Social Links", "itemSchema": { "instagram": "", "linkedin": "", "facebook": "" } },
          { "name": "clientLogos", "type": "image", "label": "Client Logos", "multiple": true },
          { "name": "testimonials", "type": "text", "label": "Testimonials", "multiple": true, "itemSchema": { "name": "", "reviewText": "", "rating": "", "image": "" } },
          { "name": "email", "type": "email", "label": "Email" },
          { "name": "phoneNumber", "type": "tel", "label": "Phone Number" },
          { "name": "website", "type": "url", "label": "Website" },
          { "name": "address", "type": "textarea", "label": "Address" },
          { "name": "mapEmbedLink", "type": "url", "label": "Map Embed Link" },
          { "name": "appStoreUrl", "type": "url", "label": "App Store URL" },
          { "name": "playStoreUrl", "type": "url", "label": "Play Store URL" },
          { "name": "founderImage", "type": "image", "label": "Founder Image" },
          { "name": "founderName", "type": "text", "label": "Founder Name" },
          { "name": "founderDescription", "type": "textarea", "label": "Founder Description" },
          { "name": "teamMembers", "type": "text", "label": "Team Members", "multiple": true, "itemSchema": { "name": "", "post": "", "image": "" } },
          { "name": "youtubeVideo", "type": "url", "label": "YouTube Video URL" },
          { "name": "ctaTitle", "type": "text", "label": "CTA Title" },
          { "name": "ctaSubtitle", "type": "text", "label": "CTA Subtitle" },
          { "name": "buttons", "type": "text", "label": "Buttons", "multiple": true, "itemSchema": { "label": "", "link": "" } }
        ],
        "sampleData": {
          "companyName": "Glamour Studio",
          "tagline": "Professional Makeup & Beauty Services",
          "aboutUs": "Glamour Studio is a premier makeup artistry service specializing in bridal, special events, and professional makeup applications.",
          "certifications": ["Certified Makeup Artist", "Bridal Specialist", "Beauty Consultant"],
          "certificationsText": "Licensed and certified makeup artist with 5+ years of experience",
          "services": [
            {
              "serviceName": "Bridal Makeup",
              "serviceDescription": "Complete bridal makeup package with trial",
              "price": "₹5000"
            },
            {
              "serviceName": "Party Makeup",
              "serviceDescription": "Glamorous party makeup for special occasions",
              "price": "₹2500"
            }
          ],
          "email": "info@glamourstudio.com",
          "phoneNumber": "+91 98765 43210",
          "website": "https://glamourstudio.com"
        },
        "layout": { "card": "makeup" },
        "theme": {
          "colors": { "primary": "#E91E63", "background": "#1F1B24", "accent": "#FFC107" },
          "fonts": { "primary": "Inter", "secondary": "Roboto" }
        },
        "isActive": true,
        "isDefault": true
      }
    ]
  },
  {
    "categoryId": "interior-designer",
    "categoryName": "Interior Designer",
    "description": "Professional interior designer cards for home and commercial design professionals",
    "icon": "🏠",
    "order": 2,
    "isActive": true,
    "templates": [
      {
        "templateId": "interior-designer-classic",
        "type": "static",
        "name": "Interior Designer Card",
        "description": "Professional interior designer card with portfolio showcase",
        "icon": "🏠",
        "preview": "Elegant interior designer layout with work gallery and services",
        "fields": [
          { "name": "customCardData", "type": "object", "label": "Custom Card Data" },
          { "name": "profileImage", "type": "image", "label": "Profile Image" },
          { "name": "companyName", "type": "text", "label": "Company Name", "required": true },
          { "name": "tagline", "type": "text", "label": "Tagline" },
          { "name": "aboutUs", "type": "textarea", "label": "About Us" },
          { "name": "certifications", "type": "text", "label": "Certifications", "multiple": true },
          { "name": "certificationsText", "type": "text", "label": "Certification Description" },
          { "name": "features", "type": "text", "label": "Features", "multiple": true, "itemSchema": { "title": "", "description": "", "image": "" } },
          { "name": "workImages", "type": "image", "label": "Work Images", "multiple": true },
          { "name": "services", "type": "text", "label": "Services", "multiple": true, "itemSchema": { "serviceName": "", "serviceDescription": "", "serviceImage": "", "price": "" } },
          { "name": "socialLinks", "type": "text", "label": "Social Links", "itemSchema": { "instagram": "", "linkedin": "", "facebook": "" } },
          { "name": "clientLogos", "type": "image", "label": "Client Logos", "multiple": true },
          { "name": "testimonials", "type": "text", "label": "Testimonials", "multiple": true, "itemSchema": { "name": "", "reviewText": "", "rating": "", "image": "" } },
          { "name": "email", "type": "email", "label": "Email" },
          { "name": "phoneNumber", "type": "tel", "label": "Phone Number" },
          { "name": "website", "type": "url", "label": "Website" },
          { "name": "address", "type": "textarea", "label": "Address" },
          { "name": "mapEmbedLink", "type": "url", "label": "Map Embed Link" },
          { "name": "appStoreUrl", "type": "url", "label": "App Store URL" },
          { "name": "playStoreUrl", "type": "url", "label": "Play Store URL" },
          { "name": "founderImage", "type": "image", "label": "Founder Image" },
          { "name": "founderName", "type": "text", "label": "Founder Name" },
          { "name": "founderDescription", "type": "textarea", "label": "Founder Description" },
          { "name": "teamMembers", "type": "text", "label": "Team Members", "multiple": true, "itemSchema": { "name": "", "post": "", "image": "" } },
          { "name": "youtubeVideo", "type": "url", "label": "YouTube Video URL" },
          { "name": "ctaTitle", "type": "text", "label": "CTA Title" },
          { "name": "ctaSubtitle", "type": "text", "label": "CTA Subtitle" },
          { "name": "buttons", "type": "text", "label": "Buttons", "multiple": true, "itemSchema": { "label": "", "link": "" } }
        ],
        "sampleData": {
          "companyName": "Elegant Interiors",
          "tagline": "Transform Your Space, Transform Your Life",
          "aboutUs": "Elegant Interiors specializes in creating beautiful, functional spaces that reflect your personal style and enhance your daily living experience.",
          "certifications": ["Certified Interior Designer", "Green Building Specialist", "Space Planning Expert"],
          "certificationsText": "Licensed interior designer with 8+ years of experience",
          "services": [
            {
              "serviceName": "Residential Design",
              "serviceDescription": "Complete home interior design and renovation",
              "price": "₹50,000"
            },
            {
              "serviceName": "Commercial Design",
              "serviceDescription": "Office and commercial space design",
              "price": "₹75,000"
            }
          ],
          "email": "info@elegantinteriors.com",
          "phoneNumber": "+91 98765 43210",
          "website": "https://elegantinteriors.com"
        },
        "layout": { "card": "interior" },
        "theme": {
          "colors": { "primary": "#3B82F6", "background": "#1F1B24", "accent": "#F59E0B" },
          "fonts": { "primary": "Inter", "secondary": "Roboto" }
        },
        "isActive": true,
        "isDefault": true
      }
    ]
  },
  {
    "categoryId": "travel-agent",
    "categoryName": "Travel Agent",
    "description": "Professional travel agent cards for tourism and travel professionals",
    "icon": "✈️",
    "order": 3,
    "isActive": true,
    "templates": [
      {
        "templateId": "travel-agent-classic",
        "type": "static",
        "name": "Travel Agent Card",
        "description": "Professional travel agent card with destinations and services",
        "icon": "✈️",
        "preview": "Travel-focused layout with destinations and booking options",
        "fields": [
          { "name": "customCardData", "type": "object", "label": "Custom Card Data" },
          { "name": "profileImage", "type": "image", "label": "Profile Image" },
          { "name": "companyName", "type": "text", "label": "Company Name", "required": true },
          { "name": "tagline", "type": "text", "label": "Tagline" },
          { "name": "aboutUs", "type": "textarea", "label": "About Us" },
          { "name": "certifications", "type": "text", "label": "Certifications", "multiple": true },
          { "name": "certificationsText", "type": "text", "label": "Certification Description" },
          { "name": "features", "type": "text", "label": "Features", "multiple": true, "itemSchema": { "title": "", "description": "", "image": "" } },
          { "name": "destinations", "type": "text", "label": "Destinations", "multiple": true, "itemSchema": { "destinationName": "", "destinationImage": "", "description": "", "price": "" } },
          { "name": "services", "type": "text", "label": "Services", "multiple": true, "itemSchema": { "serviceName": "", "serviceDescription": "", "serviceImage": "", "price": "" } },
          { "name": "socialLinks", "type": "text", "label": "Social Links", "itemSchema": { "instagram": "", "linkedin": "", "facebook": "" } },
          { "name": "clientLogos", "type": "image", "label": "Client Logos", "multiple": true },
          { "name": "testimonials", "type": "text", "label": "Testimonials", "multiple": true, "itemSchema": { "name": "", "reviewText": "", "rating": "", "image": "" } },
          { "name": "email", "type": "email", "label": "Email" },
          { "name": "phoneNumber", "type": "tel", "label": "Phone Number" },
          { "name": "website", "type": "url", "label": "Website" },
          { "name": "address", "type": "textarea", "label": "Address" },
          { "name": "mapEmbedLink", "type": "url", "label": "Map Embed Link" },
          { "name": "appStoreUrl", "type": "url", "label": "App Store URL" },
          { "name": "playStoreUrl", "type": "url", "label": "Play Store URL" },
          { "name": "founderImage", "type": "image", "label": "Founder Image" },
          { "name": "founderName", "type": "text", "label": "Founder Name" },
          { "name": "founderDescription", "type": "textarea", "label": "Founder Description" },
          { "name": "teamMembers", "type": "text", "label": "Team Members", "multiple": true, "itemSchema": { "name": "", "post": "", "image": "" } },
          { "name": "youtubeVideo", "type": "url", "label": "YouTube Video URL" },
          { "name": "ctaTitle", "type": "text", "label": "CTA Title" },
          { "name": "ctaSubtitle", "type": "text", "label": "CTA Subtitle" },
          { "name": "buttons", "type": "text", "label": "Buttons", "multiple": true, "itemSchema": { "label": "", "link": "" } }
        ],
        "sampleData": {
          "companyName": "Wanderlust Travels",
          "tagline": "Your Gateway to Amazing Destinations",
          "aboutUs": "Wanderlust Travels is your trusted partner for creating unforgettable travel experiences. We specialize in customized travel packages and exclusive destinations.",
          "certifications": ["IATA Certified", "Travel Consultant", "Destination Specialist"],
          "certificationsText": "Certified travel agent with 10+ years of experience",
          "destinations": [
            {
              "destinationName": "Bali, Indonesia",
              "description": "Tropical paradise with beautiful beaches and culture",
              "price": "₹45,000"
            },
            {
              "destinationName": "Switzerland",
              "description": "Alpine beauty and charming cities",
              "price": "₹1,20,000"
            }
          ],
          "services": [
            {
              "serviceName": "Flight Booking",
              "serviceDescription": "Best deals on domestic and international flights",
              "price": "Free"
            },
            {
              "serviceName": "Hotel Reservations",
              "serviceDescription": "Luxury and budget hotel bookings worldwide",
              "price": "Free"
            }
          ],
          "email": "info@wanderlusttravels.com",
          "phoneNumber": "+91 98765 43210",
          "website": "https://wanderlusttravels.com"
        },
        "layout": { "card": "travel" },
        "theme": {
          "colors": { "primary": "#10B981", "background": "#1F1B24", "accent": "#F59E0B" },
          "fonts": { "primary": "Inter", "secondary": "Roboto" }
        },
        "isActive": true,
        "isDefault": true
      }
    ]
  },
  {
    "categoryId": "ecommerce",
    "categoryName": "E-commerce",
    "description": "Professional e-commerce cards for online stores and retail businesses",
    "icon": "🛒",
    "order": 4,
    "isActive": true,
    "templates": [
      {
        "templateId": "ecommerce-classic",
        "type": "static",
        "name": "E-commerce Card",
        "description": "Professional e-commerce card with products and store showcase",
        "icon": "🛒",
        "preview": "E-commerce focused layout with products and shopping features",
        "fields": [
          { "name": "customCardData", "type": "object", "label": "Custom Card Data" },
          { "name": "logo", "type": "image", "label": "Store Logo" },
          { "name": "storeName", "type": "text", "label": "Store Name", "required": true },
          { "name": "tagline", "type": "text", "label": "Tagline" },
          { "name": "aboutUs", "type": "textarea", "label": "About Us" },
          { "name": "certifications", "type": "text", "label": "Certifications", "multiple": true },
          { "name": "certificationsText", "type": "text", "label": "Certification Description" },
          { "name": "features", "type": "text", "label": "Features", "multiple": true, "itemSchema": { "title": "", "description": "", "image": "" } },
          { "name": "categories", "type": "text", "label": "Categories", "multiple": true, "itemSchema": { "categoryName": "", "categoryImage": "" } },
          { "name": "products", "type": "text", "label": "Products", "multiple": true, "itemSchema": { "productName": "", "productImage": "", "price": "" } },
          { "name": "socialLinks", "type": "text", "label": "Social Links", "itemSchema": { "instagram": "", "linkedin": "", "facebook": "" } },
          { "name": "testimonials", "type": "text", "label": "Testimonials", "multiple": true, "itemSchema": { "name": "", "reviewText": "", "rating": "", "image": "" } },
          { "name": "email", "type": "email", "label": "Email" },
          { "name": "phoneNumber", "type": "tel", "label": "Phone Number" },
          { "name": "website", "type": "url", "label": "Website" },
          { "name": "address", "type": "textarea", "label": "Address" },
          { "name": "mapEmbedLink", "type": "url", "label": "Map Embed Link" },
          { "name": "appStoreUrl", "type": "url", "label": "App Store URL" },
          { "name": "playStoreUrl", "type": "url", "label": "Play Store URL" },
          { "name": "founderImage", "type": "image", "label": "Founder Image" },
          { "name": "founderName", "type": "text", "label": "Founder Name" },
          { "name": "founderDescription", "type": "textarea", "label": "Founder Description" },
          { "name": "teamMembers", "type": "text", "label": "Team Members", "multiple": true, "itemSchema": { "name": "", "post": "", "image": "" } },
          { "name": "youtubeVideo", "type": "url", "label": "YouTube Video URL" },
          { "name": "ctaTitle", "type": "text", "label": "CTA Title" },
          { "name": "ctaSubtitle", "type": "text", "label": "CTA Subtitle" },
          { "name": "buttons", "type": "text", "label": "Buttons", "multiple": true, "itemSchema": { "label": "", "link": "" } }
        ],
        "sampleData": {
          "storeName": "Fashion Hub",
          "tagline": "Trendy Fashion for Every Occasion",
          "aboutUs": "Fashion Hub is your one-stop destination for trendy and affordable fashion. We offer the latest styles for men, women, and kids.",
          "certifications": ["Verified Seller", "Quality Assured", "Fast Shipping"],
          "certificationsText": "Trusted online retailer with 5+ years of experience",
          "categories": [
            {
              "categoryName": "Women's Fashion",
              "categoryImage": ""
            },
            {
              "categoryName": "Men's Fashion",
              "categoryImage": ""
            }
          ],
          "products": [
            {
              "productName": "Designer Dress",
              "productImage": "",
              "price": "₹2,999"
            },
            {
              "productName": "Casual Shirt",
              "productImage": "",
              "price": "₹1,299"
            }
          ],
          "email": "info@fashionhub.com",
          "phoneNumber": "+91 98765 43210",
          "website": "https://fashionhub.com"
        },
        "layout": { "card": "ecommerce" },
        "theme": {
          "colors": { "primary": "#8B5CF6", "background": "#ffffff", "accent": "#F59E0B" },
          "fonts": { "primary": "Inter", "secondary": "Roboto" }
        },
        "isActive": true,
        "isDefault": true
      }
    ]
  }
];

// Function to seed categories and templates
async function seedCategories() {
  try {
    // Connect to MongoDB
    const mongoURI = 'mongodb+srv://harshlhagency:PeI4UI7rhKVn5GZC@lh-admin-panel.mujv4.mongodb.net/cardgen?retryWrites=true&w=majority&appName=LH-admin-panel';
    // console.log('🔌 Connecting to MongoDB:', mongoURI);
    await mongoose.connect(mongoURI);
    // console.log('✅ Connected to MongoDB successfully');

    // Clear existing categories
    // console.log('🗑️ Clearing existing categories...');
    await Category.deleteMany({});
    // console.log('✅ Existing categories cleared');

    // Insert new categories
    // console.log('📊 Inserting categories and templates...');
    const insertedCategories = await Category.insertMany(categoriesData);
    // console.log(`✅ Successfully inserted ${insertedCategories.length} categories`);

    // Log summary
    let totalTemplates = 0;
    insertedCategories.forEach(category => {
      const templateCount = category.templates?.length || 0;
      totalTemplates += templateCount;
      // console.log(`  📁 ${category.categoryName}: ${templateCount} templates`);
    });

    // console.log('\n🎉 Seeding completed successfully!');
    // console.log(`📊 Summary:`);
    // console.log(`  - Categories: ${insertedCategories.length}`);
    // console.log(`  - Templates: ${totalTemplates}`);

  } catch (error) {
    console.error('❌ Seeding failed:', error);
    throw error;
  } finally {
    // Close connection
    await mongoose.connection.close();
    // console.log('🔌 Database connection closed');
  }
}

// Run seeding if this file is executed directly
seedCategories()
  .then(() => console.log("✅ Done"))
  .catch(error => console.error("❌ Error:", error));