import { useState } from 'react';
import Sidebar from './sidebar/Sidebar';
import { IoMdMenu } from 'react-icons/io';

const Layout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Get admin name from localStorage
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const adminName = user.name || user.adminId || 'Admin';

  return (
    <div className="grid grid-cols-2 absolute max-h-[120vh] w-full">
      {/* Sidebar */}
      <Sidebar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black bg-opacity-50 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Main Content */}
      <div
        className="sm:w-[85vw] w-[92vw] z-1 bg-white absolute sm:left-[210px] left-[10px] h-[100vh] sm:overflow-hidden"
        style={{ borderRadius: "80px" }}
      >
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-slate-200 px-6 py-4 z-10 h-[100px] mb-[-20px]">
          <div className="flex items-center justify-between">
            {/* Mobile menu button */}
            <button
              onClick={toggleSidebar}
              className="lg:hidden text-slate-600 hover:text-slate-800 focus:outline-none"
            >
              <IoMdMenu className="text-2xl" />
            </button>

            {/* Header content */}
            <div className="flex-1 lg:ml-0">
              <h1 className="text-2xl font-bold text-slate-800">Reports</h1>
            </div>

            {/* User info or actions can go here */}
            <div className="flex items-center space-x-4">
              <div className="text-sm text-slate-600">
                Welcome, <span className="font-semibold text-slate-900">{adminName}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="w-full h-auto sm:mt-[0px] mt-[40px]">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
