import React, { useState, useEffect } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import DashboardSidebar from '../components/DashboardSidebar';
import DashboardNavbar from '../components/DashboardNavbar';
import { motion, AnimatePresence } from 'framer-motion';

export default function DashboardLayout() {
  const { currentUserRole } = useApp();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // If no role is active (guest), redirect to public home page
  if (!currentUserRole) {
    return <Navigate to="/" replace />;
  }

  // Handle window resizing to collapse sidebar on small viewports
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setCollapsed(true);
      } else {
        setCollapsed(false);
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize(); // Initial call
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50/50 flex">
      
      {/* Desktop Sidebar spacing */}
      <div className={`hidden md:block shrink-0 transition-all duration-300 ${collapsed ? "w-20" : "w-64"}`} />

      {/* Main Desktop Sidebar */}
      <div className="hidden md:block">
        <DashboardSidebar collapsed={collapsed} toggleCollapse={() => setCollapsed(!collapsed)} />
      </div>

      {/* Mobile Drawer Sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            {/* Dark Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
            />
            {/* Sliding Panel */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="relative w-64 bg-slate-900 flex-shrink-0"
            >
              <DashboardSidebar collapsed={false} toggleCollapse={() => setMobileOpen(false)} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Content Viewport Container */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Navbar */}
        <DashboardNavbar toggleMobileSidebar={() => setMobileOpen(!mobileOpen)} />
        
        {/* Inner Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 animate-fade-in-up">
          <div className="max-w-7xl mx-auto space-y-6">
            <Outlet />
          </div>
        </main>

      </div>

    </div>
  );
}
