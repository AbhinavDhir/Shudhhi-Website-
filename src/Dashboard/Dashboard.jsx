import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, BarChart3, AlertTriangle, LogOut } from 'lucide-react'; // icons
import ProfilePage from './ProfilePage';
import SuccessReports from './SuccessReports';
import ErrorReports from './ErrorReports';

function Dashboard() {
  const [activePage, setActivePage] = useState('profile');

  // Content renderer
  const renderContent = () => {
    switch (activePage) {
      case 'profile':
        return <ProfilePage />;
      case 'success':
        return <SuccessReports />;
      case 'errors':
        return <ErrorReports />;
      default:
        return (
          <>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Welcome</h2>
            <p className="text-gray-600">
              Select an option from the sidebar to view content.
            </p>
          </>
        );
    }
  };

  // Sidebar items
  const menuItems = [
    { key: 'profile', label: 'Profile Page', icon: <User className="w-5 h-5 mr-3" /> },
    { key: 'success', label: 'Success Reports', icon: <BarChart3 className="w-5 h-5 mr-3" /> },
    { key: 'errors', label: 'Error Reports', icon: <AlertTriangle className="w-5 h-5 mr-3" /> },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-gray-900 to-gray-700 flex flex-col shadow-lg">
        {/* Title */}
        <div className="text-2xl font-extrabold text-white text-center py-6 border-b border-gray-400">
          Dashboard
        </div>

        {/* Menu */}
        <nav className="flex flex-col mt-4 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.key}
              onClick={() => setActivePage(item.key)}
              className={`relative px-6 py-3 text-left transition flex items-center group
                ${
                  activePage === item.key
                    ? 'bg-gray-700 text-blue-400 font-semibold'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
            >
              {/* Left accent bar */}
              {activePage === item.key && (
                <span className="absolute left-0 top-0 h-full w-1 bg-blue-500 rounded-r"></span>
              )}
              {/* Icon */}
              <span className="flex items-center">
                {item.icon}
                {item.label}
              </span>
            </button>
          ))}

          <Link to="/login">
            <button
              className="flex items-center px-6 py-3 mt-auto text-left text-gray-300 hover:bg-red-600 hover:text-white transition"
            >
              <LogOut className="w-5 h-5 mr-3" />
              Logout
            </button>
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="bg-white rounded-xl shadow p-6 h-full">{renderContent()}</div>
      </main>
    </div>
  );
}

export default Dashboard;
