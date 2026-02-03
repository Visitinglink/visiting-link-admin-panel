import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  CreditCard,
  Building2,
  TrendingUp,
  Calendar,
  Activity,
  Eye,
  Plus,
  Settings,
  Database,
  UserCircle,
} from 'lucide-react';
import { getCategories } from '../api/categories';
import { getAllCardsDebug } from '../api/cards';
import { getAllInquiries } from '../api/inquiries';
import { getAllUsers } from '../api/users';
import { useToast } from '../contexts/ToastContext';

const Dashboard = ({ onNavigate }) => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    categories: 0,
    templates: 0,
    cards: 0,
    submissions: 0,
    users: 0
  });
  const [loading, setLoading] = useState(true);
  const [activity, setActivity] = useState([]);
  const { success: showSuccess, error: showError } = useToast();

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);

      // Load categories and count templates
      // console.log('Dashboard: Loading categories...');
      try {
        const [
          categoriesResponse,
          cardsResponse,
          inquiriesRes,
          usersRes,
        ] = await Promise.all([
          getCategories(),
          getAllCardsDebug().catch(() => ({ cards: [] })),
          // Load first page of inquiries with pagination metadata
          getAllInquiries({ page: 1, limit: 50, raw: true }).catch(() => null),
          // Load just enough users to get total count
          getAllUsers({ page: 1, limit: 1, raw: true }).catch(() => null),
        ]);

        const categories = categoriesResponse.data || categoriesResponse || [];
        let totalTemplates = 0;
        categories.forEach((category) => {
          totalTemplates += category.templates?.length || 0;
        });

        const cardsCount = Array.isArray(cardsResponse)
          ? cardsResponse.length
          : cardsResponse?.cards?.length || cardsResponse?.length || 0;

        const inquiriesData = inquiriesRes
          ? Array.isArray(inquiriesRes.data)
            ? inquiriesRes.data
            : inquiriesRes.data?.inquiries || inquiriesRes.data || []
          : [];
        const inquiriesCount =
          inquiriesRes?.pagination?.totalInquiries ??
          inquiriesRes?.data?.pagination?.totalInquiries ??
          inquiriesData.length;

        const usersData = usersRes?.data?.users || usersRes?.users || [];
        const usersCount =
          usersRes?.data?.pagination?.totalUsers ??
          usersRes?.pagination?.totalUsers ??
          usersData.length;

        setStats({
          categories: categories.length,
          templates: totalTemplates,
          cards: cardsCount,
          submissions: inquiriesCount,
          users: usersCount,
        });

        // Build recent activity (submissions + generated cards)
        const inquiryItems = inquiriesData.slice(0, 10).map((inq) => ({
          id: inq._id,
          type: 'submission',
          action: `New submission from ${inq.name || inq.email || 'Unknown'
            }`,
          time: inq.createdAt,
          admin: inq.assignedTo || 'Unassigned',
        }));

        const cardArray = Array.isArray(cardsResponse)
          ? cardsResponse
          : cardsResponse?.cards || cardsResponse || [];
        const cardItems = cardArray.slice(0, 10).map((card) => {
          const data = card.data || {};
          const title = data.storeName || data.companyName || data.customCardData?.companyName || card.title || 'Card';
          const assigned = card.clientId?.assignedTo || 'Unassigned';
          return {
            id: card._id,
            type: 'generation',
            action: `Business card generated for ${title}`,
            time: card.createdAt || card.updatedAt,
            admin: assigned
          };
        });

        const combined = [...inquiryItems, ...cardItems]
          .filter(it => it.time)
          .sort((a, b) => new Date(b.time) - new Date(a.time))
          .slice(0, 12);
        setActivity(combined);
      } catch (apiError) {
        // console.warn('Dashboard: API not available, using mock data:', apiError);
        // Fallback to mock data if API is not available
        setStats({
          categories: 5, // Mock data
          templates: 10, // Mock data
          cards: 85, // Mock data
          submissions: 120, // Mock data
          users: 100 // Mock data
        });
      }
    } catch (error) {
      // console.error('Dashboard: Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statsData = [
    {
      title: 'Total Categories',
      value: stats.categories,
      change: '+2',
      changeType: 'positive',
      icon: Database,
      color: 'blue'
    },
    {
      title: 'Generated Cards',
      value: stats.cards,
      change: '+8%',
      changeType: 'positive',
      icon: CreditCard,
      color: 'purple'
    },
    {
      title: 'Total Submissions',
      value: stats.submissions,
      change: '+12%',
      changeType: 'positive',
      icon: Users,
      color: 'orange'
    },
    {
      title: 'Total Users',
      value: stats.users,
      change: '+5',
      changeType: 'positive',
      icon: Users,
      color: 'green'
    }
  ];

  const formatTime = (iso) => {
    try {
      const d = new Date(iso);
      const diff = (Date.now() - d.getTime()) / 1000;
      if (diff < 60) return `${Math.floor(diff)}s ago`;
      if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
      if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
      return d.toLocaleString();
    } catch {
      return '';
    }
  };

  const getColorClasses = (color) => {
    const colors = {
      blue: 'bg-blue-50 text-blue-700 border-blue-200',
      green: 'bg-green-50 text-green-700 border-green-200',
      purple: 'bg-purple-50 text-purple-700 border-purple-200',
      orange: 'bg-orange-50 text-orange-700 border-orange-200',
    };
    return colors[color] || colors.blue;
  };

  const getIconBgColor = (color) => {
    const colors = {
      blue: 'bg-blue-100',
      green: 'bg-green-100',
      purple: 'bg-purple-100',
      orange: 'bg-orange-100',
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="p-6 space-y-6 h-screen">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your business cards.</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/user-details')}
            className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 border border-gray-300 transition-colors"
          >
            <UserCircle className="h-4 w-4" />
            <span>View users details</span>
          </button>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Calendar className="h-4 w-4" />
            <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {loading ? (
          Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 animate-pulse">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                <div className="w-16 h-6 bg-gray-200 rounded-full"></div>
              </div>
              <div>
                <div className="w-24 h-4 bg-gray-200 rounded mb-2"></div>
                <div className="w-16 h-8 bg-gray-200 rounded"></div>
              </div>
            </div>
          ))
        ) : (
          statsData.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg ${getIconBgColor(stat.color)}`}>
                    <Icon className={`h-6 w-6 ${stat.color === 'blue' ? 'text-blue-600' : stat.color === 'green' ? 'text-green-600' : stat.color === 'purple' ? 'text-purple-600' : 'text-orange-600'}`} />
                  </div>
                  {/* <span className={`text-sm px-2 py-1 rounded-full border ${getColorClasses(stat.color)} ${
                    stat.changeType === 'positive' ? 'text-green-700' : 'text-red-700'
                  }`}>
                    {stat.change}
                  </span> */}
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-600 mb-1">{stat.title}</h3>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center space-x-2">
              <Activity className="h-5 w-5 text-gray-600" />
              <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
            </div>
          </div>
          <div className="p-6 h-[58vh] overflow-y-auto">
            <div className="space-y-4">
              {activity.map((item) => (
                <div key={`${item.type}-${item.id}`} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                  <div className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full ${item.type === 'submission' ? 'bg-blue-500' :
                        item.type === 'generation' ? 'bg-green-500' :
                          'bg-orange-500'
                      }`} />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{item.action}</p>
                      <p className="text-xs text-gray-500">{formatTime(item.time)}</p>
                    </div>
                  </div>
                  <div className="text-xs text-gray-600">{item.admin}</div>
                </div>
              ))}
              {(!loading && activity.length === 0) && (
                <div className="text-sm text-gray-500">No recent activity</div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;