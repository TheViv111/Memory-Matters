import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ShieldCheck, LogOut } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import AdminLoginModal from '@/components/admin/AdminLoginModal';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { isAuthenticated, userName, logout, openLoginModal } = useAuth();
  const lastTapRef = useRef<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top whenever the route changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const handleLinkClick = () => {
    setIsOpen(false);
    window.scrollTo(0, 0);
  };

  // Double-click (desktop) and double-tap (mobile) trigger on logo
  const handleLogoDoubleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    openLoginModal();
  };

  const handleLogoTouchEnd = (e: React.TouchEvent) => {
    const now = Date.now();
    if (now - lastTapRef.current < 400) {
      e.preventDefault();
      openLoginModal();
    }
    lastTapRef.current = now;
  };

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Events', path: '/events' },
    { name: 'Resources', path: '/resources' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-lg shadow-lg' : 'bg-white/90 backdrop-blur-sm shadow-md'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Link
              to="/"
              className="flex items-center space-x-3 hover:scale-105 transition-transform duration-200 group flex-shrink-0 select-none"
              onClick={handleLinkClick}
              onDoubleClick={handleLogoDoubleClick}
              onTouchEnd={handleLogoTouchEnd}
              title="Memory Matters (Double-click for Doctor Portal)"
            >
              <div className="w-14 h-14 rounded-full overflow-hidden shadow-lg group-hover:shadow-xl transition-all duration-300 border-2 border-medical-teal/10 flex-shrink-0 flex items-center justify-center bg-white p-0.5">
                <img src="/logo.jpeg" alt="Memory Matters Logo" className="w-full h-full object-contain rounded-full" />
              </div>
              <div className="font-playfair text-xl font-bold text-medical-charcoal whitespace-nowrap">
                Memory Matters
              </div>
            </Link>

            {/* Desktop Navigation - Centered */}
            <div className="hidden lg:flex flex-1 justify-center items-center space-x-3 xl:space-x-6">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`font-inter font-medium transition-all duration-200 relative group px-3 py-2 rounded-lg text-sm xl:text-base ${
                    isActive(item.path)
                      ? 'text-medical-teal bg-medical-teal/10'
                      : 'text-gray-700 hover:text-medical-teal hover:bg-gray-50'
                  }`}
                  onClick={handleLinkClick}
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-medical-teal to-medical-orange transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}
            </div>

            {/* Contact & Admin Status - Right Aligned */}
            <div className="hidden lg:flex items-center space-x-3">
              <a
                href="tel:+918904418172"
                className="flex items-center space-x-2 px-3 py-2 text-medical-deep-blue hover:text-medical-orange transition-colors shrink-0"
              >
                <Phone className="w-4 h-4" />
                <span className="font-inter text-sm font-medium whitespace-nowrap">+91 89044 18172</span>
              </a>

              {isAuthenticated && (
                <div className="flex items-center space-x-2 pl-3 border-l border-gray-200">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-inter font-medium bg-medical-teal/10 text-medical-teal border border-medical-teal/20">
                    <ShieldCheck className="w-3.5 h-3.5 mr-1" />
                    {userName}
                  </span>
                  <button
                    onClick={logout}
                    className="p-1.5 text-gray-400 hover:text-red-600 transition-colors rounded-md hover:bg-red-50"
                    title="Logout Admin"
                    aria-label="Logout"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden ml-auto flex items-center space-x-2">
              {isAuthenticated && (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-inter font-medium bg-medical-teal/10 text-medical-teal">
                  <ShieldCheck className="w-3 h-3 mr-1" />
                  Admin
                </span>
              )}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-700 hover:text-medical-teal focus:outline-none focus:text-medical-teal transition-colors duration-200 p-2 rounded-lg bg-gray-50 hover:bg-gray-100"
                aria-label="Toggle navigation menu"
              >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
              <div className="px-4 py-4 space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`block font-inter font-medium transition-all duration-200 px-3 py-2 rounded-lg ${
                      isActive(item.path)
                        ? 'text-medical-teal bg-medical-teal/10'
                        : 'text-gray-700 hover:text-medical-teal hover:bg-gray-50'
                    }`}
                    onClick={handleLinkClick}
                  >
                    {item.name}
                  </Link>
                ))}

                <div className="pt-3 border-t border-gray-200 space-y-3">
                  <a
                    href="tel:+918904418172"
                    className="flex items-center justify-center space-x-2 px-4 py-3 text-medical-deep-blue"
                  >
                    <Phone className="w-4 h-4" />
                    <span className="font-inter text-sm font-medium">+91 89044 18172</span>
                  </a>

                  {isAuthenticated && (
                    <div className="flex items-center justify-between px-3 py-2 bg-gray-50 rounded-lg">
                      <span className="text-xs font-inter text-gray-600">
                        Logged in as: <strong className="text-medical-teal">{userName}</strong>
                      </span>
                      <button
                        onClick={() => {
                          logout();
                          setIsOpen(false);
                        }}
                        className="text-xs font-inter text-red-600 hover:underline flex items-center space-x-1"
                      >
                        <LogOut className="w-3.5 h-3.5 mr-1" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      <AdminLoginModal />
    </>
  );
};

export default Navigation;
