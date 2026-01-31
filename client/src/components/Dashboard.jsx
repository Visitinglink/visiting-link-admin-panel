import React, { useState, useEffect, useRef } from 'react';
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
  CheckSquare,
  Trash2,
  X
} from 'lucide-react';
import { getCategories } from '../api/categories';
import { getAllCardsDebug } from '../api/cards';
import { getAllInquiries } from '../api/inquiries';
import { getAllUsers, bulkDeleteUsers } from '../api/users';
import { useToast } from '../contexts/ToastContext';

const Dashboard = ({ onNavigate }) => {
  const [stats, setStats] = useState({
    categories: 0,
    templates: 0,
    cards: 0,
    submissions: 0,
    users: 0
  });
  const [loading, setLoading] = useState(true);
  const [activity, setActivity] = useState([]);
  const [showUserModal, setShowUserModal] = useState(false);
  const [userList, setUserList] = useState([]);
  const [userModalLoading, setUserModalLoading] = useState(false);
  const [userSelectionMode, setUserSelectionMode] = useState(false);
  const [selectedUserIds, setSelectedUserIds] = useState([]);
  const [showDeleteUserModal, setShowDeleteUserModal] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');
  const [deleteUserLoading, setDeleteUserLoading] = useState(false);
  const [deleteUserError, setDeleteUserError] = useState('');
  const selectAllUserRef = useRef(null);
  const { success: showSuccess, error: showError } = useToast();

  useEffect(() => {
    if (selectAllUserRef.current && showUserModal && userList.length) {
      selectAllUserRef.current.indeterminate =
        selectedUserIds.length > 0 && selectedUserIds.length < userList.length;
    }
  }, [selectedUserIds.length, userList.length, showUserModal]);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      
      // Load categories and count templates
      // console.log('Dashboard: Loading categories...');
      try {
        const [categoriesResponse, cardsResponse, inquiriesResponse, usersResponse] = await Promise.all([
          getCategories(),
          getAllCardsDebug().catch(() => ({ cards: [] })),
          getAllInquiries().catch(() => []),
          getAllUsers().catch(() => [])
        ]);

        const categories = categoriesResponse.data || categoriesResponse || [];
        let totalTemplates = 0;
        categories.forEach(category => {
          totalTemplates += category.templates?.length || 0;
        });

        const cardsCount = Array.isArray(cardsResponse) ? cardsResponse.length : (cardsResponse?.cards?.length || cardsResponse?.length || 0);
        const inquiriesCount = Array.isArray(inquiriesResponse) ? inquiriesResponse.length : (inquiriesResponse?.data?.length || inquiriesResponse?.inquiries?.length || 0);
        const usersCount = Array.isArray(usersResponse) ? usersResponse.length : (usersResponse?.data?.length || usersResponse?.users?.length || 0);

        setStats({
          categories: categories.length,
          templates: totalTemplates,
          cards: cardsCount,
          submissions: inquiriesCount,
          users: usersCount
        });

        // Build recent activity (submissions + generated cards)
        const inquiryItems = (Array.isArray(inquiriesResponse) ? inquiriesResponse : (inquiriesResponse?.data || [])).slice(0, 10).map((inq) => ({
          id: inq._id,
          type: 'submission',
          action: `New submission from ${inq.name || inq.email || 'Unknown'}`,
          time: inq.createdAt,
          admin: inq.assignedTo || 'Unassigned'
        }));

        const cardArray = Array.isArray(cardsResponse) ? cardsResponse : (cardsResponse?.cards || cardsResponse || []);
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
      if (diff < 3600) return `${Math.floor(diff/60)}m ago`;
      if (diff < 86400) return `${Math.floor(diff/3600)}h ago`;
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

  const openUserModal = async () => {
    setShowUserModal(true);
    setUserSelectionMode(false);
    setSelectedUserIds([]);
    setUserModalLoading(true);
    try {
      const users = await getAllUsers({ limit: 500 });
      setUserList(Array.isArray(users) ? users : []);
    } catch (err) {
      showError('Failed to load users');
      setUserList([]);
    } finally {
      setUserModalLoading(false);
    }
  };

  const closeUserModal = () => {
    setShowUserModal(false);
    setUserSelectionMode(false);
    setSelectedUserIds([]);
  };

  const toggleUserSelectAll = () => {
    if (selectedUserIds.length === userList.length) {
      setSelectedUserIds([]);
    } else {
      setSelectedUserIds(userList.map((u) => u._id));
    }
  };

  const toggleUserSelectOne = (userId) => {
    setSelectedUserIds((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]
    );
  };

  const openDeleteUserModal = () => {
    setDeletePassword('');
    setDeleteUserError('');
    setShowDeleteUserModal(true);
  };

  const closeDeleteUserModal = () => {
    setShowDeleteUserModal(false);
    setDeletePassword('');
    setDeleteUserError('');
  };

  const handleConfirmBulkDeleteUsers = async () => {
    if (!deletePassword.trim()) {
      setDeleteUserError('Please enter your password');
      return;
    }
    setDeleteUserLoading(true);
    setDeleteUserError('');
    try {
      await bulkDeleteUsers(selectedUserIds, deletePassword);
      showSuccess(`${selectedUserIds.length} user(s) deleted`);
      closeDeleteUserModal();
      setUserSelectionMode(false);
      setSelectedUserIds([]);
      setUserList((prev) => prev.filter((u) => !selectedUserIds.includes(u._id)));
      loadStats();
    } catch (err) {
      setDeleteUserError(err?.message || 'Invalid password');
      showError(err?.message || 'Failed to delete users');
    } finally {
      setDeleteUserLoading(false);
    }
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
            onClick={openUserModal}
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
                    <div className={`w-2 h-2 rounded-full ${
                      item.type === 'submission' ? 'bg-blue-500' :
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

      {/* View user details modal */}
      {showUserModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] flex flex-col">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">User details</h2>
              <div className="flex items-center gap-2">
                {!userSelectionMode ? (
                  <button
                    onClick={() => setUserSelectionMode(true)}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
                  >
                    <CheckSquare className="h-4 w-4" />
                    Select user
                  </button>
                ) : (
                  <>
                    <button
                      onClick={() => { setUserSelectionMode(false); setSelectedUserIds([]); }}
                      className="flex items-center gap-2 px-3 py-1.5 text-sm bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
                    >
                      <X className="h-4 w-4" />
                      Cancel
                    </button>
                    <button
                      onClick={openDeleteUserModal}
                      disabled={selectedUserIds.length === 0}
                      className="flex items-center gap-2 px-3 py-1.5 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
                    >
                      <Trash2 className="h-4 w-4" />
                      Delete selected {selectedUserIds.length > 0 ? `(${selectedUserIds.length})` : ''}
                    </button>
                  </>
                )}
                <button onClick={closeUserModal} className="p-1.5 text-gray-500 hover:text-gray-700 rounded">✕</button>
              </div>
            </div>
            <div className="flex-1 overflow-auto p-4">
              {userModalLoading ? (
                <div className="text-center py-8 text-gray-500">Loading users...</div>
              ) : userList.length === 0 ? (
                <div className="text-center py-8 text-gray-500">No users found</div>
              ) : (
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      {userSelectionMode && (
                        <th className="text-left py-3 px-4 w-10">
                          <input
                            ref={selectAllUserRef}
                            type="checkbox"
                            checked={userList.length > 0 && selectedUserIds.length === userList.length}
                            onChange={toggleUserSelectAll}
                            className="rounded border-gray-300 text-blue-600"
                          />
                        </th>
                      )}
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Name</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Email</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Phone</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">Inquiry</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {userList.map((user, index) => (
                      <tr key={user._id} className={`hover:bg-gray-200 ${index % 2 === 0 ? 'bg-gray-100' : 'bg-white'}`}>
                        {userSelectionMode && (
                          <td className="py-3 px-4">
                            <input
                              type="checkbox"
                              checked={selectedUserIds.includes(user._id)}
                              onChange={() => toggleUserSelectOne(user._id)}
                              className="rounded border-gray-300 text-blue-600"
                            />
                          </td>
                        )}
                        <td className="py-3 px-4 text-gray-900">{user.name || '—'}</td>
                        <td className="py-3 px-4 text-gray-600">{user.email || '—'}</td>
                        <td className="py-3 px-4 text-gray-600">{user.phone || '—'}</td>
                        <td className="py-3 px-4">
                          {user.inquiries?.length > 0 ? (
                            <span className="text-green-600 font-medium">Sent</span>
                          ) : (
                            <span className="text-gray-400">Not sent</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Delete users – password confirmation */}
      {showDeleteUserModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Delete selected users</h3>
            <p className="text-sm text-gray-600 mb-4">
              You are about to delete {selectedUserIds.length} user(s). Enter your password to confirm.
            </p>
            <input
              type="password"
              value={deletePassword}
              onChange={(e) => { setDeletePassword(e.target.value); setDeleteUserError(''); }}
              placeholder="Your password"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 mb-2"
            />
            {deleteUserError && <p className="text-sm text-red-600 mb-4">{deleteUserError}</p>}
            <div className="flex justify-end gap-2">
              <button
                onClick={closeDeleteUserModal}
                disabled={deleteUserLoading}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmBulkDeleteUsers}
                disabled={deleteUserLoading}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
              >
                {deleteUserLoading ? 'Deleting…' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;