import React, { useState, useEffect } from 'react';
import { LogOut, Home, User, Settings, Bell, Search } from 'lucide-react';

// Import all dashboard components (simplified versions for demo)
// import AdminDashboard from './AdminDashboard';
// import TeacherDashboard from './TeacherDashboard';
// import StudentDashboard from './StudentDashboard';
// import ParentDashboard from './ParentDashboard';

const DashboardRouter = () => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Simulate authentication check on component mount
  useEffect(() => {
    const checkAuthentication = async () => {
      try {
        // Simulate API call to verify authentication
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Demo user data - in real app, this would come from your auth system
        const demoUser = {
          id: 1,
          name: 'John Smith',
          email: 'john.smith@school.edu',
          role: 'teacher', // Change to test: 'admin', 'teacher', 'student', 'parent'
          avatar: '👨‍🏫',
          lastLogin: new Date().toISOString(),
          schoolName: 'Lincoln Elementary School'
        };
        
        setUser(demoUser);
      } catch (error) {
        console.error('Authentication failed:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthentication();
  }, []);

  const handleLogout = () => {
    setUser(null);
    console.log('Logging out...');
    // In a real app, clear tokens and redirect to login
  };

  // Role Names
  const getRoleName = (role) => {
    const roleNames = {
      admin: 'Administrator',
      teacher: 'Teacher',
      student: 'Student',
      parent: 'Parent'
    };
    return roleNames[role] || 'User';
  };

  // Role Colors (Return FULL Tailwind class)
  const getRoleColor = (role) => {
    const roleColors = {
      admin: 'bg-red-500',
      teacher: 'bg-green-500',
      student: 'bg-blue-500',
      parent: 'bg-purple-500'
    };
    return roleColors[role] || 'bg-gray-500';
  };

  // Loading screen while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent mb-4 mx-auto"></div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Loading Dashboard...</h2>
          <p className="text-gray-500">Please wait while we prepare your workspace</p>
        </div>
      </div>
    );
  }

  // If not authenticated, show login prompt
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-100 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-2xl shadow-xl">
          <div className="text-6xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Authentication Required</h2>
          <p className="text-gray-600 mb-6">Please log in to access your dashboard</p>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  // Render dashboard based on user role
  const renderDashboard = () => {
    switch (user.role) {
      case 'admin':
        return <AdminDashboardComponent />;
      case 'teacher':
        return <TeacherDashboardComponent />;
      case 'student':
        return <StudentDashboardComponent />;
      case 'parent':
        return <ParentDashboardComponent />;
      default:
        return <DefaultDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Global Navigation Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Left - Logo & School Name */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="text-2xl">🏫</div>
                <div>
                  <h1 className="text-lg font-semibold text-gray-800">{user.schoolName}</h1>
                  <p className="text-xs text-gray-500">School Management System</p>
                </div>
              </div>
            </div>

            {/* Center - Quick Actions */}
            <div className="hidden md:flex items-center gap-2">
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
                <Home className="h-5 w-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
                <Bell className="h-5 w-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
                <Search className="h-5 w-5" />
              </button>
            </div>

            {/* Right - User Profile */}
            <div className="flex items-center gap-4">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-medium text-gray-800">{user.name}</p>
                <p className="text-xs text-gray-500">{getRoleName(user.role)}</p>
              </div>

              <div className="relative">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="text-2xl">{user.avatar}</div>
                  {/* FIXED dynamic class issue */}
                  <div className={`w-3 h-3 rounded-full ${getRoleColor(user.role)}`}></div>
                </button>

                {/* Profile Dropdown */}
                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-sm font-medium text-gray-800">{user.name}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>

                    <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2">
                      <User className="h-4 w-4" />
                      Profile Settings
                    </button>

                    <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2">
                      <Settings className="h-4 w-4" />
                      Account Settings
                    </button>

                    <div className="border-t border-gray-100 mt-2">
                      <button
                        onClick={handleLogout}
                        className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Dashboard Content */}
      <main className="flex-1">
        {renderDashboard()}
      </main>

      {/* Overlay to close profile dropdown */}
      {showProfileMenu && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setShowProfileMenu(false)}
        ></div>
      )}
    </div>
  );
};

////////////////////////////////////////////////////////////////////////////////
// Simplified dashboards for demo purposes
////////////////////////////////////////////////////////////////////////////////

const AdminDashboardComponent = () => (
  <div className="p-6">
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Welcome to the administrative control panel</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Total Students</h3>
          <p className="text-3xl font-bold text-blue-600">847</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Total Teachers</h3>
          <p className="text-3xl font-bold text-green-600">42</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Total Parents</h3>
          <p className="text-3xl font-bold text-purple-600">658</p>
        </div>
      </div>
    </div>
  </div>
);

const TeacherDashboardComponent = () => (
  <div className="p-6">
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Teacher Dashboard</h1>
        <p className="text-gray-600">Manage your classes and students</p>
      </div>
    </div>
  </div>
);

const StudentDashboardComponent = () => (
  <div className="p-6">
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-800 mb-2">Student Dashboard</h1>
      <p className="text-gray-600">View your grades and assignments</p>
    </div>
  </div>
);

const ParentDashboardComponent = () => (
  <div className="p-6">
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-800 mb-2">Parent Dashboard</h1>
      <p className="text-gray-600">Track your child's academic performance</p>
    </div>
  </div>
);

const DefaultDashboard = () => (
  <div className="p-6">
    <div className="max-w-4xl mx-auto text-center">
      <div className="text-6xl mb-4">❓</div>
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Unknown Role</h1>
      <p className="text-gray-600 mb-6">Your account role is not recognized. Please contact the administrator.</p>
      <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
        Contact Support
      </button>
    </div>
  </div>
);

export default DashboardRouter;
