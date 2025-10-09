import mongoose from 'mongoose';
import Category from '../models/Category.js';

// Updated categories data structure to match provided JSON format
const categoriesData = [
  {
    "categoryId": "business",
    "categoryName": "Business",
    "description": "Professional business cards for corporate executives and professionals",
    "icon": "🏢",
    "order": 1,
    "isActive": true,
    "templates": [
      {
        "templateId": "business-classic",
        "type": "static",
        "name": "Classic Business Card",
        "description": "Clean and professional design for corporate executives",
        "icon": "💼",
        "preview": "Professional layout with contact details and company info",
        "fields": [
          { "name": "name", "type": "text", "label": "Full Name", "placeholder": "John Doe" },
          { "name": "title", "type": "text", "label": "Job Title", "placeholder": "CEO / Manager" },
          { "name": "company", "type": "text", "label": "Company Name", "placeholder": "Stellar Events" },
          { "name": "email", "type": "email", "label": "Email", "placeholder": "contact@stellarevents.com" },
          { "name": "phone", "type": "tel", "label": "Phone Number", "placeholder": "+1 (555) 123-4567" },
          { "name": "website", "type": "url", "label": "Website", "placeholder": "https://stellarevents.com" },
          { "name": "facebook", "type": "url", "label": "Facebook", "placeholder": "https://facebook.com/stellarevents" },
          { "name": "instagram", "type": "url", "label": "Instagram", "placeholder": "https://instagram.com/stellarevents" },
          { "name": "linkedin", "type": "url", "label": "LinkedIn", "placeholder": "https://linkedin.com/company/stellarevents" },
          { "name": "whatsapp", "type": "tel", "label": "WhatsApp", "placeholder": "+1 (555) 987-6543" },
          { "name": "about", "type": "textarea", "label": "About", "placeholder": "Stellar Events is a full-service event planning company dedicated to creating memorable experiences..." },
          { "name": "services", "type": "textarea", "label": "Services", "placeholder": "Wedding Planning\nCorporate Events\nBirthday Parties\nFestival Planning" },
          { "name": "portfolio", "type": "textarea", "label": "Portfolio", "placeholder": "Elegant wedding reception with custom lighting\nCorporate product launch with interactive displays\nBirthday celebration with custom theme decor\nOutdoor festival setup with stage and vendor booths" },
          { "name": "testimonials", "type": "textarea", "label": "Client Testimonials", "placeholder": "\"Stellar Events made our wedding day absolutely perfect. Their attention to detail...\" - Sarah & Michael\n\"Our annual conference was flawlessly executed...\" - TechCorp Inc." },
          { "name": "eventsCompleted", "type": "text", "label": "Events Completed", "placeholder": "500+" },
          { "name": "established", "type": "text", "label": "Established", "placeholder": "2015" },
          { "name": "officeHours", "type": "textarea", "label": "Office Hours", "placeholder": "Monday - Friday: 09:00 - 17:00\nSaturday: By Appointment\nSunday: Closed" },
          { "name": "consultation", "type": "url", "label": "Schedule Consultation", "placeholder": "https://stellarevents.com/schedule" },
          { "name": "appStore", "type": "url", "label": "Download App (App Store)", "placeholder": "https://appstore.com/stellarevents" },
          { "name": "playStore", "type": "url", "label": "Download App (Play Store)", "placeholder": "https://playstore.com/stellarevents" },
          { "name": "location", "type": "url", "label": "Get Directions", "placeholder": "https://maps.google.com/?q=Stellar+Events+Location" },
          { "name": "contactMessage", "type": "textarea", "label": "Contact Message", "placeholder": "Thank you for contacting Stellar Events. We appreciate your interest..." }
        ],
        "sampleData": {
          "name": "Stellar Events",
          "title": "Event Planning Services",
          "company": "Stellar Events",
          "email": "contact@stellarevents.com",
          "phone": "+1 (555) 123-4567",
          "website": "https://stellarevents.com",
          "about": "Stellar Events is a full-service event planning company dedicated to creating memorable experiences. With meticulous attention to detail and creative vision, we transform your ideas into flawlessly executed events that exceed expectations.",
          "services": "Wedding Planning\nCorporate Events\nBirthday Parties\nFestival Planning",
          "portfolio": "Elegant wedding reception with custom lighting\nCorporate product launch with interactive displays\nBirthday celebration with custom theme decor\nOutdoor festival setup with stage and vendor booths",
          "testimonials": "\"Stellar Events made our wedding day absolutely perfect. Their attention to detail...\" - Sarah & Michael\n\"Our annual conference was flawlessly executed...\" - TechCorp Inc.",
          "eventsCompleted": "500+",
          "established": "2015",
          "officeHours": "Monday - Friday: 09:00 - 17:00\nSaturday: By Appointment\nSunday: Closed",
          "consultation": "https://stellarevents.com/schedule",
          "appStore": "https://appstore.com/stellarevents",
          "playStore": "https://playstore.com/stellarevents",
          "location": "https://maps.google.com/?q=Stellar+Events+Location",
          "contactMessage": "Thank you for contacting Stellar Events. We appreciate your interest and will get back to you within 24-48 hours to discuss your event needs."
        },
        "layout": { "card": "classic" },
        "theme": {
          "colors": { "primary": "#4A90E2", "background": "#ffffff", "accent": "#F5A623" },
          "fonts": { "primary": "Inter", "secondary": "Roboto" }
        },
        "isActive": true,
        "isDefault": true
      }
    ]
  },  
  {
    "categoryId": "doctor",
    "categoryName": "Doctor",
    "description": "Medical and healthcare professional cards for doctors and medical staff",
    "icon": "👨‍⚕️",
    "order": 2,
    "isActive": true,
    "templates": [
      {
        "templateId": "doctor-classic",
        "type": "static",
        "name": "Doctor Card",
        "description": "Professional medical practitioner card",
        "icon": "👨‍⚕️",
        "preview": "Clean medical professional layout with credentials",
        "fields": [
          { "name": "name", "type": "text", "label": "Doctor Name", "placeholder": "Dr. Sarah Johnson" },
          { "name": "specialization", "type": "text", "label": "Specialization", "placeholder": "Cardiologist" },
          { "name": "clinic", "type": "text", "label": "Clinic/Hospital Name", "placeholder": "Health Clinic" },
          { "name": "phone", "type": "tel", "label": "Phone", "placeholder": "+1 (555) 123-4567" },
          { "name": "emergencyPhone", "type": "tel", "label": "Emergency Phone", "placeholder": "+1 (555) 911-0000" },
          { "name": "email", "type": "email", "label": "Email", "placeholder": "dr.johnson@healthclinic.com" },
          { "name": "website", "type": "url", "label": "Website", "placeholder": "drjohnsonmd.com" },
          { "name": "address", "type": "textarea", "label": "Address", "placeholder": "456 Medical Center Drive, Suite 200, Health City, NY 10002" },
          { "name": "clinicHours", "type": "textarea", "label": "Clinic Hours", "placeholder": "Mon-Fri: 08:00 - 17:00\nSat: 09:00 - 13:00 (By Appt)\nSun: Closed" },
          { "name": "about", "type": "textarea", "label": "About", "placeholder": "Dr. Sarah Johnson is a board-certified internal medicine physician with specialized training in cardiology. She is dedicated to providing comprehensive, patient-centered care with a focus on preventive medicine." },
          { "name": "qualifications", "type": "textarea", "label": "Qualifications", "placeholder": "MD from Harvard Medical School, Residency in Internal Medicine at Johns Hopkins, Fellowship in Cardiology at Mayo Clinic" },
          { "name": "experience", "type": "text", "label": "Experience", "placeholder": "15 years" },
          { "name": "specialties", "type": "textarea", "label": "Medical Specialties", "placeholder": "Preventive Cardiology\nHypertension Management\nDiabetes Care" },
          { "name": "services", "type": "textarea", "label": "Medical Services", "placeholder": "Annual Physical Exam (60 min)\nCardiac Consultation (45 min)\nPreventive Care (30 min)" },
          { "name": "bookAppointment", "type": "url", "label": "Book Appointment", "placeholder": "https://drjohnsonmd.com/book" },
          { "name": "patientReviews", "type": "textarea", "label": "Patient Reviews", "placeholder": "\"Dr. Johnson is thorough and caring. She takes time to explain everything clearly.\" - Michael Chen\n\"Excellent bedside manner and very knowledgeable. Highly recommend!\" - Lisa Williams" },
          { "name": "linkedin", "type": "url", "label": "LinkedIn", "placeholder": "https://linkedin.com/in/drjohnson" },
          { "name": "facebook", "type": "url", "label": "Facebook", "placeholder": "https://facebook.com/drjohnson" },
          { "name": "healthgrades", "type": "url", "label": "Healthgrades", "placeholder": "https://www.healthgrades.com/doctor/sarah-johnson" },
          { "name": "medicalApp", "type": "url", "label": "Medical App", "placeholder": "App Store / Play Store link" },
          { "name": "getDirections", "type": "url", "label": "Get Directions", "placeholder": "https://maps.google.com/?q=456+Medical+Center+Drive,+Suite+200,+Health+City,+NY+10002" },
          { "name": "contactDoctor", "type": "textarea", "label": "Contact Doctor", "placeholder": "Thank you for choosing Dr. Johnson for your healthcare needs. Your health is our priority." }
        ],
        "sampleData": {
          "name": "Dr. Sarah Johnson",
          "specialization": "Cardiologist",
          "clinic": "Health Clinic",
          "phone": "+1 (555) 123-4567",
          "emergencyPhone": "+1 (555) 911-0000",
          "email": "dr.johnson@healthclinic.com",
          "website": "drjohnsonmd.com",
          "address": "456 Medical Center Drive, Suite 200, Health City, NY 10002",
          "clinicHours": "Mon-Fri: 08:00 - 17:00\nSat: 09:00 - 13:00 (By Appt)\nSun: Closed",
          "about": "Dr. Sarah Johnson is a board-certified internal medicine physician with specialized training in cardiology. She is dedicated to providing comprehensive, patient-centered care with a focus on preventive medicine.",
          "qualifications": "MD from Harvard Medical School, Residency in Internal Medicine at Johns Hopkins, Fellowship in Cardiology at Mayo Clinic",
          "experience": "15 years",
          "specialties": "Preventive Cardiology\nHypertension Management\nDiabetes Care",
          "services": "Annual Physical Exam (60 min)\nCardiac Consultation (45 min)\nPreventive Care (30 min)",
          "bookAppointment": "https://drjohnsonmd.com/book",
          "patientReviews": "\"Dr. Johnson is thorough and caring. She takes time to explain everything clearly.\" - Michael Chen\n\"Excellent bedside manner and very knowledgeable. Highly recommend!\" - Lisa Williams",
          "linkedin": "https://linkedin.com/in/drjohnson",
          "facebook": "https://facebook.com/drjohnson",
          "healthgrades": "https://www.healthgrades.com/doctor/sarah-johnson",
          "medicalApp": "App Store / Play Store link",
          "getDirections": "https://maps.google.com/?q=456+Medical+Center+Drive,+Suite+200,+Health+City,+NY+10002",
          "contactDoctor": "Thank you for choosing Dr. Johnson for your healthcare needs. Your health is our priority."
        },
        "layout": { "card": "medical" },
        "theme": {
          "colors": { "primary": "#059669", "background": "#ffffff", "accent": "#3b82f6" },
          "fonts": { "primary": "Inter", "secondary": "Roboto" }
        },
        "isActive": true,
        "isDefault": true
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
          { name: 'experience', type: 'text', label: 'Experience', placeholder: '10+ years' },
          { name: 'website', type: 'url', label: 'Website', placeholder: 'https://lawfirm.com' },
          { name: 'facebook', type: 'url', label: 'Facebook', placeholder: 'https://facebook.com/username' },
          { name: 'instagram', type: 'url', label: 'Instagram', placeholder: 'https://instagram.com/username' },
          { name: 'linkedin', type: 'url', label: 'LinkedIn', placeholder: 'https://linkedin.com/in/username' },
          { name: 'whatsapp', type: 'tel', label: 'WhatsApp', placeholder: '+91 98765 43210' },
          { name: 'about', type: 'textarea', label: 'About', placeholder: 'Brief description...' }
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
          { name: 'email', type: 'email', label: 'Email', placeholder: 'artist@email.com' },
          { name: 'phone', type: 'tel', label: 'Phone', placeholder: '+91 98765 43210' },
          { name: 'website', type: 'url', label: 'Portfolio Website', placeholder: 'https://portfolio.com' },
          { name: 'facebook', type: 'url', label: 'Facebook', placeholder: 'https://facebook.com/username' },
          { name: 'instagram', type: 'url', label: 'Instagram', placeholder: 'https://instagram.com/artist' },
          { name: 'linkedin', type: 'url', label: 'LinkedIn', placeholder: 'https://linkedin.com/in/username' },
          { name: 'whatsapp', type: 'tel', label: 'WhatsApp', placeholder: '+91 98765 43210' },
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
    "categoryId": "makeup-artist",
    "categoryName": "Makeup Artist",
    "description": "Digital visiting card for makeup artists with about, services, work gallery, and contact details.",
    "icon": "💄",
    "order": 5,
    "isActive": true,
    "templates": [
      {
        "templateId": "makeup-artist-default",
        "type": "static",
        "name": "Makeup Artist Default Template",
        "description": "Showcases makeup artist profile, portfolio, services, clients, and contact info.",
        "preview": "/templates/makeup-artist-preview.png",
        "fields": [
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
          { "name": "ctaTitle", "type": "text", "label": "CTA Title" },
          { "name": "ctaSubtitle", "type": "text", "label": "CTA Subtitle" },
          { "name": "buttons", "type": "text", "label": "Buttons", "multiple": true }
        ],
        "layout": {
          "card": "custom-makeup-artist-layout",
          "profile": "top-centered",
          "sections": "about, features, work, services, clients, contact, founder, team, testimonials, cta",
          "spacing": "comfortable"
        },
        "theme": {
          "colors": {
            "primary": "#FF6F91",
            "secondary": "#FFC2D1",
            "background": "#1A1A1D",
            "text": "#FFFFFF",
            "accent": "#FFD700"
          },
          "fonts": {
            "primary": "Inter, sans-serif",
            "secondary": "Playfair Display, serif"
          },
          "effects": {
            "gradient": "linear-gradient(90deg, #FF6F91, #FFC2D1)",
            "shadow": "0px 4px 20px rgba(0,0,0,0.3)"
          }
        },
        "sampleData": {
          "companyName": "Glam by Aisha",
          "aboutUs": "We specialize in bridal, party, and editorial makeup with over 7 years of experience.",
          "certifications": ["Certified by XYZ Academy", "Professional Makeup Artist"],
          "features": [
            { "title": "24/7 Booking", "description": "Appointments anytime", "image": "" },
            { "title": "On-site Service", "description": "We travel to you", "image": "" }
          ],
          "services": [
            { "serviceName": "Bridal Makeup", "serviceImage": "", "price": "₹15,000" },
            { "serviceName": "Party Makeup", "serviceImage": "", "price": "₹5,000" }
          ],
          "socialLinks": {
            "instagram": "https://instagram.com/glambyaisha",
            "facebook": "https://facebook.com/glambyaisha",
            "linkedin": "https://linkedin.com/in/glambyaisha"
          },
          "email": "hello@glambyaisha.com",
          "phoneNumber": "+91 9876543210",
          "address": "123 Glam Street, Mumbai",
          "founderName": "Aisha Khan",
          "founderDescription": "Makeup is not just about beauty, it's about confidence.",
          "ctaTitle": "Ready to Transform?",
          "ctaSubtitle": "Book your appointment today!"
        },
        "isActive": true,
        "isDefault": true,
        "order": 1
      }
    ]
  },
  {
    "categoryId": "interior-designer",
    "categoryName": "Interior Designer",
    "description": "Digital visiting card for interior designers with portfolio, design services, testimonials, and contact details.",
    "icon": "🏠",
    "order": 6,
    "isActive": true,
    "templates": [
      {
        "templateId": "interior-designer-default",
        "type": "static",
        "name": "Interior Designer Default Template",
        "description": "Showcases interior designer profile, portfolio, design services, testimonials, and contact info.",
        "preview": "/templates/interior-designer-preview.png",
        "fields": [
          { "name": "profileImage", "type": "image", "label": "Profile Image" },
          { "name": "companyName", "type": "text", "label": "Company Name", "required": true },
          { "name": "tagline", "type": "text", "label": "Tagline" },
          { "name": "aboutUs", "type": "textarea", "label": "About Us" },
          { "name": "certifications", "type": "text", "label": "Certifications", "multiple": true },
          { "name": "certificationsText", "type": "text", "label": "Certification Description" },
          { "name": "features", "type": "text", "label": "Features", "multiple": true, "itemSchema": { "title": "", "description": "", "image": "" } },
          { "name": "workImages", "type": "image", "label": "Work Images", "multiple": true },
          { "name": "services", "type": "text", "label": "Services", "multiple": true, "itemSchema": { "serviceName": "", "serviceDescription": "", "serviceImage": "", "price": "" } },
          { "name": "testimonials", "type": "text", "label": "Testimonials", "multiple": true, "itemSchema": { "name": "", "reviewText": "", "rating": "", "image": "" } },
          { "name": "socialLinks", "type": "text", "label": "Social Links", "itemSchema": { "instagram": "", "linkedin": "", "facebook": "" } },
          { "name": "clientLogos", "type": "image", "label": "Client Logos", "multiple": true },
          { "name": "email", "type": "email", "label": "Email" },
          { "name": "phoneNumber", "type": "tel", "label": "Phone Number" },
          { "name": "website", "type": "url", "label": "Website" },
          { "name": "address", "type": "textarea", "label": "Address" },
          { "name": "mapEmbedLink", "type": "url", "label": "Map Embed Link" },
          { "name": "playStoreUrl", "type": "url", "label": "Play Store URL" },
          { "name": "appStoreUrl", "type": "url", "label": "App Store URL" },
          { "name": "founderImage", "type": "image", "label": "Founder Image" },
          { "name": "founderName", "type": "text", "label": "Founder Name" },
          { "name": "founderDescription", "type": "textarea", "label": "Founder Description" },
          { "name": "teamMembers", "type": "text", "label": "Team Members", "multiple": true, "itemSchema": { "name": "", "post": "", "image": "" } },
          { "name": "ctaTitle", "type": "text", "label": "CTA Title" },
          { "name": "ctaSubtitle", "type": "text", "label": "CTA Subtitle" },
          { "name": "buttons", "type": "text", "label": "Buttons", "multiple": true }
        ],
        "layout": {
          "card": "custom-interior-designer-layout",
          "profile": "top-centered",
          "sections": "about, features, work, services, testimonials, clients, contact, founder, team, cta",
          "spacing": "comfortable"
        },
        "theme": {
          "colors": {
            "primary": "#3B82F6",
            "secondary": "#93C5FD",
            "background": "#F8FAFC",
            "text": "#1E293B",
            "accent": "#F59E0B"
          },
          "fonts": {
            "primary": "Inter, sans-serif",
            "secondary": "Playfair Display, serif"
          }
        },
        "sampleData": {
          "companyName": "Design Studio Pro",
          "aboutUs": "Creating beautiful and functional spaces that reflect your personality and lifestyle.",
          "certifications": ["Certified Interior Designer", "LEED Accredited Professional"],
          "features": [
            { "title": "3D Visualizations", "description": "See before we build", "image": "" },
            { "title": "Project Management", "description": "End-to-end delivery", "image": "" }
          ],
          "testimonials": [
            {
              "name": "Sarah Johnson",
              "reviewText": "Amazing work! They transformed our home completely.",
              "rating": 5,
              "image": ""
            }
          ],
          "socialLinks": {
            "instagram": "https://instagram.com/designstudiopro",
            "facebook": "https://facebook.com/designstudiopro",
            "linkedin": "https://linkedin.com/company/designstudiopro"
          },
          "email": "hello@designstudiopro.com",
          "phoneNumber": "+91 9876543210",
          "address": "456 Design Avenue, Mumbai",
          "founderName": "Rajesh Kumar",
          "founderDescription": "Passionate about creating spaces that inspire and delight.",
          "ctaTitle": "Ready to Transform Your Space?",
          "ctaSubtitle": "Let's create something beautiful together!"
        },
        "isActive": true,
        "isDefault": true,
        "order": 1
      }
    ]
  },
  {
    "categoryId": "travel-agent",
    "categoryName": "Travel Agent",
    "description": "Digital visiting card for travel agents with destinations, services, gallery, and contact details.",
    "icon": "✈️",
    "order": 7,
    "isActive": true,
    "templates": [
      {
        "templateId": "travel-agent-default",
        "type": "static",
        "name": "Travel Agent Default Template",
        "description": "Showcases travel agent profile, destinations, services, gallery, and contact info.",
        "preview": "/templates/travel-agent-preview.png",
        "fields": [
          { "name": "profileImage", "type": "image", "label": "Profile Image" },
          { "name": "companyName", "type": "text", "label": "Company Name", "required": true },
          { "name": "tagline", "type": "text", "label": "Tagline" },
          { "name": "aboutUs", "type": "textarea", "label": "About Us" },
          { "name": "certifications", "type": "text", "label": "Certifications", "multiple": true },
          { "name": "certificationsText", "type": "text", "label": "Certification Description" },
          { "name": "features", "type": "text", "label": "Features", "multiple": true, "itemSchema": { "title": "", "description": "", "image": "" } },
          { "name": "destinations", "type": "text", "label": "Destinations", "multiple": true, "itemSchema": { "destinationImage": "", "destinationName": "", "price": "", "description": "" } },
          { "name": "services", "type": "text", "label": "Services", "multiple": true, "itemSchema": { "serviceName": "", "serviceDescription": "", "serviceImage": "", "price": "" } },
          { "name": "galleryImages", "type": "image", "label": "Gallery Images", "multiple": true },
          { "name": "testimonials", "type": "text", "label": "Testimonials", "multiple": true, "itemSchema": { "name": "", "reviewText": "", "rating": "", "image": "" } },
          { "name": "socialLinks", "type": "text", "label": "Social Links", "itemSchema": { "instagram": "", "linkedin": "", "facebook": "" } },
          { "name": "clientLogos", "type": "image", "label": "Client Logos", "multiple": true },
          { "name": "email", "type": "email", "label": "Email" },
          { "name": "phoneNumber", "type": "tel", "label": "Phone Number" },
          { "name": "website", "type": "url", "label": "Website" },
          { "name": "address", "type": "textarea", "label": "Address" },
          { "name": "mapEmbedLink", "type": "url", "label": "Map Embed Link" },
          { "name": "playStoreUrl", "type": "url", "label": "Play Store URL" },
          { "name": "appStoreUrl", "type": "url", "label": "App Store URL" },
          { "name": "founderImage", "type": "image", "label": "Founder Image" },
          { "name": "founderName", "type": "text", "label": "Founder Name" },
          { "name": "founderDescription", "type": "textarea", "label": "Founder Description" },
          { "name": "teamMembers", "type": "text", "label": "Team Members", "multiple": true, "itemSchema": { "name": "", "post": "", "image": "" } },
          { "name": "ctaTitle", "type": "text", "label": "CTA Title" },
          { "name": "ctaSubtitle", "type": "text", "label": "CTA Subtitle" },
          { "name": "buttons", "type": "text", "label": "Buttons", "multiple": true }
        ],
        "layout": {
          "card": "custom-travel-agent-layout",
          "profile": "top-centered",
          "sections": "about, features, destinations, services, gallery, testimonials, clients, contact, founder, team, cta",
          "spacing": "comfortable"
        },
        "theme": {
          "colors": {
            "primary": "#10B981",
            "secondary": "#6EE7B7",
            "background": "#F0FDF4",
            "text": "#064E3B",
            "accent": "#F59E0B"
          },
          "fonts": {
            "primary": "Inter, sans-serif",
            "secondary": "Playfair Display, serif"
          }
        },
        "sampleData": {
          "companyName": "Wanderlust Travels",
          "aboutUs": "Creating unforgettable travel experiences with personalized service and attention to detail.",
          "certifications": ["IATA Certified", "Travel Agent License"],
          "features": [
            { "title": "24/7 Support", "description": "We’re here anytime", "image": "" },
            { "title": "Best Price", "description": "Guaranteed deals", "image": "" }
          ],
          "destinations": [
            {
              "destinationImage": "",
              "destinationName": "Bali, Indonesia",
              "price": "₹25,000",
              "description": "Tropical paradise with beautiful beaches"
            }
          ],
          "services": [
            { "serviceName": "Flight Booking", "serviceImage": "", "price": "Free" },
            { "serviceName": "Hotel Reservations", "serviceImage": "", "price": "Free" }
          ],
          "testimonials": [
            {
              "name": "Priya Sharma",
              "reviewText": "Amazing trip to Europe! Everything was perfectly planned.",
              "rating": 5,
              "image": ""
            }
          ],
          "socialLinks": {
            "instagram": "https://instagram.com/wanderlusttravels",
            "facebook": "https://facebook.com/wanderlusttravels",
            "linkedin": "https://linkedin.com/company/wanderlusttravels"
          },
          "email": "info@wanderlusttravels.com",
          "phoneNumber": "+91 9876543210",
          "address": "789 Travel Street, Mumbai",
          "founderName": "Amit Patel",
          "founderDescription": "Passionate about making travel dreams come true.",
          "ctaTitle": "Ready for Your Next Adventure?",
          "ctaSubtitle": "Let's plan your perfect getaway!"
        },
        "isActive": true,
        "isDefault": true,
        "order": 1
      }
    ]
  },
  {
    "categoryId": "ecommerce",
    "categoryName": "Local Shops / E-commerce",
    "description": "Digital visiting card for local shops and e-commerce businesses with products, categories, offers, and contact details.",
    "icon": "🛍️",
    "order": 8,
    "isActive": true,
    "templates": [
      {
        "templateId": "ecommerce-default",
        "type": "static",
        "name": "E-commerce Default Template",
        "description": "Showcases shop profile, products, categories, special offers, and contact info.",
        "preview": "/templates/ecommerce-preview.png",
        "fields": [
          { "name": "logo", "type": "image", "label": "Logo" },
          { "name": "storeName", "type": "text", "label": "Store Name", "required": true },
          { "name": "tagline", "type": "text", "label": "Tagline" },
          { "name": "aboutUs", "type": "textarea", "label": "About Us" },
          { "name": "certifications", "type": "text", "label": "Certifications", "multiple": true },
          { "name": "certificationsText", "type": "text", "label": "Certification Description" },
          { "name": "features", "type": "text", "label": "Features", "multiple": true, "itemSchema": { "title": "", "description": "", "image": "" } },
          { "name": "categories", "type": "text", "label": "Categories", "multiple": true, "itemSchema": { "categoryImage": "", "categoryName": "" } },
          { "name": "products", "type": "text", "label": "Products", "multiple": true, "itemSchema": { "productImage": "", "productName": "", "price": "" } },
          { "name": "specialOffers", "type": "text", "label": "Special Offers", "multiple": true, "itemSchema": { "offerText": "", "ctaButton": { "label": "", "url": "" } } },
          { "name": "testimonials", "type": "text", "label": "Testimonials", "multiple": true, "itemSchema": { "name": "", "reviewText": "", "rating": "", "image": "" } },
          { "name": "socialLinks", "type": "text", "label": "Social Links", "itemSchema": { "instagram": "", "linkedin": "", "facebook": "" } },
          { "name": "email", "type": "email", "label": "Email" },
          { "name": "phoneNumber", "type": "tel", "label": "Phone Number" },
          { "name": "website", "type": "url", "label": "Website" },
          { "name": "address", "type": "textarea", "label": "Address" },
          { "name": "mapEmbedLink", "type": "url", "label": "Map Embed Link" },
          { "name": "playStoreUrl", "type": "url", "label": "Play Store URL" },
          { "name": "appStoreUrl", "type": "url", "label": "App Store URL" },
          { "name": "founderImage", "type": "image", "label": "Founder Image" },
          { "name": "founderName", "type": "text", "label": "Founder Name" },
          { "name": "founderDescription", "type": "textarea", "label": "Founder Description" },
          { "name": "teamMembers", "type": "text", "label": "Team Members", "multiple": true, "itemSchema": { "name": "", "post": "", "image": "" } },
          { "name": "ctaTitle", "type": "text", "label": "CTA Title" },
          { "name": "ctaSubtitle", "type": "text", "label": "CTA Subtitle" },
          { "name": "buttons", "type": "text", "label": "Buttons", "multiple": true }
        ],
        "layout": {
          "card": "custom-ecommerce-layout",
          "profile": "top-centered",
          "sections": "about, features, categories, products, offers, testimonials, contact, founder, team, cta",
          "spacing": "comfortable"
        },
        "theme": {
          "colors": {
            "primary": "#8B5CF6",
            "secondary": "#C4B5FD",
            "background": "#FAF5FF",
            "text": "#581C87",
            "accent": "#F59E0B"
          },
          "fonts": {
            "primary": "Inter, sans-serif",
            "secondary": "Playfair Display, serif"
          }
        },
        "sampleData": {
          "storeName": "Fashion Hub",
          "aboutUs": "Your one-stop destination for trendy fashion and lifestyle products.",
          "certifications": ["GST Registered", "Quality Assured"],
          "features": [
            { "title": "24/7 Delivery", "description": "We deliver any time", "image": "" },
            { "title": "Free Shipping", "description": "On orders over ₹999", "image": "" }
          ],
          "categories": [
            { "categoryImage": "", "categoryName": "Women's Fashion" },
            { "categoryImage": "", "categoryName": "Men's Fashion" }
          ],
          "products": [
            { "productImage": "", "productName": "Designer Dress", "price": "₹2,999" },
            { "productImage": "", "productName": "Casual Shirt", "price": "₹1,299" }
          ],
          "specialOffers": [
            {
              "offerText": "50% off on all summer collection",
              "ctaButton": { "label": "Shop Now", "url": "https://fashionhub.com/sale" }
            }
          ],
          "testimonials": [
            {
              "name": "Ravi Kumar",
              "reviewText": "Great quality products and fast delivery!",
              "rating": 5,
              "image": ""
            }
          ],
          "socialLinks": {
            "instagram": "https://instagram.com/fashionhub",
            "facebook": "https://facebook.com/fashionhub",
            "linkedin": "https://linkedin.com/company/fashionhub"
          },
          "email": "info@fashionhub.com",
          "phoneNumber": "+91 9876543210",
          "address": "321 Shopping Mall, Mumbai",
          "founderName": "Neha Singh",
          "founderDescription": "Bringing you the latest fashion trends at affordable prices.",
          "ctaTitle": "Shop With Us Today!",
          "ctaSubtitle": "Discover amazing deals and new arrivals!"
        },
        "isActive": true,
        "isDefault": true,
        "order": 1
      }
    ]
  }
  
];

// Function to seed categories and templates
async function seedCategories() {
  try {
    // Connect to MongoDB
    const mongoURI = 'mongodb+srv://harshlhagency:PeI4UI7rhKVn5GZC@lh-admin-panel.mujv4.mongodb.net/cardgen?retryWrites=true&w=majority&appName=LH-admin-panel';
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
seedCategories()
  .then(() => console.log("✅ Done"))
  .catch((err) => console.error("❌ Failed:", err));


export { seedCategories, categoriesData };