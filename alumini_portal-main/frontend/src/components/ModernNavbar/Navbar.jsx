import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu } from 'lucide-react';
import logo from '../../assets/logo.png';

// Import components
import NavDropdown from './NavDropdown';
import SearchBox from './SearchBox';
import NotificationBell from './NotificationBell';
import ProfileMenu from './ProfileMenu';
import MobileMenu from './MobileMenu';

import useAuthStore from '../../store/AuthStore.js';
import { isLoginSuccessful } from '../../auth/checkAuth.js';

const navigationConfig = [
  {
    label: "About",
    dropdown: [
      { label: "Director's Message", path: "#" },
      { label: "Vision & Mission", path: "#" },
      { label: "Alumni Office", path: "#" },
      { label: "Advisory Board", path: "#" },
      { label: "Alumni Association Committee", path: "#" }
    ]
  },
  {
    label: "Community",
    dropdown: [
      { label: "Alumni Directory", path: "#" },
      { label: "Members", path: "/members" },
      { label: "Digital Yearbook", path: "#" },
      { label: "Alumni Chapters", path: "#" }
    ]
  },
  {
    label: "Events",
    dropdown: [
      { label: "Upcoming Events", path: "#" },
      { label: "Gallery", path: "#" },
      { label: "Newsroom", path: "#" }
    ]
  },
  {
    label: "Opportunities",
    dropdown: [
      { label: "Jobs", path: "#" },
      { label: "Mentorship", path: "#" },
      { label: "Success Stories", path: "#" },
      { label: "Startup Showcase", path: "#" }
    ]
  },
  {
    label: "Resources",
    dropdown: [
      { label: "Alumni Policy", path: "/policy" },
      { label: "FAQs", path: "#" },
      { label: "Contact Us", path: "#" }
    ]
  }
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const navigate = useNavigate();
  
  // Auth state
  const { logout, user } = useAuthStore();
  const isLoggedIn = isLoginSuccessful();
  const userName = user?.name || "Alumni User";

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > 100 && latest > previous) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    
    if (latest > 20) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  });

  const handleLogout = async () => {
    try {
      const response = await fetch('http://localhost:4000/api/auth/logout', {
        method: 'GET',
        credentials: 'include'
      });
      if (!response.ok) throw new Error('Failed to logout');
      logout();
      navigate('/login');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <motion.header
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled 
            ? "bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] py-2 border-b border-white/20 rounded-b-2xl mx-auto max-w-7xl mt-2" 
            : "bg-white/95 backdrop-blur-md py-4"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* LEFT SIDE: Logo */}
            <div className="flex items-center shrink-0">
              <Link to="/" className="flex items-center gap-3 group">
                <img src={logo} alt="SRMAP Logo" className="h-10 sm:h-12 w-auto object-contain transition-transform group-hover:scale-105" />
                <div className="hidden sm:flex flex-col">
                  <span className="text-srm-blue font-bold text-lg leading-tight tracking-tight">SRM AP</span>
                  <span className="text-srm-gold font-semibold text-sm leading-tight">Alumni Network</span>
                </div>
              </Link>
            </div>

            {/* CENTER MENU: Desktop */}
            <nav className="hidden lg:flex items-center justify-center flex-1 mx-8 space-x-1">
              <Link to="/" className="relative text-[18px] font-medium tracking-[0.2px] text-gray-800 hover:text-srm-blue transition-colors px-4 py-2 group">
                Home
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-srm-blue transition-all duration-300 group-hover:w-full"></span>
              </Link>
              
              {navigationConfig.map((item, index) => (
                <NavDropdown key={index} title={item.label} items={item.dropdown} />
              ))}
            </nav>

            {/* RIGHT SIDE: Utilities */}
            <div className="flex items-center gap-2 sm:gap-4 shrink-0">
              <div className="hidden md:block">
                <SearchBox />
              </div>
              
              <div className="hidden sm:block">
                <NotificationBell />
              </div>

              {isLoggedIn ? (
                <div className="hidden sm:block">
                  <ProfileMenu userName={userName} onLogout={handleLogout} />
                </div>
              ) : (
                <Link to="/login" className="hidden sm:flex px-6 py-2 bg-srm-blue text-white rounded-full font-semibold hover:bg-blue-800 transition-all hover:shadow-[0_0_15px_rgba(30,58,138,0.4)]">
                  Login
                </Link>
              )}

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-full transition-colors"
              >
                <Menu size={24} />
              </button>
            </div>

          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Drawer */}
      <MobileMenu 
        isOpen={mobileMenuOpen} 
        onClose={() => setMobileMenuOpen(false)} 
        navigation={navigationConfig}
        onLogout={handleLogout}
        isLoggedIn={isLoggedIn}
        userName={userName}
      />
    </>
  );
};

export default Navbar;
