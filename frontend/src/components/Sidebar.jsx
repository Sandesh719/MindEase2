"use client";
import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation, Outlet } from "react-router-dom";
import {
  IconBrandTabler,
  IconSettings,
  IconUserBolt,
  IconHeartbeat,
  IconCalendar,
  IconUsers,
  IconBooks,
  IconChartLine,
  IconFirstAidKit,
  IconLogout,
  IconX,
  IconMenu2,
  IconSparkles,
  IconArrowUp,
  IconArrowDown
} from "@tabler/icons-react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";

// ✅ Local cn function only
function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

// Sidebar component
export function Sidebar({ open, setOpen, children }) {
  const sidebarRef = useRef(null);
  const contentRef = useRef(null);
  const hoverTimeoutRef = useRef(null);
  const scrollTimeoutRef = useRef(null);
  const [showScrollIndicators, setShowScrollIndicators] = useState(false);
  const [canScrollUp, setCanScrollUp] = useState(false);
  const [canScrollDown, setCanScrollDown] = useState(false);

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    setOpen(true);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setOpen(false);
    }, 300);
  };

  // Check scroll position and show/hide indicators
  const checkScrollPosition = () => {
    if (contentRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = contentRef.current;
      setCanScrollUp(scrollTop > 0);
      setCanScrollDown(scrollTop < scrollHeight - clientHeight - 5);
      setShowScrollIndicators(scrollHeight > clientHeight);
    }
  };

  // Scroll functions
  const scrollContent = (direction) => {
    if (contentRef.current) {
      const scrollAmount = 100; // Adjust scroll speed as needed
      contentRef.current.scrollBy({
        top: direction === 'down' ? scrollAmount : -scrollAmount,
        behavior: 'smooth'
      });
      
      // Continue scrolling if mouse is still over the indicator
      scrollTimeoutRef.current = setTimeout(() => {
        scrollContent(direction);
      }, 100);
    }
  };

  const stopScrolling = () => {
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }
  };

  // Set up scroll event listener
  useEffect(() => {
    const contentElement = contentRef.current;
    if (contentElement) {
      contentElement.addEventListener('scroll', checkScrollPosition);
      // Initial check
      setTimeout(checkScrollPosition, 100);
      
      return () => {
        contentElement.removeEventListener('scroll', checkScrollPosition);
      };
    }
  }, [open]);

  // Clean up timeouts on unmount
  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="flex h-screen w-full bg-white relative">
      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-40 md:hidden"
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.div
        ref={sidebarRef}
        initial={false}
        animate={{ width: open ? 256 : 80 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className={`fixed md:relative z-40 h-full bg-gradient-to-b from-blue-50 to-indigo-50 border-r border-blue-200 ${
          open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } overflow-hidden sidebar-container`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ willChange: "width, transform" }}
      >
        {/* Animated background elements */}
        <div className="absolute top-10 -left-4 w-24 h-24 bg-blue-200/20 rounded-full pointer-events-none"></div>
        <div className="absolute bottom-20 -right-4 w-20 h-20 bg-indigo-200/20 rounded-full pointer-events-none"></div>
        
        {/* Scroll up indicator */}
        {showScrollIndicators && canScrollUp && (
          <div 
            className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-blue-50 to-transparent flex items-center justify-center cursor-pointer z-20"
            onMouseEnter={() => scrollContent('up')}
            onMouseLeave={stopScrolling}
          >
            <IconArrowUp className="h-4 w-4 text-indigo-600" />
          </div>
        )}
        
        {/* Scroll down indicator */}
        {showScrollIndicators && canScrollDown && (
          <div 
            className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-blue-50 to-transparent flex items-center justify-center cursor-pointer z-20"
            onMouseEnter={() => scrollContent('down')}
            onMouseLeave={stopScrolling}
          >
            <IconArrowDown className="h-4 w-4 text-indigo-600" />
          </div>
        )}
        
        <div 
          ref={contentRef}
          className="flex flex-col p-4 h-full relative z-10 justify-between overflow-y-auto"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <style>{`
            .overflow-y-auto::-webkit-scrollbar {
              display: none;
            }
          `}</style>
          {children}
        </div>
      </motion.div>

      {/* Mobile toggle button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed top-4 left-4 z-50 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow duration-300 md:hidden"
      >
        {open ? <IconX className="h-5 w-5" /> : <IconMenu2 className="h-5 w-5" />}
      </button>

      {/* Main Content */}
      <div className="flex-1 min-w-0 overflow-auto bg-white transition-all duration-300">
        <Outlet />
      </div>
    </div>
  );
}

// SidebarLink component with enhanced animations
export function SidebarLink({ link, open, isActive }) {
  const iconRef = useRef(null);
  
  useEffect(() => {
    if (isActive && iconRef.current) {
      gsap.to(iconRef.current, {
        scale: 1.1,
        duration: 0.3,
        yoyo: true,
        repeat: 1,
        ease: "power1.out"
      });
    }
  }, [isActive]);

  return (
    <Link
      to={link.href}
      className={`relative flex items-center gap-3 p-3 rounded-xl transition-all duration-300 group ${
        isActive 
          ? "bg-white text-indigo-600 font-semibold shadow-md" 
          : "text-indigo-700 hover:bg-white hover:text-indigo-600 hover:shadow-sm"
      }`}
    >
      <div ref={iconRef} className="relative z-10">
        {React.cloneElement(link.icon, {
          className: cn("h-5 w-5 shrink-0", isActive ? "text-indigo-600" : "text-indigo-500 group-hover:text-indigo-600")
        })}
      </div>
      
      <motion.span
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: open ? 1 : 0, x: open ? 0 : -10 }}
        transition={{ duration: 0.18 }}
        className="text-sm font-medium relative z-10"
      >
        {open ? link.label : ""}
      </motion.span>
      
      {/* Hover effect line */}
      <div className={`absolute left-0 bottom-0 h-0.5 bg-indigo-500 transition-all duration-300 ${
        isActive ? "w-full" : "w-0 group-hover:w-full"
      }`}></div>
    </Link>
  );
}

// Logo Components with animations
export const Logo = () => {
  return (
    <div className="relative z-20 flex items-center space-x-2 py-4 pl-1">
      <div className="relative w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-md">
        <span className="text-white text-lg">🧠</span>
      </div>
      <span className="font-bold text-lg bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
        MindEase
      </span>
    </div>
  );
};

export const LogoIcon = () => {
  return (
    <div className="relative z-20 flex items-center justify-center py-4">
      <div className="relative w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-md">
        <span className="text-white text-lg">🧠</span>
      </div>
    </div>
  );
};

// Main Sidebar Component
export function SidebarDemo({ role, id }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Close sidebar when clicking outside on mobile
  useEffect(() => {
    function handleClickOutside(event) {
      if (window.innerWidth < 768 && !event.target.closest('.sidebar-container')) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const studentLinks = [
    { label: "Dashboard", href: `/student/${id}`, icon: <IconBrandTabler className="h-5 w-5 shrink-0" /> },
    { label: "Book Session", href: `/student/${id}/slots`, icon: <IconCalendar className="h-5 w-5 shrink-0" /> },
    { label: "My Sessions", href: `/student/${id}/appointments`, icon: <IconHeartbeat className="h-5 w-5 shrink-0" /> },
    { label: "Peer Support", href: `/student/${id}/peer-support`, icon: <IconUsers className="h-5 w-5 shrink-0" /> },
    { label: "AI Support", href: `/student/${id}/ai-support`, icon: <IconUserBolt className="h-5 w-5 shrink-0" /> },
    { label: "Take Tests", href: `/student/${id}/tests`, icon: <IconUserBolt className="h-5 w-5 shrink-0" /> },
    { label: "My Reports", href: `/student/${id}/reports`, icon: <IconUserBolt className="h-5 w-5 shrink-0" /> },
    { label: "Resources", href: `/${role}/${id}/resources`, icon: <IconBooks className="h-5 w-5 shrink-0" /> },
    //{ label: "Progress", href: `/${role}/${id}/progress`, icon: <IconChartLine className="h-5 w-5 shrink-0" /> },
    { label: "Music Therapy", href: `/${role}/${id}/music`, icon: <IconChartLine className="h-5 w-5 shrink-0" /> }
  ];

  const counsellorLinks = [
    { label: "Dashboard", href: `/counsellor/${id}`, icon: <IconBrandTabler className="h-5 w-5 shrink-0" /> },
    { label: "My Availability", href: `/counsellor/${id}/slots`, icon: <IconCalendar className="h-5 w-5 shrink-0" /> },
    { label: "Appointments", href: `/counsellor/${id}/appointments`, icon: <IconHeartbeat className="h-5 w-5 shrink-0" /> },
    { label: "Student Reports", href: `/counsellor/${id}/students`, icon: <IconUserBolt className="h-5 w-5 shrink-0" /> },
    { label: "Analysis", href: `/counsellor/${id}/analysis`, icon: <IconUserBolt className="h-5 w-5 shrink-0" /> }
  ];

  //const wellnessLinks = [
  //  { label: "Resources", href: `/${role}/${id}/resources`, icon: <IconBooks className="h-5 w-5 shrink-0" /> },
  //  //{ label: "Progress", href: `/${role}/${id}/progress`, icon: <IconChartLine className="h-5 w-5 shrink-0" /> },
  //  { label: "Music Therapy", href: `/${role}/${id}/music`, icon: <IconChartLine className="h-5 w-5 shrink-0" /> }
  //];

  const bottomLinks = [
    //{ label: "Settings", href: "/settings", icon: <IconSettings className="h-5 w-5 shrink-0" /> },
    { label: "Logout", href: "#", icon: <IconLogout className="h-5 w-5 shrink-0" /> }
  ];

  const links = role === "student" ? studentLinks : counsellorLinks;

  return (
    <Sidebar open={open} setOpen={setOpen}>
      <div className="flex flex-col">
        {open ? <Logo /> : <LogoIcon />}

        {/* Quick Actions */}
        <div className="mb-6 space-y-2 mt-4">
          <button className="w-full bg-red-500 text-white py-2 px-3 rounded-xl text-sm hover:bg-red-600 transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg">
            <IconFirstAidKit className="h-4 w-4" />
            {open && <span>Emergency Help</span>}
          </button>
          <Link 
            to={`/${role}/${id}/ai-support`}
            className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 text-white py-2 px-3 rounded-xl text-sm hover:from-teal-600 hover:to-cyan-700 transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
          >
            <IconUserBolt className="h-4 w-4" />
            {open && <span>AI Support</span>}
          </Link>
        </div>

        {/* Navigation Links */}
        <div className="mt-4 flex flex-col gap-2">
          <h3 className={`text-xs font-semibold text-indigo-600 uppercase tracking-wide mb-2 pl-1 ${open ? "" : "hidden"}`}>
            DASHBOARD
          </h3>
          {links.map((link, idx) => (
            <SidebarLink 
              key={idx} 
              link={link} 
              open={open} 
              isActive={location.pathname === link.href}
            />
          ))}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col gap-2 mt-auto">
        {bottomLinks.map((link, idx) => (
          <SidebarLink 
            key={idx} 
            link={link} 
            open={open} 
            isActive={location.pathname === link.href}
          />
        ))}
      </div>
    </Sidebar>
  );
}

// Default export
export default function AppSidebar({ role, id }) {
  return <SidebarDemo role={role} id={id} />;
}