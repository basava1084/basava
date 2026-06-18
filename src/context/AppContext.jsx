import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  SERVICES, 
  CAREGIVERS, 
  TESTIMONIALS, 
  FAQS, 
  MOCK_PATIENTS, 
  MOCK_BOOKINGS, 
  MOCK_NOTIFICATIONS,
  MOCK_COMPLAINTS
} from '../data/mockData';

const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  // Session State
  // Can be 'user', 'caregiver', 'admin', or null
  const [currentUserRole, setCurrentUserRole] = useState('user'); 
  const [currentUser, setCurrentUser] = useState({
    name: "Amanda Sterling",
    email: "amanda.sterling@example.com",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150",
    phone: "+1 (555) 432-1200",
    role: "user"
  });

  // Global Mock Database States
  const [services, setServices] = useState(SERVICES);
  const [caregivers, setCaregivers] = useState(CAREGIVERS);
  const [patients, setPatients] = useState(MOCK_PATIENTS);
  const [bookings, setBookings] = useState(MOCK_BOOKINGS);
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const [complaints, setComplaints] = useState(MOCK_COMPLAINTS);
  
  // Custom switch role helper
  const loginAs = (role) => {
    setCurrentUserRole(role);
    if (role === 'user') {
      setCurrentUser({
        name: "Amanda Sterling",
        email: "amanda.sterling@example.com",
        avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150",
        phone: "+1 (555) 432-1200",
        role: "user"
      });
    } else if (role === 'caregiver') {
      setCurrentUser({
        id: "cg-1",
        name: "Dr. Sarah Jenkins, PT",
        email: "sarah.jenkins@care24.com",
        avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=250",
        phone: "+1 (555) 321-4567",
        role: "caregiver",
        title: "Senior Physiotherapist",
        earnings: 1240,
        completedJobs: 46
      });
    } else if (role === 'admin') {
      setCurrentUser({
        name: "Director Chief Admin",
        email: "admin@care24.com",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150",
        phone: "+1 (555) 100-2400",
        role: "admin"
      });
    } else {
      setCurrentUser(null);
    }
  };

  const logout = () => {
    setCurrentUserRole(null);
    setCurrentUser(null);
  };

  // Patients Management
  const addPatient = (patient) => {
    const newPatient = {
      ...patient,
      id: `p-${patients.length + 1}`
    };
    setPatients([...patients, newPatient]);
    addNotification({
      title: "Patient Added",
      message: `A new senior profile for ${patient.name} has been added.`,
      role: "user"
    });
  };

  const editPatient = (id, updatedPatient) => {
    setPatients(patients.map(p => p.id === id ? { ...p, ...updatedPatient } : p));
  };

  const deletePatient = (id) => {
    setPatients(patients.filter(p => p.id !== id));
  };

  // Bookings Management
  const addBooking = (bookingData) => {
    const assignedCaregiver = caregivers.find(c => c.id === bookingData.caregiverId) || caregivers[0];
    const newBooking = {
      id: `bk-${bookings.length + 1}`,
      patientName: bookingData.patientName,
      serviceId: bookingData.serviceId,
      serviceTitle: bookingData.serviceTitle,
      caregiverId: bookingData.caregiverId,
      caregiverName: assignedCaregiver.name,
      caregiverAvatar: assignedCaregiver.avatar,
      date: bookingData.date,
      timeSlot: bookingData.timeSlot,
      durationHours: Number(bookingData.durationHours || 2),
      totalPrice: Number(bookingData.totalPrice || 100),
      status: "Upcoming",
      paymentStatus: "Paid",
      careNotes: []
    };

    setBookings([newBooking, ...bookings]);

    // Send notifications to both roles
    addNotification({
      title: "Booking Requested",
      message: `Your booking for ${bookingData.patientName} with ${assignedCaregiver.name} was successfully submitted and paid.`,
      role: "user"
    });

    addNotification({
      title: "New Booking Assigned",
      message: `New shift request from ${bookingData.patientName} on ${bookingData.date} is available in your active jobs.`,
      role: "caregiver"
    });

    addNotification({
      title: "New Booking Created",
      message: `Platform Booking bk-${bookings.length + 1} generated: $${bookingData.totalPrice}.`,
      role: "admin"
    });
  };

  const updateBookingStatus = (id, newStatus) => {
    setBookings(bookings.map(b => {
      if (b.id === id) {
        // Send notifications upon change
        addNotification({
          title: `Booking Status Update`,
          message: `Booking #${b.id} has been marked as '${newStatus}'.`,
          role: "user"
        });
        addNotification({
          title: `Job Status Update`,
          message: `Job #${b.id} updated to '${newStatus}' successfully.`,
          role: "caregiver"
        });
        return { ...b, status: newStatus };
      }
      return b;
    }));
  };

  // Daily Care Notes from Caregiver
  const addCareNote = (bookingId, noteText) => {
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setBookings(bookings.map(b => {
      if (b.id === bookingId) {
        const updatedNotes = [
          ...b.careNotes,
          { timestamp: timeNow, author: currentUser?.name || "Caregiver", note: noteText }
        ];

        addNotification({
          title: "Care Note Added",
          message: `A daily clinical care log was added by ${currentUser?.name} for ${b.patientName}.`,
          role: "user"
        });

        return { ...b, careNotes: updatedNotes };
      }
      return b;
    }));
  };

  // Caregiver Verification (Admin Action)
  const verifyCaregiver = (id) => {
    setCaregivers(caregivers.map(c => {
      if (c.id === id) {
        addNotification({
          title: "Profile Verified",
          message: `Congratulations! Your professional credentials have been approved by the Admin Board. You are now live.`,
          role: "caregiver"
        });
        return { ...c, verified: true, status: "Active" };
      }
      return c;
    }));
  };

  // Support & Complaints System
  const addComplaint = (subject, details, bookingId = "General") => {
    const newComplaint = {
      id: `c-${complaints.length + 1}`,
      bookingId,
      userName: currentUser?.name || "Amanda Sterling",
      caregiverName: "Assigned Caregiver",
      subject,
      details,
      status: "Open",
      date: new Date().toISOString().split('T')[0]
    };

    setComplaints([newComplaint, ...complaints]);

    addNotification({
      title: "Support Ticket Opened",
      message: `Your query regarding "${subject}" has been successfully logged under ID c-${complaints.length + 1}.`,
      role: "user"
    });

    addNotification({
      title: "New Help Dispute Filed",
      message: `User ${currentUser?.name} submitted dispute ticket c-${complaints.length + 1}.`,
      role: "admin"
    });
  };

  const resolveComplaint = (id) => {
    setComplaints(complaints.map(c => c.id === id ? { ...c, status: "Resolved" } : c));
  };

  // Notification Helper
  const addNotification = ({ title, message, role }) => {
    const newNotif = {
      id: `n-${notifications.length + 99}`,
      title,
      message,
      time: "Just now",
      read: false,
      role
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markAllNotificationsAsRead = (role) => {
    setNotifications(notifications.map(n => n.role === role ? { ...n, read: true } : n));
  };

  return (
    <AppContext.Provider value={{
      currentUserRole,
      currentUser,
      services,
      caregivers,
      patients,
      bookings,
      notifications,
      complaints,
      loginAs,
      logout,
      addPatient,
      editPatient,
      deletePatient,
      addBooking,
      updateBookingStatus,
      addCareNote,
      verifyCaregiver,
      addComplaint,
      resolveComplaint,
      markAllNotificationsAsRead
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
