import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  CreditCard, 
  MessageSquare,
  LogOut, 
  Building2,
  UserCog,
  Calendar,
  ExternalLink,
  UserPlus
} from 'lucide-react';
import { getAuthData } from '../api/auth';

const Sidebar = ({ currentPage, setCurrentPage, onLogout }) => {
  // Get user role from auth data
  const authData = getAuthData();
  const userRole = authData?.user?.role || 'admin';
  
  const menuItems = [];
  if (userRole === 'superadmin') {
    menuItems.push({ id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard });
    menuItems.push({ id: 'directory', label: 'Business Directory', icon: Users });
    menuItems.push({ id: 'createUser', label: 'Create User', icon: UserPlus });
    menuItems.push({ id: 'admins', label: 'Admin Management', icon: UserCog });
    menuItems.push({ id: 'calendar', label: 'Calendar', icon: Calendar });
  } else {
    // Regular admins only see the directory
    menuItems.push({ id: 'directory', label: 'Business Directory', icon: Users });
  }

  return (
    <div className="w-64 bg-white shadow-lg border-r border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          {/* <div className="p-2 bg-blue-100 rounded-lg">
            <Building2 className="h-6 w-6 text-blue-600" />
          </div> */}
          <div>
            {/* <h1 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
              <span>Visiting Link</span>
              <ExternalLink className="h-6 w-6 text-blue-600 mb-[2px]" />
            </h1> */}
            <img src="/visitingLink-logo.png" alt="Logo" className="h-10" />
            {/* <p className="text-sm text-gray-500">{userRole}</p> */}
            <p className="text-sm text-gray-700 mt-1">Welcome, {authData.user?.username}</p>
          </div>
        </div>
      </div>

      <nav className="mt-6 px-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => setCurrentPage(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg transition-all duration-200 ${
                    isActive 
                      ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600' 
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <Icon className={`h-5 w-5 ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />
                  <span className="font-medium text-[15px]">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="absolute bottom-0 w-64 p-4 border-t border-gray-200">
        <button
          onClick={onLogout}
          className="w-full flex items-center space-x-3 px-3 py-3 text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
        >
          <LogOut className="h-5 w-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;