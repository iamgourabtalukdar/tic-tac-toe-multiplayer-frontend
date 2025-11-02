import { useRef, useState } from "react";
import { Link, NavLink, useOutletContext } from "react-router-dom";
import {
  FaGamepad,
  FaUser,
  FaTrophy,
  FaCog,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { MdSettings } from "react-icons/md";
import { BiHelpCircle, BiLogOut, BiRocket } from "react-icons/bi";

const capitalize = (s) => {
  if (typeof s !== "string") return "";
  return s.charAt(0).toUpperCase() + s.slice(1);
};
const menuItems = [
  { icon: <MdSettings size={18} />, text: "Profile Settings" },
  { icon: <BiHelpCircle size={18} />, text: "Help Center" },
  { icon: <BiRocket size={18} />, text: "Upgrade Plan" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useOutletContext() || {
    user: { picture: null, name: "Guest", email: "" },
  };

  const dropdownRef = useRef(null);

  return (
    <nav className="bg-opacity-30 border-opacity-10 relative border-b border-white bg-black backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="group flex items-center space-x-2">
            <div className="rounded-lg bg-linear-to-r from-cyan-400 to-blue-500 p-2 transition-transform duration-300 group-hover:scale-110">
              <FaGamepad className="text-2xl text-white" />
            </div>
            <span className="hidden text-2xl font-bold text-white sm:block">
              TicTacToe<span className="text-cyan-400">Pro</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center space-x-8 md:flex">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "font-semibold text-cyan-400 transition-colors duration-300"
                  : "text-white transition-colors duration-300 hover:text-cyan-400"
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/offline"
              className={({ isActive }) =>
                isActive
                  ? "font-semibold text-cyan-400 transition-colors duration-300"
                  : "text-white transition-colors duration-300 hover:text-cyan-400"
              }
            >
              Offline Mode
            </NavLink>
            <NavLink
              to="/online"
              className={({ isActive }) =>
                isActive
                  ? "font-semibold text-cyan-400 transition-colors duration-300"
                  : "text-white transition-colors duration-300 hover:text-cyan-400"
              }
            >
              Online Mode
            </NavLink>
          </div>

          <div className="relative hidden" ref={dropdownRef}>
            <button
              className="flex h-8 w-8 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-blue-500 text-white"
              onClick={() => setIsOpen((prev) => !prev)}
            >
              {user.picture ? (
                <img src={user.picture} alt="profile" />
              ) : (
                <span className="">{capitalize(user.name?.charAt(0))}</span>
              )}
            </button>

            {isOpen && (
              <div className="ring-opacity-5 absolute right-0 z-50 mt-2 origin-top-right overflow-hidden rounded-md bg-white shadow-lg ring-1 ring-black transition-all duration-300 focus:outline-none dark:bg-gray-800">
                {/* Profile Header */}
                <div className="flex items-center gap-3 border-b border-gray-200 px-4 py-3 dark:border-gray-700">
                  <div>
                    {user.picture ? (
                      <img
                        src={user.picture}
                        alt="Profile"
                        className="h-10 w-10 rounded-full"
                      />
                    ) : (
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-white">
                        {capitalize(user.name?.charAt(0))}
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800 dark:text-white">
                      {capitalize(user.name)}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {user.email}
                    </p>
                  </div>
                  <div>
                    <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-600 dark:bg-blue-900 dark:text-blue-300">
                      PRO
                    </span>
                  </div>
                </div>

                {/* Menu Items */}
                <div className="py-2">
                  {menuItems.map((item, index) => (
                    <a
                      key={index}
                      href="#"
                      className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                    >
                      {item.icon}
                      <span>{item.text}</span>
                    </a>
                  ))}

                  {/* Theme Toggle */}
                  {/* <button
                    onClick={() =>
                      setTheme(theme === "light" ? "dark" : "light")
                    }
                    className="flex w-full cursor-pointer items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                  >
                    {theme === "light" ? (
                      <>
                        <BsSun size={18} />
                        <span>Light Mode</span>
                      </>
                    ) : (
                      <>
                        <BsMoon size={18} />
                        <span>Dark Mode</span>
                      </>
                    )}
                  </button> */}
                </div>

                {/* Sign Out */}
                <div className="border-t border-gray-200 dark:border-gray-700">
                  <button
                    className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-gray-100 dark:hover:bg-gray-700"
                    onClick={async () => {
                      await logoutHandler();
                      googleLogout();
                      navigate("/login");
                    }}
                  >
                    <BiLogOut size={18} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User Profile & Actions */}
          <div className="hidden items-center space-x-4 md:flex">
            <button className="text-white transition-colors duration-300 hover:text-cyan-400">
              <FaTrophy className="text-xl" />
            </button>
            <button className="text-white transition-colors duration-300 hover:text-cyan-400">
              <FaCog className="text-xl" />
            </button>
            <div className="group relative">
              <button className="flex items-center space-x-2 rounded-full bg-linear-to-r from-cyan-500 to-blue-500 px-4 py-2 transition-all duration-300 hover:from-cyan-600 hover:to-blue-600">
                <FaUser className="text-white" />
                <span className="font-medium text-white">Guest</span>
              </button>
              <div className="absolute right-0 mt-2 w-48 rounded-md bg-white py-2 opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100">
                <Link
                  to="#"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Profile
                </Link>
                <Link
                  to="#"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Settings
                </Link>
                <Link
                  to="#"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Logout
                </Link>
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-2xl text-white md:hidden"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="bg-opacity-50 border-opacity-10 border-t border-white bg-black backdrop-blur-lg md:hidden">
          <div className="space-y-3 px-4 pt-2 pb-4">
            <Link
              to="/"
              className={`block py-2 text-white transition-colors duration-300 hover:text-cyan-400 ${
                isActive("/") ? "font-semibold text-cyan-400" : ""
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/offline"
              className={`block py-2 text-white transition-colors duration-300 hover:text-cyan-400 ${
                isActive("/offline") ? "font-semibold text-cyan-400" : ""
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Offline Mode
            </Link>
            <Link
              to="/online"
              className={`block py-2 text-white transition-colors duration-300 hover:text-cyan-400 ${
                isActive("/online") ? "font-semibold text-cyan-400" : ""
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              Online Mode
            </Link>
            <div className="border-opacity-10 flex items-center justify-between border-t border-white pt-4">
              <button className="rounded-full bg-linear-to-r from-cyan-500 to-blue-500 px-4 py-2 font-medium text-white">
                Guest Profile
              </button>
              <div className="flex space-x-4">
                <button className="text-white">
                  <FaTrophy className="text-xl" />
                </button>
                <button className="text-white">
                  <FaCog className="text-xl" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
