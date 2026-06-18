import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import PublicLayout from '../layouts/PublicLayout';
import AuthLayout from '../layouts/AuthLayout';
import DashboardLayout from '../layouts/DashboardLayout';

// Public Pages
import Home from '../pages/public/Home';
import About from '../pages/public/About';
import Services from '../pages/public/Services';
import ServiceDetails from '../pages/public/ServiceDetails';
import CaregiversListing from '../pages/public/CaregiversListing';
import CaregiverDetails from '../pages/public/CaregiverDetails';
import HowItWorks from '../pages/public/HowItWorks';
import Testimonials from '../pages/public/Testimonials';
import Contact from '../pages/public/Contact';
import FAQ from '../pages/public/FAQ';
import LegalPages from '../pages/public/LegalPages';
import NotFound from '../pages/public/NotFound';

// Auth Pages
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import CaregiverAuth from '../pages/auth/CaregiverAuth';
import AdminLogin from '../pages/auth/AdminLogin';
import ForgotPassword from '../pages/auth/ForgotPassword';
import ResetPassword from '../pages/auth/ResetPassword';

// User Dashboard Pages
import UserDashboard from '../pages/user/UserDashboard';
import PatientProfiles from '../pages/user/PatientProfiles';
import BookService from '../pages/user/BookService';
import MyBookings from '../pages/user/MyBookings';
import BookingDetails from '../pages/user/BookingDetails';
import Payments from '../pages/user/Payments';
import SupportCenter from '../pages/user/SupportCenter';
import ProfileSettings from '../pages/user/ProfileSettings';

// Caregiver Dashboard Pages
import CaregiverDashboard from '../pages/caregiver/CaregiverDashboard';
import MyProfile from '../pages/caregiver/MyProfile';
import AvailabilitySchedule from '../pages/caregiver/AvailabilitySchedule';
import ActiveJobs from '../pages/caregiver/ActiveJobs';
import EarningsDashboard from '../pages/caregiver/EarningsDashboard';
import { ServiceRequests, CaregiverSettings } from '../pages/caregiver/SecondaryPages';

// Admin Dashboard Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import VerifyCaregivers from '../pages/admin/VerifyCaregivers';
import ComplaintsDisputes from '../pages/admin/ComplaintsDisputes';
import { ManageUsers, ManageCaregivers, ManageBookings, AdminSettings } from '../pages/admin/SecondaryPages';

export default function AppRoutes() {
  return (
    <Routes>
      
      {/* 1. PUBLIC WEBSITE GROUP */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:id" element={<ServiceDetails />} />
        <Route path="/caregivers" element={<CaregiversListing />} />
        <Route path="/caregivers/:id" element={<CaregiverDetails />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/privacy-policy" element={<LegalPages />} />
        <Route path="/terms-conditions" element={<LegalPages />} />
        <Route path="/404" element={<NotFound />} />
      </Route>

      {/* 2. AUTHENTICATION GROUP */}
      <Route path="/auth" element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="caregiver-auth" element={<CaregiverAuth />} />
        <Route path="admin" element={<AdminLogin />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="reset-password" element={<ResetPassword />} />
        <Route index element={<Navigate to="/auth/login" replace />} />
      </Route>

      {/* 3. USER DASHBOARD GROUP */}
      <Route path="/user" element={<DashboardLayout />}>
        <Route path="dashboard" element={<UserDashboard />} />
        <Route path="patient-profile" element={<PatientProfiles />} />
        <Route path="book-service" element={<BookService />} />
        <Route path="my-bookings" element={<MyBookings />} />
        <Route path="my-bookings/:id" element={<BookingDetails />} />
        <Route path="payments" element={<Payments />} />
        <Route path="support-center" element={<SupportCenter />} />
        <Route path="settings" element={<ProfileSettings />} />
        <Route index element={<Navigate to="/user/dashboard" replace />} />
      </Route>

      {/* 4. CAREGIVER DASHBOARD GROUP */}
      <Route path="/caregiver" element={<DashboardLayout />}>
        <Route path="dashboard" element={<CaregiverDashboard />} />
        <Route path="my-profile" element={<MyProfile />} />
        <Route path="availability" element={<AvailabilitySchedule />} />
        <Route path="requests" element={<ServiceRequests />} />
        <Route path="active-jobs" element={<ActiveJobs />} />
        <Route path="earnings" element={<EarningsDashboard />} />
        <Route path="settings" element={<CaregiverSettings />} />
        <Route index element={<Navigate to="/caregiver/dashboard" replace />} />
      </Route>

      {/* 5. ADMIN DASHBOARD GROUP */}
      <Route path="/admin" element={<DashboardLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<ManageUsers />} />
        <Route path="caregivers" element={<ManageCaregivers />} />
        <Route path="verify-caregivers" element={<VerifyCaregivers />} />
        <Route path="bookings" element={<ManageBookings />} />
        <Route path="complaints" element={<ComplaintsDisputes />} />
        <Route path="settings" element={<AdminSettings />} />
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
      </Route>

      {/* Catch-all 404 redirect */}
      <Route path="*" element={<Navigate to="/404" replace />} />

    </Routes>
  );
}
