import { useNavigate, useLocation } from "react-router-dom";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { IoMdMenu, IoMdClose } from "react-icons/io";
import { MdKeyboardArrowDown, MdOutlineKeyboardArrowUp } from "react-icons/md";
import {
  FaTachometerAlt,
  FaUsers,
  FaGamepad,
  FaUpload,
  FaChartBar,
  FaCog,
  FaSignOutAlt,
  FaDice,
  FaCrown
} from "react-icons/fa";

const Sidebar = ({ isSidebarOpen, toggleSidebar }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [MenuItem, setMenuItem] = useState("");
  const [gameManagementDropdownOpen, setGameManagementDropdownOpen] = useState(false);
  const shouldOpenDropdownRef = React.useRef(false);

  const gotodashboard = () => {
    navigate("/dashboard");
  };

  const gotoplayers = () => {
    navigate("/players");
  };

  const gotogamehistory = () => {
    navigate("/game-history");
  };

  const gotouploads = () => {
    navigate("/uploads");
  };

  const gotoboard = () => {
    navigate("/board");
  };

  const gotoreports = () => {
    navigate("/reports");
  };

  const gotosettings = () => {
    navigate("/settings");
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.clear();
    toast.success("Logout Success...");
    navigate("/");
  };

  useEffect(() => {
    const pathname = location.pathname;
    if (pathname === "/dashboard") {
      setMenuItem("dashboard");
    } else if (pathname === "/players") {
      setMenuItem("players");
    } else if (pathname === "/uploads") {
      setMenuItem("uploads");
    } else if (pathname === "/board") {
      setMenuItem("board");
    } else if (pathname === "/reports") {
      setMenuItem("reports");
    } else if (pathname === "/settings") {
      setMenuItem("settings");
    } else if (
      pathname === "/game-history" ||
      pathname.startsWith("/game-management")
    ) {
      setMenuItem("game-management");
      if (shouldOpenDropdownRef.current) {
        setGameManagementDropdownOpen(true);
        shouldOpenDropdownRef.current = false;
      }
    } else {
      setMenuItem("");
    }
  }, [location.pathname]);

  return (
    <>
      <aside
        className={`fixed top-0 left-0 z-1 w-80 h-screen pt-2 transition-transform transform -translate-x-full bg-gradient-to-b from-sky-400 via-indigo-400 to-purple-400 text-white border-r border-slate-200 sm:translate-x-0 ${isSidebarOpen ? "translate-x-0 z-[40]" : ""}`}
        aria-label="Sidebar"
      >
        {/* Header with Logo and Close Button */}
        <div className="flex justify-between items-center px-6 py-4">
          <div className="flex items-center space-x-3">
            <FaDice className="text-3xl text-white" />
            <div>
              <h1 className="text-xl font-bold text-white">LUDO</h1>
              <p className="text-xs text-sky-200">Admin Panel</p>
            </div>
          </div>
          <button
            onClick={toggleSidebar}
            className="text-white lg:hidden focus:outline-none hover:bg-white/10 rounded-lg p-2 transition-colors"
          >
            <IoMdClose className="text-2xl" />
          </button>
        </div>

        {/* Navigation Menu */}
        <div className="h-full px-4 pb-4 overflow-y-auto">
          <ul className="space-y-2 font-medium">
            {/* Dashboard */}
            <li>
              <div
                className={`flex items-center cursor-pointer space-x-3 rounded-xl py-3 px-4 text-white transition-all duration-200 hover:bg-white/10 ${MenuItem === "dashboard" ? "bg-white/20 shadow-lg" : ""}`}
                onClick={gotodashboard}
              >
                <FaTachometerAlt className="text-xl" />
                <span className="font-semibold">Dashboard</span>
              </div>
            </li>

            {/* Players */}
            <li>
              <div
                className={`flex items-center cursor-pointer space-x-3 rounded-xl py-3 px-4 text-white transition-all duration-200 hover:bg-white/10 ${MenuItem === "players" ? "bg-white/20 shadow-lg" : ""}`}
                onClick={gotoplayers}
              >
                <FaUsers className="text-xl" />
                <span className="font-semibold">Players</span>
              </div>
            </li>

            {/* Game Management Dropdown */}
            <li className={`relative ${MenuItem === "game-management" ? "bg-white/20 rounded-xl shadow-lg" : ""}`}>
              <div
                className="flex items-center justify-between cursor-pointer space-x-3 rounded-xl py-3 px-4 text-white transition-all duration-200 hover:bg-white/10"
                onClick={() => setGameManagementDropdownOpen(!gameManagementDropdownOpen)}
              >
                <div className="flex items-center space-x-3">
                  <FaGamepad className="text-xl" />
                  <span className="font-semibold">Management</span>
                </div>
                <div className="transition-transform duration-200">
                  {gameManagementDropdownOpen ? (
                    <MdOutlineKeyboardArrowUp size={20} />
                  ) : (
                    <MdKeyboardArrowDown size={20} />
                  )}
                </div>
              </div>

              {/* Dropdown Menu */}
              <ul
                className={`ml-6 mr-4 rounded-lg shadow-lg transition-all duration-300 overflow-hidden bg-white/10 backdrop-blur-sm ${gameManagementDropdownOpen ? "max-h-32 opacity-100 mt-2" : "max-h-0 opacity-0"}`}
                style={{ pointerEvents: gameManagementDropdownOpen ? 'auto' : 'none' }}
              >
                <li
                  onClick={gotogamehistory}
                  className="px-4 py-2 text-sm cursor-pointer hover:bg-white/20 rounded-lg transition-colors duration-200 text-white/90 hover:text-white"
                >
                  Game History
                </li>
                <li
                  onClick={() => navigate('/game-management/board-setup')}
                  className="px-4 py-2 text-sm cursor-pointer hover:bg-white/20 rounded-lg transition-colors duration-200 text-white/90 hover:text-white"
                >
                  Board Setup
                </li>
              </ul>
            </li>

            {/* Uploads */}
            <li>
              <div
                className={`flex items-center cursor-pointer space-x-3 rounded-xl py-3 px-4 text-white transition-all duration-200 hover:bg-white/10 ${MenuItem === "uploads" ? "bg-white/20 shadow-lg" : ""}`}
                onClick={gotouploads}
              >
                <FaUpload className="text-xl" />
                <span className="font-semibold">Uploads</span>
              </div>
            </li>

            {/* Reports */}
            <li>
              <div
                className={`flex items-center cursor-pointer space-x-3 rounded-xl py-3 px-4 text-white transition-all duration-200 hover:bg-white/10 ${MenuItem === "reports" ? "bg-white/20 shadow-lg" : ""}`}
                onClick={gotoreports}
              >
                <FaChartBar className="text-xl" />
                <span className="font-semibold">Reports</span>
              </div>
            </li>

            {/* Settings */}
            <li>
              <div
                className={`flex items-center cursor-pointer space-x-3 rounded-xl py-3 px-4 text-white transition-all duration-200 hover:bg-white/10 ${MenuItem === "settings" ? "bg-white/20 shadow-lg" : ""}`}
                onClick={gotosettings}
              >
                <FaCog className="text-xl" />
                <span className="font-semibold">Settings</span>
              </div>
            </li>

            {/* Spacer */}
            <li className="pt-8">
              <div className="border-t border-white/20"></div>
            </li>

            {/* Logout */}
            <li>
              <div
                className="flex items-center cursor-pointer space-x-3 rounded-xl py-3 px-4 text-white transition-all duration-200 hover:bg-red-500/20 hover:text-red-300"
                onClick={logout}
              >
                <FaSignOutAlt className="text-xl" />
                <span className="font-semibold">Logout</span>
              </div>
            </li>
          </ul>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
