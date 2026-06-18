import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50/30">
      <Navbar />
      
      {/* Scroll-to-top on route changes can be implemented if wanted, standard page output */}
      <main className="flex-grow animate-fade-in-up">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
