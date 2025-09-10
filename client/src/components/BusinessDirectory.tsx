import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Eye, 
  Download,
  Check,
  Clock,
  MoreHorizontal
} from 'lucide-react';
import BusinessCardPreview from './BusinessCardPreview';
import * as XLSX from 'xlsx';
import { getAllSubmissions, getCardBySubmissionId, getAllCardsDebug } from '../api/cards';

interface Business {
  _id: string;
  name: string;
  title?: string;
  email?: string;
  phone?: string;
  status: 'Pending' | 'Completed' | 'Draft' | 'Published' | 'Archived';
  createdAt: string;
  company?: string;
  customizedCard?: any; // The customized card if it exists
}

interface CardData {
  name: string;
  title: string;
  company: string;
  tagline: string;
  profilePic: string;
  email: string;
  phone: string;
  website: string;
  location: string;
  address: string;
  about: string;
  services: string[];
  portfolio: Array<{ title: string; description: string; image: string }>;
  appointments: Array<{ day: string; time: string; available: boolean }>;
  appDownload: {
    appName: string;
    description: string;
    playStoreUrl: string;
    appStoreUrl: string;
  };
  social: {
    facebook: string;
    instagram: string;
    linkedin: string;
    twitter: string;
  };
  contactForm: {
    title: string;
    description: string;
    fields: string[];
  };
}

interface BusinessDirectoryProps {
  onEditCard?: (businessData: CardData, submissionId?: string, customizedCardId?: string) => void;
}

const BusinessDirectory: React.FC<BusinessDirectoryProps> = ({ onEditCard }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Pending' | 'Completed'>('All');
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch submissions and check for customized cards
  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        setLoading(true);
        console.log('Fetching submissions...');
        const submissions = await getAllSubmissions();
        console.log('Fetched submissions:', submissions.map(s => ({ _id: s._id, name: s.name })));
        
        // Debug: Check what cards exist in the database
        try {
          const allCards = await getAllCardsDebug();
          console.log('All cards in database:', allCards.map(c => ({ _id: c._id, submissionId: c.submissionId, name: c.name })));
        } catch (error) {
          console.error('Error fetching all cards:', error);
        }
        
        // Check each submission for customized cards
        const businessesWithCards = await Promise.all(
          submissions.map(async (submission) => {
            try {
              console.log(`Checking for customized card for submission: ${submission._id}`);
              const customizedCard = await getCardBySubmissionId(submission._id);
              if (customizedCard) {
                console.log(`✅ Found customized card for submission ${submission._id}:`, customizedCard._id);
              } else {
                console.log(`ℹ️ No customized card found for submission ${submission._id} (this is normal)`);
              }
              return {
                ...submission,
                customizedCard
              };
            } catch (error) {
              console.log(`ℹ️ No customized card for submission ${submission._id} (404 is normal)`);
              return {
                ...submission,
                customizedCard: null
              };
            }
          })
        );
        
        console.log('Final businesses with cards:', businessesWithCards.map(b => ({ 
          _id: b._id, 
          name: b.name, 
          hasCustomizedCard: !!b.customizedCard,
          customizedCardId: b.customizedCard?._id 
        })));
        setBusinesses(businessesWithCards);
      } catch (error) {
        console.error('Error fetching submissions:', error);
        // Fallback to empty array
        setBusinesses([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSubmissions();
  }, []);

  const filteredBusinesses = businesses.filter(business => {
    const matchesSearch = business.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (business.email && business.email.toLowerCase().includes(searchTerm.toLowerCase())) ||
                         (business.company && business.company.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = statusFilter === 'All' || business.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = (businessId: string, newStatus: 'Pending' | 'Completed') => {
    setBusinesses(prev => prev.map(business => 
      business._id === businessId ? { ...business, status: newStatus } : business
    ));
  };

  const exportToExcel = () => {
    const exportData = businesses.map(business => ({
      'Name': business.name,
      'Title': business.title || '',
      'Email': business.email || '',
      'Phone': business.phone || '',
      'Company': business.company || '',
      'Status': business.status,
      'Submitted': new Date(business.createdAt).toLocaleDateString(),
      'Has Customized Card': business.customizedCard ? 'Yes' : 'No'
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Business Directory');
    XLSX.writeFile(workbook, 'business_directory.xlsx');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-gray-500">Loading submissions...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Business Directory</h1>
          <p className="text-gray-600 mt-1">Manage all business card submissions and their status</p>
        </div>
        <button
          onClick={exportToExcel}
          className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center space-x-2"
        >
          <Download className="h-4 w-4" />
          <span>Export Excel</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search businesses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'All' | 'Pending' | 'Completed')}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Business</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Contact</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Status</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Submitted</th>
                <th className="text-left py-4 px-6 font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredBusinesses.map((business) => (
                <tr 
                  key={business._id} 
                  className="hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={() => {
                    setSelectedBusiness(business);
                    setShowPreview(true);
                  }}
                >
                  <td className="py-4 px-6">
                    <div>
                      <div className="font-semibold text-gray-900">{business.name}</div>
                      <div className="text-sm text-gray-600">{business.title || 'No title'}</div>
                      <div className="text-sm text-gray-500">{business.company || 'No company'}</div>
                      {business.customizedCard && (
                        <div className="text-xs text-blue-600 font-medium mt-1">
                          ✨ Customized Card Available
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div>
                      <div className="text-sm text-gray-900">{business.email || 'No email'}</div>
                      <div className="text-sm text-gray-600">{business.phone || 'No phone'}</div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                      business.status === 'Completed'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {business.status === 'Completed' ? <Check className="h-3 w-3 mr-1" /> : <Clock className="h-3 w-3 mr-1" />}
                      {business.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-gray-600">
                    {formatDate(business.createdAt)}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedBusiness(business);
                          setShowPreview(true);
                        }}
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          // Handle more actions
                        }}
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Business Card Preview Modal */}
      {showPreview && selectedBusiness && (
        <BusinessCardPreview
          business={selectedBusiness}
          onClose={() => {
            setShowPreview(false);
            setSelectedBusiness(null);
          }}
          onStatusChange={handleStatusChange}
          onEditCard={onEditCard}
        />
      )}
    </div>
  );
};

export default BusinessDirectory;