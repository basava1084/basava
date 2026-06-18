// Rich static/dummy database for Care24 platform

export const SERVICES = [
  {
    id: "nursing-care",
    title: "Nursing Care",
    shortDesc: "Professional post-operative, medical injection, and clinical support at home.",
    longDesc: "Our licensed registered nurses provide professional clinical care in the comfort of your home. This includes medication management, IV therapy, wound care, post-surgical rehabilitation support, and vital signs monitoring. Perfect for seniors recovering from surgeries or managing chronic clinical conditions.",
    icon: "Activity",
    category: "Clinical Care",
    pricePerHour: 45,
    benefits: [
      "Wound care and surgical dressing management",
      "IV therapy, injections, and blood draws",
      "Catheter and feeding tube maintenance",
      "Medication setups and dosage supervision",
      "24/7 coordination with primary physicians"
    ],
    inclusions: "Registered Nurse (RN or LPN), standard medical consumables kits, regular physician reports.",
    exclusions: "Advanced surgical equipment, expensive long-term life-support ventilators, high-risk medication purchase."
  },
  {
    id: "elderly-assistance",
    title: "Elderly Assistance",
    shortDesc: "Compassionate support for daily living activities, mobility, and bathing.",
    longDesc: "Dignified and respectful support for seniors who need assistance with activities of daily living (ADLs). Our trained attendants assist with bathing, grooming, dressing, toileting, transfers, and feeding, ensuring a safe and comfortable environment at home.",
    icon: "Heart",
    category: "General Care",
    pricePerHour: 28,
    benefits: [
      "Assistance with bathing, dressing, and personal hygiene",
      "Safe transfer assistance (bed to wheelchair, etc.)",
      "Incontinence and toileting support",
      "Nutritious meal preparation and feeding support",
      "Light housekeeping and laundry for the senior"
    ],
    inclusions: "Trained geriatric attendant, basic care logging, routine exercise assistance.",
    exclusions: "Clinical injections, complex medical therapies, heavy-duty house maintenance or construction."
  },
  {
    id: "physiotherapy",
    title: "Physiotherapy",
    shortDesc: "In-home physical rehabilitation for mobility, stroke, and joint recovery.",
    longDesc: "Expert physical therapy designed to restore movement, improve strength, and reduce pain. Our certified physiotherapists design customized home-rehab programs for stroke recovery, joint replacements, arthritic pain, neurological conditions, and geriatric balance training.",
    icon: "TrendingUp",
    category: "Rehabilitation",
    pricePerHour: 55,
    benefits: [
      "Orthopedic rehab (post knee/hip replacement)",
      "Stroke and neurological motor recovery",
      "Pain management via safe modalities and manual therapy",
      "Gait and posture correction, balance improvement",
      "Comprehensive fall-prevention assessments"
    ],
    inclusions: "Licensed Physiotherapist (PT), portability rehab bands/weights, structured recovery reporting.",
    exclusions: "In-clinic hydrotherapy machinery, intensive chiropractic spinal adjustments."
  },
  {
    id: "post-hospital-care",
    title: "Post-Hospital Care",
    shortDesc: "Dedicated care transitions to prevent readmission and foster recovery.",
    longDesc: "The first few weeks after hospital discharge are critical. Our specialized care transition team ensures seamless recovery. We assist with discharge order compliance, medication reconciliation, symptom tracking, vital checks, and follow-up clinical visits coordination.",
    icon: "Clock",
    category: "Clinical Care",
    pricePerHour: 40,
    benefits: [
      "Strict compliance check of hospital discharge summaries",
      "Advanced medication reconciliation to prevent errors",
      "Vital signs logging and red-flag symptom warnings",
      "Transportation and scheduling for follow-up consults",
      "Nutritional adjustments recommended by hospital dietitians"
    ],
    inclusions: "Integrated Nurse Attendant, daily recovery checkoffs, emergency clinical hotline.",
    exclusions: "Hospital ambulance transportation, clinical emergency room procedures."
  },
  {
    id: "companion-care",
    title: "Companion Care",
    shortDesc: "Mental engagement, conversation, walks, and emotional wellness.",
    longDesc: "Combat senior isolation and support mental well-being with our companion care specialists. Companions engage seniors in friendly conversations, share hobbies, read, solve puzzles, assist with grocery shopping, accompany them on light walks, and manage doctor appointments.",
    icon: "Users",
    category: "General Care",
    pricePerHour: 25,
    benefits: [
      "Warm companion and active listening",
      "Assistance with reading, mental puzzles, and hobbies",
      "Accompanying seniors to social events or park walks",
      "Assisting with grocery shopping, pharmacy trips",
      "Daily medication reminders and scheduling"
    ],
    inclusions: "Trained companion carer, basic safety supervision, emotional support diaries.",
    exclusions: "Physical clinical transfers, administering medical injections, deep housekeeping."
  },
  {
    id: "home-checkup",
    title: "Home Checkup",
    shortDesc: "Routine clinical evaluations, vitals logging, and safety audits.",
    longDesc: "Perfect for families living away from their elderly loved ones. Our clinical inspectors perform weekly or bi-weekly home visits to audit senior health status, check vitals (blood sugar, ECG/heart rate, oxygen, blood pressure), audit home safety hazards, and deliver detail reports.",
    icon: "ShieldAlert",
    category: "Preventative",
    pricePerHour: 35,
    benefits: [
      "Complete vitals screen (BP, Blood Glucose, SpO2)",
      "Environmental fall-hazard safety checklist audit",
      "Medication inventory check and restocking alert",
      "Detailed health dashboard report emailed to children",
      "Quick referral to specialist medical networks if required"
    ],
    inclusions: "Assigned Healthcare Liaison, diagnostic kit usage, thorough home safety report.",
    exclusions: "Daily stay nursing, treatment of acute urgent clinical emergencies."
  }
];

export const CAREGIVERS = [
  {
    id: "cg-1",
    name: "Dr. Sarah Jenkins, PT",
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=250",
    role: "Senior Physiotherapist",
    experience: 8,
    rating: 4.9,
    reviewsCount: 46,
    hourlyRate: 55,
    specializations: ["Stroke Recovery", "Geriatric Balance", "Post-Knee Rehab"],
    availability: "Mon, Wed, Fri (9:00 AM - 5:00 PM)",
    verified: true,
    qualification: "Doctor of Physical Therapy (DPT), Certified Geriatric Specialist",
    bio: "Sarah is a passionate physical therapist with over 8 years of clinical experience specializing in home-based rehabilitation for the elderly. She has successfully treated over 300 stroke recovery and knee-replacement seniors, restoring dignity through mobility.",
    status: "Active"
  },
  {
    id: "cg-2",
    name: "Sister Mary Abraham, RN",
    avatar: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=250",
    role: "Registered Nurse",
    experience: 12,
    rating: 4.8,
    reviewsCount: 78,
    hourlyRate: 45,
    specializations: ["Post-Surgical Care", "Medication Management", "IV Therapy"],
    availability: "Daily (8:00 AM - 8:00 PM)",
    verified: true,
    qualification: "B.Sc. in Nursing, Certified Intensive Care Nurse",
    bio: "Mary is a compassionate registered nurse with a stellar career of 12 years spanning hospital emergency wards and home clinical care. She excel in delicate wound-care dressing, diabetic management, and providing peaceful transition recovery.",
    status: "Active"
  },
  {
    id: "cg-3",
    name: "Robert Chen",
    avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=250",
    role: "Dementia & Attendant Care Specialist",
    experience: 6,
    rating: 4.9,
    reviewsCount: 32,
    hourlyRate: 28,
    specializations: ["Alzheimer's Support", "Mobility Transfers", "Personal Hygiene"],
    availability: "Tue, Thu, Sat (8:00 AM - 4:00 PM)",
    verified: true,
    qualification: "Certified Dementia Practitioner (CDP), First Aid Certified",
    bio: "Robert dedicates his life to helping individuals with cognitive decline. He is trained in high-empathy communication strategies for Alzheimer's patients, along with expert knowledge on safe physical transfer techniques.",
    status: "Active"
  },
  {
    id: "cg-4",
    name: "Elena Rostova",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250",
    role: "Companion & Attendant Carer",
    experience: 5,
    rating: 4.7,
    reviewsCount: 22,
    hourlyRate: 25,
    specializations: ["Senior Companionship", "Diet Meal Prep", "Appointment Escort"],
    availability: "Flexible Schedule",
    verified: true,
    qualification: "Certified Nursing Assistant (CNA), CPR Certified",
    bio: "Elena brings joy, warmth, and steady organization into elderly households. She is exceptionally patient, enjoys preparing healthy traditional senior diets, playing chess, and organizing medical calendars.",
    status: "Active"
  },
  {
    id: "cg-5",
    name: "David K. Alabi, RN",
    avatar: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=250",
    role: "Clinical Nurse Specialist",
    experience: 10,
    rating: 4.9,
    reviewsCount: 54,
    hourlyRate: 48,
    specializations: ["Tracheostomy Care", "Chronic COPD Rehab", "Palliative Care"],
    availability: "Night shifts available (8:00 PM - 8:00 AM)",
    verified: true,
    qualification: "Registered Nurse (RN), Critical Care Certification",
    bio: "David is highly skilled in complex home clinical environments. He specializes in managing ventilators, oxygen concentrators, tracheostomies, and providing palliative nursing comfort.",
    status: "Active"
  },
  {
    id: "cg-6",
    name: "Amina Yusuf",
    avatar: "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&q=80&w=250",
    role: "Elderly Attendant Specialist",
    experience: 7,
    rating: 4.8,
    reviewsCount: 41,
    hourlyRate: 29,
    specializations: ["Bedbound Elder Support", "Feeding & Diet", "Range-of-Motion Exercises"],
    availability: "Mon to Fri (8:00 AM - 6:00 PM)",
    verified: false, // Verification pending for testing admin approval
    qualification: "Geriatric Support Diploma, Caregiver Academy",
    bio: "Amina focuses on long-term bedbound elder assistance. She is highly proficient in skin pressure sore prevention, turning techniques, feeding tube monitoring, and light stretching exercises.",
    status: "Pending Verification"
  }
];

export const TESTIMONIALS = [
  {
    id: "t-1",
    name: "Christopher Reynolds",
    relationship: "Son of Margaret (82)",
    quote: "Care24 has changed our lives. Finding Sister Mary for my mother's post-stroke recovery was incredibly simple. The daily nursing notes kept our whole family in the loop.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "t-2",
    name: "Dr. Amanda Sterling",
    relationship: "Daughter of Arthur (87)",
    quote: "As a physician, I had very high standards for my father's home care. Dr. Sarah Jenkins exceeded them all. Her home physiotherapy rehab has gotten my dad walking in the garden again.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "t-3",
    name: "Vikram & Neha Malhotra",
    relationship: "Family of Devraj (79)",
    quote: "Living overseas makes caring for elderly parents stressful. With Care24's weekly home checkups, we receive detailed diagnostic dashboards and medical check lists that give us peace of mind.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=150"
  }
];

export const FAQS = [
  {
    category: "Services",
    question: "How do you screen and vet your caregivers?",
    answer: "Every caregiver on Care24 goes through a strict multi-tier vetting process. This includes national identity verification, criminal background checks, license validation with nursing and professional health councils, practical examinations, and a personal panel interview."
  },
  {
    category: "Services",
    question: "Can I choose my own caregiver, or do you assign them?",
    answer: "You have full control! You can browse active caregivers, review their specializations, watch their intro bio, and check reviews. Once you request a specific caregiver, they will confirm based on their real-time availability calendar. If they are busy, we will recommend top-rated matching backups."
  },
  {
    category: "Pricing & Billing",
    question: "What is your hourly billing rate? Are there hidden fees?",
    answer: "Our pricing is transparent and hourly-based, depending on the caregiver type: general attendants range from $25-$30/hr, registered nurses from $40-$50/hr, and physiotherapists from $50-$60/hr. The hourly rate you see is exactly what you pay. There are no hidden matching fees, and bookings are billed through our secure online payment system."
  },
  {
    category: "Safety & Emergencies",
    question: "What happens if a caregiver doesn't show up or is delayed?",
    answer: "We guarantee 100% attendance. If your assigned caregiver reports an illness or delay, our Care team is instantly notified, and our system automatically flags a highly qualified emergency backup caregiver within your area. You will receive real-time SMS alerts and profile updates."
  },
  {
    category: "Clinical Care",
    question: "Can attendants administer medical injections?",
    answer: "No. General attendants are strictly trained for daily living support (ADLs like bathing, feeding, mobility) and cannot administer injections or clinical medication setups. For clinical actions, you must book our licensed Registered Nurses."
  }
];

export const MOCK_PATIENTS = [
  {
    id: "p-1",
    name: "Arthur Sterling",
    age: 87,
    gender: "Male",
    relationship: "Father",
    conditions: "Stroke Recovery, Mild Hypertension",
    allergies: "Penicillin",
    bloodGroup: "A+",
    emergencyContactName: "Amanda Sterling",
    emergencyContactPhone: "+1 (555) 432-1200",
    medications: "Lisinopril 10mg daily, Baby Aspirin daily"
  },
  {
    id: "p-2",
    name: "Margaret Reynolds",
    age: 82,
    gender: "Female",
    relationship: "Mother",
    conditions: "Early-stage Alzheimer's, Osteoarthritis",
    allergies: "Sulfonamides",
    bloodGroup: "O+",
    emergencyContactName: "Christopher Reynolds",
    emergencyContactPhone: "+1 (555) 890-3456",
    medications: "Donepezil 5mg, Acetaminophen 500mg prn"
  }
];

export const MOCK_BOOKINGS = [
  {
    id: "bk-1",
    patientName: "Arthur Sterling",
    serviceId: "physiotherapy",
    serviceTitle: "Physiotherapy Rehab",
    caregiverId: "cg-1",
    caregiverName: "Dr. Sarah Jenkins, PT",
    caregiverAvatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=250",
    date: "2026-05-28",
    timeSlot: "10:00 AM - 12:00 PM",
    durationHours: 2,
    totalPrice: 110,
    status: "Upcoming",
    paymentStatus: "Paid",
    careNotes: []
  },
  {
    id: "bk-2",
    patientName: "Margaret Reynolds",
    serviceId: "nursing-care",
    serviceTitle: "Post-Surgical Nursing",
    caregiverId: "cg-2",
    caregiverName: "Sister Mary Abraham, RN",
    caregiverAvatar: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=250",
    date: "2026-05-26", // Today
    timeSlot: "08:00 AM - 12:00 PM",
    durationHours: 4,
    totalPrice: 180,
    status: "Active",
    paymentStatus: "Paid",
    careNotes: [
      { timestamp: "08:15 AM", author: "Mary Abraham, RN", note: "Arrived on time. Margaret was comfortable. Checked blood pressure: 130/85 mmHg, pulse: 74 bpm." },
      { timestamp: "10:00 AM", author: "Mary Abraham, RN", note: "Administered daily medication as scheduled with light oatmeal breakfast. Patient is resting comfortably." }
    ]
  },
  {
    id: "bk-3",
    patientName: "Arthur Sterling",
    serviceId: "home-checkup",
    serviceTitle: "Weekly Vitals Check",
    caregiverId: "cg-5",
    caregiverName: "David K. Alabi, RN",
    caregiverAvatar: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=250",
    date: "2026-05-20",
    timeSlot: "03:00 PM - 04:00 PM",
    durationHours: 1,
    totalPrice: 48,
    status: "Completed",
    paymentStatus: "Paid",
    careNotes: [
      { timestamp: "03:10 PM", author: "David Alabi, RN", note: "Completed safety checklist. Checked vitals: BP 128/80, Blood Glucose 98 mg/dL. Safety audit passed." }
    ]
  }
];

export const MOCK_NOTIFICATIONS = [
  {
    id: "n-1",
    title: "Booking Confirmed",
    message: "Your booking for Arthur Sterling with Dr. Sarah Jenkins has been accepted.",
    time: "2 hours ago",
    read: false,
    role: "user"
  },
  {
    id: "n-2",
    title: "Care Note Added",
    message: "Mary Abraham added a new clinical note for Margaret Reynolds.",
    time: "4 hours ago",
    read: false,
    role: "user"
  },
  {
    id: "n-3",
    title: "New Service Request",
    message: "You have a new Physiotherapy Rehab booking request from Arthur Sterling.",
    time: "3 hours ago",
    read: false,
    role: "caregiver"
  },
  {
    id: "n-4",
    title: "Licence Verification Pending",
    message: "Caregiver applicant Amina Yusuf uploaded new credentials for review.",
    time: "1 day ago",
    read: false,
    role: "admin"
  }
];

export const MOCK_COMPLAINTS = [
  {
    id: "c-1",
    bookingId: "bk-3",
    userName: "Christopher Reynolds",
    caregiverName: "David K. Alabi",
    subject: "Caregiver arrived 15 minutes late",
    details: "David Alabi arrived at 3:15 PM instead of 3:00 PM on May 20th. However, he stayed the full hour and completed all clinical vitals checks perfectly.",
    status: "Resolved",
    date: "2026-05-21"
  },
  {
    id: "c-2",
    bookingId: "bk-1",
    userName: "Amanda Sterling",
    caregiverName: "Dr. Sarah Jenkins",
    subject: "Billing charge dispute",
    details: "I noticed a double credit-card charge for the upcoming physiotherapy rehab booking on May 28th.",
    status: "Open",
    date: "2026-05-25"
  }
];
