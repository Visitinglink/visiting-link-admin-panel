import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  Eye, 
  Edit3, 
  CheckCircle, 
  Clock, 
  DollarSign,
  AlertCircle,
  RefreshCw
} from 'lucide-react';
import { getAllInquiries } from '../api/inquiries';
import { updatePaymentStatus } from '../api/cards';
import CardGenerator from './CardGenerator';
import { useToast } from '../contexts/ToastContext';

const BusinessDirectory = () => {
  const [inquiries, setInquiries] = useState([]);
  const [filteredInquiries, setFilteredInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [paymentFilter, setPaymentFilter] = useState('');
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [showCardGenerator, setShowCardGenerator] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const { success: showSuccess, error: showError } = useToast();

  const categories = [
    { value: 'business', label: 'Business' },
    { value: 'doctor', label: 'Doctor' },
    { value: 'lawyer', label: 'Lawyer' },
    { value: 'artist', label: 'Artist' },
    { value: 'freelancer', label: 'Freelancer' }
  ];

  useEffect(() => {
    fetchInquiries();
  }, []);

  useEffect(() => {
    filterInquiries();
  }, [inquiries, searchTerm, categoryFilter, statusFilter, paymentFilter]);

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      const data = await getAllInquiries();
      setInquiries(data);
    } catch (err) {
      console.error('Error fetching inquiries:', err);
      setError('Failed to load inquiries');
      showError('Failed to load inquiries');
    } finally {
      setLoading(false);
    }
  };

  // Toast functions are now available from context

  const filterInquiries = () => {
    let filtered = inquiries;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(inquiry =>
        inquiry.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inquiry.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inquiry.phone?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (categoryFilter) {
      filtered = filtered.filter(inquiry => inquiry.businessType === categoryFilter);
    }

    // Status filter
    if (statusFilter) {
      if (statusFilter === 'generated') {
        filtered = filtered.filter(inquiry => inquiry.cardGenerated);
      } else if (statusFilter === 'pending') {
        filtered = filtered.filter(inquiry => !inquiry.cardGenerated);
      }
    }

    // Payment filter
    if (paymentFilter) {
      filtered = filtered.filter(inquiry => {
        const paymentStatus = inquiry.generatedCard?.paymentStatus || 'Pending';
        return paymentStatus === paymentFilter;
      });
    }

    setFilteredInquiries(filtered);
  };

  const handleGenerateCard = (inquiry) => {
    setSelectedInquiry(inquiry);
    setShowCardGenerator(true);
  };

  const handleCardGenerated = (card) => {
    // Update local state
    setInquiries(prev => prev.map(inquiry => 
      inquiry._id === selectedInquiry._id 
        ? { ...inquiry, cardGenerated: true, generatedCard: card }
        : inquiry
    ));
    setShowCardGenerator(false);
    setSelectedInquiry(null);
    showSuccess('Card generated successfully!');
  };

  const handleBackToDirectory = () => {
    setShowCardGenerator(false);
    setSelectedInquiry(null);
  };

  const handlePaymentStatusChange = async (inquiry, newStatus) => {
    try {
      if (inquiry.generatedCard) {
        await updatePaymentStatus(inquiry.generatedCard._id, newStatus);
        
        // Update local state
        setInquiries(prev => prev.map(inq => 
          inq._id === inquiry._id 
            ? { 
                ...inq, 
                generatedCard: { 
                  ...inq.generatedCard, 
                  paymentStatus: newStatus 
                } 
              }
            : inq
        ));
        
        showSuccess(`Payment status updated to ${newStatus}`);
      }
    } catch (err) {
      console.error('Error updating payment status:', err);
      showError('Failed to update payment status');
    }
  };

  const getCardStatus = (inquiry) => {
    if (inquiry.cardGenerated) {
      return (
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
          <CheckCircle className="h-3 w-3 mr-1" />
          Generated
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
        <Clock className="h-3 w-3 mr-1" />
        Pending
      </span>
    );
  };

  const getPaymentStatus = (inquiry) => {
    const paymentStatus = inquiry.generatedCard?.paymentStatus || 'Pending';
    const isDone = paymentStatus === 'Done';
    
    return (
      <button
        onClick={() => handlePaymentStatusChange(inquiry, isDone ? 'Pending' : 'Done')}
        className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium transition-colors hover:opacity-80 ${
          isDone
            ? 'bg-green-100 text-green-800'
            : 'bg-yellow-100 text-yellow-800'
        }`}
        title={`Click to change payment status to ${isDone ? 'Pending' : 'Done'}`}
      >
        {isDone ? (
          <CheckCircle className="h-3 w-3 mr-1" />
        ) : (
          <DollarSign className="h-3 w-3 mr-1" />
        )}
        {paymentStatus}
      </button>
    );
  };

  if (showCardGenerator && selectedInquiry) {
    return (
      <CardGenerator
        inquiryId={selectedInquiry._id}
        onBack={handleBackToDirectory}
        onCardGenerated={handleCardGenerated}
      />
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Business Directory</h1>
          <p className="text-gray-600">Manage inquiries and generate business cards</p>
        </div>
        <button
          onClick={fetchInquiries}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <RefreshCw className="h-4 w-4" />
          <span>Refresh</span>
        </button>
      </div>

      {/* Success/Error Messages */}
      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded flex items-center space-x-2">
          <CheckCircle className="h-5 w-5" />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded flex items-center space-x-2">
          <AlertCircle className="h-5 w-5" />
          <span>{error}</span>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, email, or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Card Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Status</option>
              <option value="generated">Generated</option>
              <option value="pending">Pending</option>
            </select>
          </div>

          {/* Payment Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Payment Status</label>
            <select
              value={paymentFilter}
              onChange={(e) => setPaymentFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Payments</option>
              <option value="Done">Done</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-gray-500">Loading inquiries...</div>
          </div>
        ) : filteredInquiries.length === 0 ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No inquiries found</p>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Name</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Category</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Card Status</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Payment Status</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Contact</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Submitted</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredInquiries.map((inquiry) => (
                  <tr key={inquiry._id} className="hover:bg-gray-50">
                    <td className="py-4 px-6">
                      <div>
                        <div className="font-medium text-gray-900">{inquiry.name}</div>
                        <div className="text-sm text-gray-500">{inquiry.businessType}</div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {inquiry.businessType}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      {getCardStatus(inquiry)}
                    </td>
                    <td className="py-4 px-6">
                      {inquiry.cardGenerated ? getPaymentStatus(inquiry) : (
                        <span className="text-gray-400 text-sm">N/A</span>
                      )}
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-sm text-gray-600">
                        <div>{inquiry.email}</div>
                        <div>{inquiry.phone}</div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-sm text-gray-600">
                        {new Date(inquiry.createdAt).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleGenerateCard(inquiry)}
                          className="flex items-center space-x-1 px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                        >
                          <Edit3 className="h-3 w-3" />
                          <span>Generate Card</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Summary */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Total: {inquiries.length} inquiries</span>
          <span>Filtered: {filteredInquiries.length} inquiries</span>
        </div>
      </div>
    </div>
  );
};

export default BusinessDirectory;