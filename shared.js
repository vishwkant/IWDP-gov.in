/* ============================================================
   SHARED.JS — Intelligent Welfare Distribution Platform
   Reusable components, dummy data & utilities for all pages
   ============================================================ */

/* ──────────────────────────────────────────────────────────────
   1. CONFIGURATION & CONSTANTS
   ────────────────────────────────────────────────────────────── */
const APP = {
  name: 'Intelligent Welfare Distribution Platform',
  shortName: 'IWDP',
  tagline: 'AI-Powered Welfare Distribution & Leakage Prevention',
  version: '1.0.0',
  colors: {
    primary: '#2563EB',
    secondary: '#10B981',
    background: '#F8FAFC',
    card: '#FFFFFF',
    text: '#1F2937',
    border: '#E5E7EB',
    warning: '#F59E0B',
    danger: '#EF4444',
    success: '#22C55E',
  },
};

/* ──────────────────────────────────────────────────────────────
   2. ROLE MANAGEMENT
   ────────────────────────────────────────────────────────────── */
function getCurrentRole() {
  return localStorage.getItem('userRole') || 'citizen';
}
function setCurrentRole(role) {
  localStorage.setItem('userRole', role);
}
function getCurrentUser() {
  try {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (user && typeof user === 'object' && user.name) {
      return user;
    }
  } catch (e) {}
  return DUMMY_DATA.currentUser;
}
function isLoggedIn() {
  return localStorage.getItem('isLoggedIn') === 'true';
}
function logout() {
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('userRole');
  window.location.href = 'login.html';
}
function getApplications() {
  const localApps = localStorage.getItem('applications');
  if (localApps) {
    try {
      return JSON.parse(localApps);
    } catch(e) {}
  }
  localStorage.setItem('applications', JSON.stringify(DUMMY_DATA.applications));
  return DUMMY_DATA.applications;
}
function saveApplication(app) {
  const apps = getApplications();
  apps.unshift(app);
  localStorage.setItem('applications', JSON.stringify(apps));
}
function saveAllApplications(apps) {
  localStorage.setItem('applications', JSON.stringify(apps));
}

/* ──────────────────────────────────────────────────────────────
   3. DUMMY DATA STORE
   ────────────────────────────────────────────────────────────── */
const DUMMY_DATA = {
  /* --- Current user --------------------------------------------------- */
  currentUser: {
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@email.com',
    phone: '+91 98765 43210',
    district: 'Lucknow',
    state: 'Uttar Pradesh',
    occupation: 'Farmer',
    income: '₹1,20,000',
    gender: 'Male',
    avatar: null,
    profileCompletion: 75,
  },

  /* --- States & Districts --------------------------------------------- */
  states: [
    'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh',
    'Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka',
    'Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram',
    'Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu',
    'Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal',
    'Andaman & Nicobar','Chandigarh','Dadra & Nagar Haveli','Daman & Diu',
    'Delhi','Jammu & Kashmir','Ladakh','Lakshadweep','Puducherry',
  ],
  districts: {
    'Uttar Pradesh': ['Lucknow','Varanasi','Agra','Kanpur','Prayagraj','Noida','Ghaziabad','Meerut'],
    'Maharashtra': ['Mumbai','Pune','Nagpur','Nashik','Aurangabad','Thane','Kolhapur'],
    'Tamil Nadu': ['Chennai','Coimbatore','Madurai','Salem','Tiruchirappalli','Tirunelveli'],
    'Karnataka': ['Bengaluru','Mysuru','Mangaluru','Hubballi','Belagavi'],
    'Delhi': ['Central Delhi','East Delhi','New Delhi','North Delhi','South Delhi','West Delhi'],
    'Gujarat': ['Ahmedabad','Surat','Vadodara','Rajkot','Bhavnagar'],
    'Rajasthan': ['Jaipur','Jodhpur','Udaipur','Kota','Ajmer','Bikaner'],
  },

  /* --- Welfare Schemes ------------------------------------------------ */
  schemes: [
    {
      id: 'SCH001', name: 'PM Kisan Samman Nidhi', ministry: 'Ministry of Agriculture',
      category: 'Agriculture', benefitAmount: '₹6,000/year', eligibility: 'Eligible',
      description: 'Financial assistance of ₹6,000 per year to small and marginal farmer families across India.',
      fullDescription: 'Under this scheme, all landholding farmer families shall get a benefit of Rs. 6000/- per year in three equal installments of Rs. 2000/- each. The amount is transferred directly to the bank accounts of the beneficiaries.',
      documents: ['Aadhaar Card', 'Land Records', 'Bank Passbook', 'Income Certificate'],
      deadline: '2026-09-30', applicants: 12450, approved: 9820,
      status: 'Active', launchDate: '2019-02-24',
    },
    {
      id: 'SCH002', name: 'Ayushman Bharat Yojana', ministry: 'Ministry of Health',
      category: 'Health', benefitAmount: '₹5,00,000/year', eligibility: 'Eligible',
      description: 'Health insurance coverage of ₹5 lakh per family per year for secondary and tertiary hospitalization.',
      fullDescription: 'Ayushman Bharat - Pradhan Mantri Jan Arogya Yojana (AB-PMJAY) provides health cover of Rs. 5 lakhs per family per year for secondary and tertiary care hospitalization. Over 10.74 crore poor and vulnerable families are eligible.',
      documents: ['Aadhaar Card', 'Ration Card', 'Income Certificate', 'Family ID'],
      deadline: '2026-12-31', applicants: 34200, approved: 28100,
      status: 'Active', launchDate: '2018-09-23',
    },
    {
      id: 'SCH003', name: 'PM Awas Yojana (Urban)', ministry: 'Ministry of Housing',
      category: 'Housing', benefitAmount: '₹2,50,000', eligibility: 'Check',
      description: 'Affordable housing for the urban poor with interest subsidy on home loans.',
      fullDescription: 'PMAY-U aims to provide affordable housing to the urban poor. The scheme provides central assistance to implementing agencies through States/UTs for houses built for eligible families from EWS/LIG/MIG categories.',
      documents: ['Aadhaar Card', 'Income Certificate', 'Address Proof', 'No-Home Certificate'],
      deadline: '2026-11-15', applicants: 8920, approved: 5430,
      status: 'Active', launchDate: '2015-06-25',
    },
    {
      id: 'SCH004', name: 'Skill India Mission', ministry: 'Ministry of Skill Development',
      category: 'Employment', benefitAmount: 'Free Training', eligibility: 'Eligible',
      description: 'Free skill development training and certification for youth to improve employability.',
      fullDescription: 'Skill India Mission aims to train over 40 crore people in different skills by 2022. It includes various programmes like PMKVY, National Apprenticeship Promotion Scheme, and Craftsmen Training Scheme.',
      documents: ['Aadhaar Card', 'Educational Certificates', 'Age Proof', 'Passport Photo'],
      deadline: '2026-08-20', applicants: 21300, approved: 18700,
      status: 'Active', launchDate: '2015-07-15',
    },
    {
      id: 'SCH005', name: 'National Scholarship Portal', ministry: 'Ministry of Education',
      category: 'Education', benefitAmount: '₹50,000/year', eligibility: 'Eligible',
      description: 'Scholarships for students from economically weaker sections pursuing higher education.',
      fullDescription: 'NSP provides a single-window platform for scholarship applications. Students can apply for central and state government scholarships covering tuition fees, maintenance allowance, and book grants.',
      documents: ['Aadhaar Card', 'Marksheet', 'Income Certificate', 'Caste Certificate', 'Fee Receipt'],
      deadline: '2026-10-31', applicants: 45600, approved: 38200,
      status: 'Active', launchDate: '2015-07-01',
    },
    {
      id: 'SCH006', name: 'PM Mudra Yojana', ministry: 'Ministry of Finance',
      category: 'Employment', benefitAmount: '₹10,00,000', eligibility: 'Check',
      description: 'Micro-finance loans up to ₹10 lakh for small business entrepreneurs.',
      fullDescription: 'PMMY provides loans of up to Rs. 10 lakh to non-corporate, non-farm small/micro enterprises. Loans are classified as Shishu (up to Rs.50,000), Kishore (Rs.50,000-5 lakh), and Tarun (Rs.5-10 lakh).',
      documents: ['Aadhaar Card', 'Business Plan', 'PAN Card', 'Address Proof', 'Bank Statement'],
      deadline: '2026-12-31', applicants: 15800, approved: 11200,
      status: 'Active', launchDate: '2015-04-08',
    },
    {
      id: 'SCH007', name: 'Ujjwala Yojana 2.0', ministry: 'Ministry of Petroleum',
      category: 'Health', benefitAmount: 'Free LPG Connection', eligibility: 'Eligible',
      description: 'Free LPG connections to women from BPL households for clean cooking fuel.',
      fullDescription: 'Pradhan Mantri Ujjwala Yojana provides free LPG connections to poor households. PMUY 2.0 aims to provide 1 crore additional LPG connections with a deposit-free connection and first refill and hot plate free.',
      documents: ['Aadhaar Card', 'BPL Card', 'Ration Card', 'Bank Passbook'],
      deadline: '2027-03-31', applicants: 9800, approved: 8900,
      status: 'Active', launchDate: '2016-05-01',
    },
    {
      id: 'SCH008', name: 'Digital India Programme', ministry: 'Ministry of Electronics & IT',
      category: 'Education', benefitAmount: 'Free Digital Training', eligibility: 'Eligible',
      description: 'Digital literacy and IT training programmes for citizens in rural areas.',
      fullDescription: 'Digital India is a flagship programme of the Government of India with a vision to transform India into a digitally empowered society. It includes free digital literacy training through PMGDISHA scheme.',
      documents: ['Aadhaar Card', 'Address Proof', 'Age Proof'],
      deadline: '2027-01-15', applicants: 18400, approved: 16200,
      status: 'Active', launchDate: '2015-07-01',
    },
    {
      id: 'SCH009', name: 'Fasal Bima Yojana', ministry: 'Ministry of Agriculture',
      category: 'Agriculture', benefitAmount: 'Crop Insurance', eligibility: 'Eligible',
      description: 'Crop insurance scheme for farmers to protect against crop loss due to natural calamities.',
      fullDescription: 'PMFBY provides comprehensive insurance coverage against failure of the crop, helping stabilize the income of farmers. Premium rates are 2% for Kharif, 1.5% for Rabi and 5% for annual commercial/horticultural crops.',
      documents: ['Aadhaar Card', 'Land Records', 'Sowing Certificate', 'Bank Account'],
      deadline: '2026-07-31', applicants: 22100, approved: 19400,
      status: 'Active', launchDate: '2016-01-13',
    },
    {
      id: 'SCH010', name: 'Swachh Bharat Mission', ministry: 'Ministry of Jal Shakti',
      category: 'Housing', benefitAmount: '₹12,000', eligibility: 'Check',
      description: 'Financial assistance for construction of household toilets under Swachh Bharat.',
      fullDescription: 'Swachh Bharat Mission aims to achieve universal sanitation coverage. Under SBM-G Phase II, financial incentive of Rs. 12,000 is provided for construction of individual household latrines.',
      documents: ['Aadhaar Card', 'BPL Certificate', 'Photo of Land', 'Bank Passbook'],
      deadline: '2026-12-31', applicants: 31200, approved: 27800,
      status: 'Active', launchDate: '2014-10-02',
    },
    {
      id: 'SCH011', name: 'Sukanya Samriddhi Yojana', ministry: 'Ministry of Finance',
      category: 'Education', benefitAmount: '8.2% Interest', eligibility: 'Eligible',
      description: 'Savings scheme for girl child education and marriage expenses with high interest rate.',
      fullDescription: 'Sukanya Samriddhi Yojana is a government-backed savings scheme for the girl child. It offers an attractive interest rate of 8.2% (current) and tax benefits under Section 80C. Account can be opened for girl child below 10 years.',
      documents: ['Birth Certificate', 'Parent Aadhaar', 'Address Proof', 'Passport Photo'],
      deadline: 'Ongoing', applicants: 14500, approved: 14200,
      status: 'Active', launchDate: '2015-01-22',
    },
    {
      id: 'SCH012', name: 'Atal Pension Yojana', ministry: 'Ministry of Finance',
      category: 'Employment', benefitAmount: '₹5,000/month Pension', eligibility: 'Check',
      description: 'Guaranteed pension scheme for unorganised sector workers aged 18-40 years.',
      fullDescription: 'APY provides a guaranteed minimum pension of Rs. 1,000 to Rs. 5,000 per month after 60 years of age. Government co-contributes 50% of the total contribution or Rs. 1000 per annum, whichever is lower.',
      documents: ['Aadhaar Card', 'Bank Account', 'Mobile Number', 'Age Proof'],
      deadline: 'Ongoing', applicants: 8700, approved: 8100,
      status: 'Active', launchDate: '2015-05-09',
    },
  ],

  /* --- Applications --------------------------------------------------- */
  applications: [
    { id: 'APP-2026-001', scheme: 'PM Kisan Samman Nidhi', date: '2026-06-15', status: 'Approved', district: 'Lucknow', citizenName: 'Rajesh Kumar', remarks: 'All documents verified successfully.' },
    { id: 'APP-2026-002', scheme: 'Ayushman Bharat Yojana', date: '2026-06-20', status: 'Under Review', district: 'Lucknow', citizenName: 'Rajesh Kumar', remarks: 'Pending income verification.' },
    { id: 'APP-2026-003', scheme: 'Skill India Mission', date: '2026-06-28', status: 'Pending', district: 'Lucknow', citizenName: 'Rajesh Kumar', remarks: '' },
    { id: 'APP-2026-004', scheme: 'National Scholarship Portal', date: '2026-05-10', status: 'Rejected', district: 'Varanasi', citizenName: 'Priya Sharma', remarks: 'Income exceeds eligibility limit.' },
    { id: 'APP-2026-005', scheme: 'PM Awas Yojana (Urban)', date: '2026-06-01', status: 'Approved', district: 'Kanpur', citizenName: 'Amit Patel', remarks: 'Approved after field verification.' },
    { id: 'APP-2026-006', scheme: 'PM Mudra Yojana', date: '2026-06-25', status: 'Pending', district: 'Agra', citizenName: 'Sunita Devi', remarks: '' },
    { id: 'APP-2026-007', scheme: 'Fasal Bima Yojana', date: '2026-06-18', status: 'Under Review', district: 'Prayagraj', citizenName: 'Ramesh Yadav', remarks: 'Land records being verified.' },
    { id: 'APP-2026-008', scheme: 'Ujjwala Yojana 2.0', date: '2026-06-22', status: 'Approved', district: 'Meerut', citizenName: 'Kamla Devi', remarks: 'BPL status confirmed.' },
    { id: 'APP-2026-009', scheme: 'Swachh Bharat Mission', date: '2026-06-30', status: 'Pending', district: 'Noida', citizenName: 'Vikram Singh', remarks: '' },
    { id: 'APP-2026-010', scheme: 'Atal Pension Yojana', date: '2026-06-12', status: 'Approved', district: 'Ghaziabad', citizenName: 'Meena Kumari', remarks: 'Enrollment confirmed.' },
  ],

  /* --- Statistics ------------------------------------------------------ */
  stats: {
    totalSchemes: 142,
    totalBeneficiaries: 1247890,
    totalDistricts: 739,
    totalDisbursed: '₹12,450 Cr',
    approvalRate: 78.4,
    fraudDetected: 234,
    pendingApplications: 3420,
    monthlyApplications: [1200, 1800, 2400, 2100, 2800, 3200, 3500, 2900, 3800, 4100, 3600, 4500],
    statusDistribution: { Approved: 58, Pending: 22, 'Under Review': 12, Rejected: 8 },
    monthLabels: ['Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar','Apr','May','Jun'],
  },

  /* --- District Performance ------------------------------------------- */
  districtPerformance: [
    { district: 'Lucknow', applications: 2340, approved: 1890, rejected: 210, pending: 240, rate: 80.8 },
    { district: 'Varanasi', applications: 1890, approved: 1420, rejected: 280, pending: 190, rate: 75.1 },
    { district: 'Kanpur', applications: 1650, approved: 1350, rejected: 150, pending: 150, rate: 81.8 },
    { district: 'Agra', applications: 1420, approved: 1100, rejected: 180, pending: 140, rate: 77.5 },
    { district: 'Prayagraj', applications: 1280, approved: 980, rejected: 160, pending: 140, rate: 76.6 },
    { district: 'Noida', applications: 1100, approved: 920, rejected: 90, pending: 90, rate: 83.6 },
    { district: 'Meerut', applications: 980, approved: 780, rejected: 110, pending: 90, rate: 79.6 },
    { district: 'Ghaziabad', applications: 870, approved: 710, rejected: 80, pending: 80, rate: 81.6 },
  ],

  /* --- Fraud Reports -------------------------------------------------- */
  fraudReports: [
    { id: 'FRD-001', type: 'Duplicate Application', scheme: 'PM Kisan Samman Nidhi', district: 'Varanasi', severity: 'High', date: '2026-06-28', status: 'Investigating', description: 'Same Aadhaar linked to 3 different applications.' },
    { id: 'FRD-002', type: 'Income Mismatch', scheme: 'Ayushman Bharat Yojana', district: 'Agra', severity: 'Medium', date: '2026-06-25', status: 'Confirmed', description: 'Declared income does not match IT returns.' },
    { id: 'FRD-003', type: 'Ghost Beneficiary', scheme: 'PM Awas Yojana (Urban)', district: 'Kanpur', severity: 'Critical', date: '2026-06-22', status: 'Resolved', description: 'Beneficiary address does not exist in records.' },
    { id: 'FRD-004', type: 'Document Forgery', scheme: 'National Scholarship Portal', district: 'Lucknow', severity: 'High', date: '2026-06-20', status: 'Investigating', description: 'Marksheet appears to be digitally altered.' },
    { id: 'FRD-005', type: 'Duplicate Aadhaar', scheme: 'Ujjwala Yojana 2.0', district: 'Meerut', severity: 'Medium', date: '2026-06-18', status: 'Confirmed', description: 'Same Aadhaar used with different names.' },
  ],

  /* --- Notifications -------------------------------------------------- */
  notifications: [
    { id: 1, title: 'Application Approved', message: 'Your PM Kisan application has been approved.', time: '2 hours ago', read: false, type: 'success' },
    { id: 2, title: 'Document Required', message: 'Please upload income certificate for Ayushman Bharat.', time: '5 hours ago', read: false, type: 'warning' },
    { id: 3, title: 'New Scheme Available', message: 'Skill India Mission is now accepting applications.', time: '1 day ago', read: true, type: 'info' },
    { id: 4, title: 'Payment Credited', message: '₹2,000 credited to your bank account under PM Kisan.', time: '3 days ago', read: true, type: 'success' },
    { id: 5, title: 'Profile Incomplete', message: 'Complete your profile to get personalized scheme recommendations.', time: '5 days ago', read: true, type: 'info' },
  ],
};

/* --- Scheme categories for filters ----------------------------------- */
const CATEGORIES = ['All', 'Agriculture', 'Health', 'Housing', 'Employment', 'Education'];

/* ──────────────────────────────────────────────────────────────
   4. GOVERNMENT TOP BAR
   ────────────────────────────────────────────────────────────── */
function renderGovTopBar() {
  if (document.getElementById('gov-top-bar')) return;
  const bar = document.createElement('div');
  bar.id = 'gov-top-bar';
  bar.className = 'bg-gradient-to-r from-orange-500 via-white to-green-600 h-1';
  document.body.prepend(bar);

  const strip = document.createElement('div');
  strip.id = 'gov-strip';
  strip.className = 'bg-blue-900 text-white text-xs py-1.5';
  strip.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 flex items-center justify-between">
      <div class="flex items-center gap-2">
        <svg class="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 3a2 2 0 110 4 2 2 0 010-4z" fill="white" opacity=".3"/></svg>
        <span class="font-medium">भारत सरकार | Government of India</span>
      </div>
      <div class="hidden sm:flex items-center gap-4">
        <a href="#" class="hover:text-yellow-300 transition-colors">Screen Reader</a>
        <span>|</span>
        <a href="#" class="hover:text-yellow-300 transition-colors">Skip to Content</a>
        <span>|</span>
        <span class="flex items-center gap-1">
          <button class="hover:text-yellow-300 text-xs" onclick="document.body.style.fontSize='14px'">A-</button>
          <button class="hover:text-yellow-300 text-sm" onclick="document.body.style.fontSize='16px'">A</button>
          <button class="hover:text-yellow-300 text-base" onclick="document.body.style.fontSize='18px'">A+</button>
        </span>
      </div>
    </div>`;
  bar.after(strip);
}

/* ──────────────────────────────────────────────────────────────
   5. NAVBAR
   ────────────────────────────────────────────────────────────── */
function renderNavbar(activePage = '') {
  if (document.getElementById('main-navbar')) return;
  renderGovTopBar();

  const role = getCurrentRole();
  const loggedIn = isLoggedIn();

  // Navigation links based on role
  let navLinks = [{ label: 'Home', href: 'index.html' }];
  if (loggedIn) {
    if (role === 'citizen') {
      navLinks.push(
        { label: 'Dashboard', href: 'dashboard.html' },
        { label: 'Schemes', href: 'schemes.html' },
        { label: 'Apply', href: 'apply.html' },
        { label: 'Track Status', href: 'status.html' },
      );
    } else if (role === 'officer') {
      navLinks.push(
        { label: 'Dashboard', href: 'officer.html' },
        { label: 'Applications', href: 'officer.html#applications' },
      );
    } else if (role === 'admin') {
      navLinks.push(
        { label: 'Dashboard', href: 'admin.html' },
        { label: 'Analytics', href: 'analytics.html' },
      );
    }
  } else {
    navLinks.push(
      { label: 'Schemes', href: 'schemes.html' },
      { label: 'About', href: 'index.html#about' },
      { label: 'Contact', href: 'index.html#contact' },
    );
  }

  const nav = document.createElement('nav');
  nav.id = 'main-navbar';
  nav.className = 'bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-50';
  nav.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <a href="index.html" class="flex items-center gap-3 group">
          <div class="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200 group-hover:shadow-blue-300 transition-shadow">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
            </svg>
          </div>
          <div class="hidden sm:block">
            <div class="text-sm font-bold text-gray-800 leading-tight">${APP.shortName}</div>
            <div class="text-xs text-gray-500">Welfare Platform</div>
          </div>
        </a>

        <!-- Desktop Nav Links -->
        <div class="hidden md:flex items-center gap-1">
          ${navLinks.map(l => `
            <a href="${l.href}" class="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${activePage === l.label ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'}">${l.label}</a>
          `).join('')}
        </div>

        <!-- Right Side -->
        <div class="flex items-center gap-3">
          ${loggedIn ? `
            <!-- Notifications -->
            <div class="relative" id="notif-wrapper">
              <button id="notif-btn" onclick="toggleNotifications()" class="relative p-2 rounded-lg text-gray-500 hover:text-blue-600 hover:bg-gray-100 transition-all">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
                <span class="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div id="notif-dropdown" class="hidden absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50">
                <div class="p-4 border-b border-gray-100 flex items-center justify-between">
                  <h3 class="font-semibold text-gray-800">Notifications</h3>
                  <span class="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">${DUMMY_DATA.notifications.filter(n => !n.read).length} new</span>
                </div>
                <div class="max-h-64 overflow-y-auto">
                  ${DUMMY_DATA.notifications.map(n => `
                    <div class="p-3 border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer ${!n.read ? 'bg-blue-50/50' : ''}">
                      <div class="flex items-start gap-2">
                        <div class="w-2 h-2 mt-2 rounded-full flex-shrink-0 ${n.type === 'success' ? 'bg-green-500' : n.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'}"></div>
                        <div>
                          <p class="text-sm font-medium text-gray-800">${n.title}</p>
                          <p class="text-xs text-gray-500 mt-0.5">${n.message}</p>
                          <p class="text-xs text-gray-400 mt-1">${n.time}</p>
                        </div>
                      </div>
                    </div>
                  `).join('')}
                </div>
                <a href="#" class="block p-3 text-center text-sm text-blue-600 hover:bg-gray-50 transition-colors">View All Notifications</a>
              </div>
            </div>
            <!-- Profile -->
            <div class="relative" id="profile-wrapper">
              <button id="profile-btn" onclick="toggleProfile()" class="flex items-center gap-2 p-1.5 rounded-lg hover:bg-gray-100 transition-all">
                <div class="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white text-sm font-bold">${getCurrentUser().name.charAt(0)}</div>
                <svg class="w-4 h-4 text-gray-400 hidden sm:block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
              </button>
              <div id="profile-dropdown" class="hidden absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50">
                <div class="p-4 border-b border-gray-100">
                  <p class="font-semibold text-gray-800 text-sm">${getCurrentUser().name}</p>
                  <p class="text-xs text-gray-500">${getCurrentRole().charAt(0).toUpperCase() + getCurrentRole().slice(1)}</p>
                </div>
                <div class="py-1">
                  <a href="profile.html" class="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg> Profile</a>
                  <a href="settings.html" class="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg> Settings</a>
                </div>
                <div class="border-t border-gray-100 py-1">
                  <button onclick="logout()" class="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg> Logout</button>
                </div>
              </div>
            </div>
          ` : `
            <a href="login.html" class="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">Login</a>
            <a href="register.html" class="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition-all shadow-sm hover:shadow-md">Register</a>
          `}
          <!-- Mobile Hamburger -->
          <button id="mobile-menu-btn" onclick="toggleMobileMenu()" class="md:hidden p-2 rounded-lg text-gray-500 hover:text-blue-600 hover:bg-gray-100 transition-all">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
        </div>
      </div>
      <!-- Mobile Menu -->
      <div id="mobile-menu" class="hidden md:hidden pb-4 border-t border-gray-100 mt-2">
        ${navLinks.map(l => `
          <a href="${l.href}" class="block px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${activePage === l.label ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'}">${l.label}</a>
        `).join('')}
      </div>
    </div>`;
  const strip = document.getElementById('gov-strip');
  if (strip) {
    strip.after(nav);
  } else {
    document.body.prepend(nav);
  }
}

/* ──────────────────────────────────────────────────────────────
   6. SIDEBAR (Dashboard Pages)
   ────────────────────────────────────────────────────────────── */
function renderSidebar(activePage = '') {
  const role = getCurrentRole();
  let links = [];

  if (role === 'citizen') {
    links = [
      { icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>', label: 'Dashboard', href: 'dashboard.html' },
      { icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>', label: 'Schemes', href: 'schemes.html' },
      { icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>', label: 'Apply', href: 'apply.html' },
      { icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>', label: 'Track Status', href: 'status.html' },
      { icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>', label: 'Profile', href: 'profile.html' },
      { icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>', label: 'Settings', href: 'settings.html' },
    ];
  } else if (role === 'officer') {
    links = [
      { icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>', label: 'Dashboard', href: 'officer.html' },
      { icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>', label: 'Applications', href: 'officer.html' },
      { icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>', label: 'Profile', href: 'profile.html' },
      { icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>', label: 'Settings', href: 'settings.html' },
    ];
  } else if (role === 'admin') {
    links = [
      { icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>', label: 'Dashboard', href: 'admin.html' },
      { icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>', label: 'Analytics', href: 'analytics.html' },
      { icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4.5c-.77-.833-2.694-.833-3.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z"/>', label: 'Fraud Reports', href: 'admin.html#fraud' },
      { icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>', label: 'Profile', href: 'profile.html' },
      { icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>', label: 'Settings', href: 'settings.html' },
    ];
  }

  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return;

  sidebar.innerHTML = `
    <div class="h-full flex flex-col bg-white border-r border-gray-200">
      <!-- Sidebar Header -->
      <div class="p-4 border-b border-gray-100">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white text-lg font-bold shadow-lg">${getCurrentUser().name.charAt(0)}</div>
          <div class="sidebar-text">
            <p class="text-sm font-semibold text-gray-800 truncate">${getCurrentUser().name}</p>
            <p class="text-xs text-gray-500 capitalize">${role}</p>
          </div>
        </div>
      </div>
      <!-- Nav Links -->
      <nav class="flex-1 p-3 space-y-1 overflow-y-auto">
        ${links.map(l => `
          <a href="${l.href}" class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${activePage === l.label ? 'bg-blue-50 text-blue-700 shadow-sm' : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'}">
            <svg class="w-5 h-5 flex-shrink-0 ${activePage === l.label ? 'text-blue-600' : 'text-gray-400 group-hover:text-blue-500'}" fill="none" stroke="currentColor" viewBox="0 0 24 24">${l.icon}</svg>
            <span class="sidebar-text">${l.label}</span>
          </a>
        `).join('')}
      </nav>
      <!-- Sidebar Footer -->
      <div class="p-3 border-t border-gray-100">
        <button onclick="logout()" class="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-all">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
          <span class="sidebar-text">Logout</span>
        </button>
      </div>
    </div>`;
}

/* ──────────────────────────────────────────────────────────────
   7. FOOTER
   ────────────────────────────────────────────────────────────── */
function renderFooter() {
  const footer = document.createElement('footer');
  footer.id = 'main-footer';
  footer.className = 'bg-gray-900 text-gray-400';
  footer.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- Brand -->
        <div>
          <div class="flex items-center gap-3 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
            </div>
            <span class="text-white font-bold">${APP.shortName}</span>
          </div>
          <p class="text-sm leading-relaxed">AI-Powered Intelligent Welfare Distribution & Leakage Prevention Platform by Government of India.</p>
        </div>
        <!-- Quick Links -->
        <div>
          <h4 class="text-white font-semibold mb-4">Quick Links</h4>
          <ul class="space-y-2 text-sm">
            <li><a href="index.html" class="hover:text-white transition-colors">Home</a></li>
            <li><a href="schemes.html" class="hover:text-white transition-colors">Schemes</a></li>
            <li><a href="apply.html" class="hover:text-white transition-colors">Apply Online</a></li>
            <li><a href="status.html" class="hover:text-white transition-colors">Track Status</a></li>
            <li><a href="login.html" class="hover:text-white transition-colors">Login</a></li>
          </ul>
        </div>
        <!-- Resources -->
        <div>
          <h4 class="text-white font-semibold mb-4">Resources</h4>
          <ul class="space-y-2 text-sm">
            <li><a href="#" class="hover:text-white transition-colors">Documentation</a></li>
            <li><a href="#" class="hover:text-white transition-colors">API Reference</a></li>
            <li><a href="#" class="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#" class="hover:text-white transition-colors">Terms of Service</a></li>
            <li><a href="#" class="hover:text-white transition-colors">Accessibility</a></li>
          </ul>
        </div>
        <!-- Contact -->
        <div>
          <h4 class="text-white font-semibold mb-4">Contact</h4>
          <ul class="space-y-2 text-sm">
            <li class="flex items-center gap-2"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg> support@iwdp.gov.in</li>
            <li class="flex items-center gap-2"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg> 1800-XXX-XXXX (Toll Free)</li>
            <li class="flex items-center gap-2"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg> New Delhi, India</li>
          </ul>
        </div>
      </div>
      <div class="border-t border-gray-800 mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-sm">&copy; 2026 ${APP.name}. All rights reserved.</p>
        <p class="text-xs text-gray-500">Designed for Smart India Hackathon 2026</p>
      </div>
    </div>`;
  document.body.appendChild(footer);
}

/* ──────────────────────────────────────────────────────────────
   8. BREADCRUMB
   ────────────────────────────────────────────────────────────── */
function renderBreadcrumb(items) {
  // items = [{label, href}], last item has no href
  return `
    <nav class="flex items-center gap-2 text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
      <a href="index.html" class="hover:text-blue-600 transition-colors">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
      </a>
      ${items.map((item, i) => `
        <svg class="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
        ${i < items.length - 1
          ? `<a href="${item.href}" class="hover:text-blue-600 transition-colors">${item.label}</a>`
          : `<span class="text-gray-800 font-medium">${item.label}</span>`
        }
      `).join('')}
    </nav>`;
}

/* ──────────────────────────────────────────────────────────────
   9. MODAL SYSTEM
   ────────────────────────────────────────────────────────────── */
function openModal(title, content, size = 'md') {
  closeModal(); // Ensure no duplicate
  const sizeClass = size === 'lg' ? 'max-w-2xl' : size === 'xl' ? 'max-w-4xl' : 'max-w-md';
  const overlay = document.createElement('div');
  overlay.id = 'modal-overlay';
  overlay.className = 'fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-fadeIn';
  overlay.onclick = (e) => { if (e.target === overlay) closeModal(); };
  overlay.innerHTML = `
    <div class="bg-white rounded-2xl shadow-2xl w-full ${sizeClass} max-h-[90vh] overflow-hidden animate-slideUp">
      <div class="flex items-center justify-between p-5 border-b border-gray-100">
        <h3 class="text-lg font-semibold text-gray-800">${title}</h3>
        <button onclick="closeModal()" class="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="p-5 overflow-y-auto max-h-[70vh]">${content}</div>
    </div>`;
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  if (overlay) {
    overlay.remove();
    document.body.style.overflow = '';
  }
}

/* ──────────────────────────────────────────────────────────────
   10. TOAST / NOTIFICATIONS
   ────────────────────────────────────────────────────────────── */
function showToast(message, type = 'info', duration = 4000) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'fixed top-20 right-4 z-[110] flex flex-col gap-2';
    document.body.appendChild(container);
  }

  const colors = {
    success: 'bg-green-50 border-green-200 text-green-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
  };
  const icons = {
    success: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>',
    error: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>',
    warning: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
    info: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>',
  };

  const toast = document.createElement('div');
  toast.className = `flex items-center gap-3 px-4 py-3 rounded-xl border shadow-lg ${colors[type]} animate-slideIn min-w-[300px]`;
  toast.innerHTML = `
    <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">${icons[type]}</svg>
    <span class="text-sm font-medium flex-1">${message}</span>
    <button onclick="this.parentElement.remove()" class="p-1 rounded hover:bg-black/5"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg></button>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.transition = 'opacity 0.3s, transform 0.3s';
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/* ──────────────────────────────────────────────────────────────
   11. LOADING SPINNER
   ────────────────────────────────────────────────────────────── */
function showLoader() {
  if (document.getElementById('global-loader')) return;
  const loader = document.createElement('div');
  loader.id = 'global-loader';
  loader.className = 'fixed inset-0 bg-white/80 backdrop-blur-sm z-[200] flex items-center justify-center';
  loader.innerHTML = `
    <div class="flex flex-col items-center gap-4">
      <div class="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
      <p class="text-sm text-gray-500 font-medium">Loading...</p>
    </div>`;
  document.body.appendChild(loader);
}

function hideLoader() {
  const loader = document.getElementById('global-loader');
  if (loader) loader.remove();
}

/* ──────────────────────────────────────────────────────────────
   12. CHARTS (Canvas-based placeholders with dummy data)
   ────────────────────────────────────────────────────────────── */

/** Simple bar chart */
function drawBarChart(canvasId, labels, data, color = '#2563EB') {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width = canvas.parentElement.clientWidth;
  const h = canvas.height = 220;
  const padding = 40;
  const barWidth = (w - padding * 2) / data.length - 8;
  const maxVal = Math.max(...data, 1) * 1.1;

  ctx.clearRect(0, 0, w, h);

  // Grid lines
  ctx.strokeStyle = '#E5E7EB';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = padding + (h - padding * 2) * (i / 4);
    ctx.beginPath(); ctx.moveTo(padding, y); ctx.lineTo(w - padding, y); ctx.stroke();
  }

  // Bars
  data.forEach((val, i) => {
    const barH = (val / maxVal) * (h - padding * 2);
    const x = padding + i * ((w - padding * 2) / data.length) + 4;
    const y = h - padding - barH;

    // Gradient fill
    const grad = ctx.createLinearGradient(x, y, x, h - padding);
    grad.addColorStop(0, color);
    grad.addColorStop(1, color + '40');
    ctx.fillStyle = grad;
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(x, y, barWidth, barH, [4, 4, 0, 0]);
    } else {
      ctx.rect(x, y, barWidth, barH);
    }
    ctx.fill();

    // Label
    ctx.fillStyle = '#6B7280';
    ctx.font = '10px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(labels[i], x + barWidth / 2, h - padding + 16);
  });
}

/** Simple donut chart */
function drawDonutChart(canvasId, dataObj, colors) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const size = Math.min(canvas.parentElement.clientWidth, 220);
  canvas.width = size; canvas.height = size;
  const cx = size / 2, cy = size / 2, radius = size / 2 - 20, innerRadius = radius * 0.6;

  const entries = Object.entries(dataObj);
  const total = entries.reduce((s, [, v]) => s + v, 0);
  let startAngle = -Math.PI / 2;

  entries.forEach(([label, value], i) => {
    const sliceAngle = (value / total) * 2 * Math.PI;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, startAngle, startAngle + sliceAngle);
    ctx.arc(cx, cy, innerRadius, startAngle + sliceAngle, startAngle, true);
    ctx.closePath();
    ctx.fillStyle = colors[i % colors.length];
    ctx.fill();
    startAngle += sliceAngle;
  });

  // Center text
  ctx.fillStyle = '#1F2937';
  ctx.font = 'bold 20px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(total, cx, cy + 4);
  ctx.fillStyle = '#6B7280';
  ctx.font = '11px Inter, sans-serif';
  ctx.fillText('Total', cx, cy + 20);
}

/** Simple line chart */
function drawLineChart(canvasId, labels, data, color = '#10B981') {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width = canvas.parentElement.clientWidth;
  const h = canvas.height = 220;
  const padding = 40;
  const maxVal = Math.max(...data, 1) * 1.1;

  ctx.clearRect(0, 0, w, h);

  // Grid
  ctx.strokeStyle = '#E5E7EB';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = padding + (h - padding * 2) * (i / 4);
    ctx.beginPath(); ctx.moveTo(padding, y); ctx.lineTo(w - padding, y); ctx.stroke();
  }

  // Area fill
  const points = data.map((val, i) => ({
    x: padding + i * ((w - padding * 2) / (data.length - 1)),
    y: h - padding - (val / maxVal) * (h - padding * 2),
  }));

  ctx.beginPath();
  ctx.moveTo(points[0].x, h - padding);
  points.forEach(p => ctx.lineTo(p.x, p.y));
  ctx.lineTo(points[points.length - 1].x, h - padding);
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, color + '30');
  grad.addColorStop(1, color + '05');
  ctx.fillStyle = grad;
  ctx.fill();

  // Line
  ctx.beginPath();
  points.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Points
  points.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  // Labels
  labels.forEach((label, i) => {
    ctx.fillStyle = '#6B7280';
    ctx.font = '10px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, points[i].x, h - padding + 16);
  });
}

/* ──────────────────────────────────────────────────────────────
   13. STATUS BADGE HELPER
   ────────────────────────────────────────────────────────────── */
function getStatusBadge(status) {
  const map = {
    'Approved':     'bg-green-100 text-green-700 border-green-200',
    'Pending':      'bg-yellow-100 text-yellow-700 border-yellow-200',
    'Under Review': 'bg-blue-100 text-blue-700 border-blue-200',
    'Rejected':     'bg-red-100 text-red-700 border-red-200',
    'Active':       'bg-green-100 text-green-700 border-green-200',
    'Eligible':     'bg-green-100 text-green-700 border-green-200',
    'Check':        'bg-yellow-100 text-yellow-700 border-yellow-200',
    'Investigating':'bg-yellow-100 text-yellow-700 border-yellow-200',
    'Confirmed':    'bg-red-100 text-red-700 border-red-200',
    'Resolved':     'bg-green-100 text-green-700 border-green-200',
    'Critical':     'bg-red-100 text-red-800 border-red-300',
    'High':         'bg-orange-100 text-orange-700 border-orange-200',
    'Medium':       'bg-yellow-100 text-yellow-700 border-yellow-200',
    'Low':          'bg-blue-100 text-blue-700 border-blue-200',
  };
  const cls = map[status] || 'bg-gray-100 text-gray-700 border-gray-200';
  return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${cls}">${status}</span>`;
}

/* ──────────────────────────────────────────────────────────────
   14. FORM VALIDATION HELPERS
   ────────────────────────────────────────────────────────────── */
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function validatePhone(phone) {
  return /^[6-9]\d{9}$/.test(phone.replace(/\D/g, ''));
}
function validatePassword(pwd) {
  // Returns strength: 0-4
  let score = 0;
  if (pwd.length >= 8) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[a-z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  return Math.min(score, 4);
}
function showFieldError(fieldId, message) {
  const field = document.getElementById(fieldId);
  if (!field) return;
  field.classList.add('border-red-400', 'ring-red-100');
  field.classList.remove('border-gray-200');
  let err = field.parentElement.querySelector('.field-error');
  if (!err) {
    err = document.createElement('p');
    err.className = 'field-error text-xs text-red-500 mt-1';
    field.parentElement.appendChild(err);
  }
  err.textContent = message;
}
function clearFieldError(fieldId) {
  const field = document.getElementById(fieldId);
  if (!field) return;
  field.classList.remove('border-red-400', 'ring-red-100');
  field.classList.add('border-gray-200');
  const err = field.parentElement.querySelector('.field-error');
  if (err) err.remove();
}

/* ──────────────────────────────────────────────────────────────
   15. ANIMATION UTILITIES
   ────────────────────────────────────────────────────────────── */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

/** Animate a number from 0 to target */
function animateCounter(element, target, duration = 2000) {
  const start = performance.now();
  const isNumber = typeof target === 'number';
  const numTarget = isNumber ? target : parseInt(target.replace(/[^\d]/g, ''));
  const prefix = isNumber ? '' : target.replace(/[\d,]+.*/, '');
  const suffix = isNumber ? '' : target.replace(/.*\d/, '').replace(/,/g, '');

  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const current = Math.floor(eased * numTarget);
    element.textContent = prefix + current.toLocaleString('en-IN') + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

/* ──────────────────────────────────────────────────────────────
   16. DROPDOWN TOGGLES
   ────────────────────────────────────────────────────────────── */
function toggleNotifications() {
  const dd = document.getElementById('notif-dropdown');
  const profileDd = document.getElementById('profile-dropdown');
  if (profileDd) profileDd.classList.add('hidden');
  dd.classList.toggle('hidden');
}

function toggleProfile() {
  const dd = document.getElementById('profile-dropdown');
  const notifDd = document.getElementById('notif-dropdown');
  if (notifDd) notifDd.classList.add('hidden');
  dd.classList.toggle('hidden');
}

function toggleMobileMenu() {
  document.getElementById('mobile-menu').classList.toggle('hidden');
}

// Close dropdowns on outside click
document.addEventListener('click', (e) => {
  const notifWrapper = document.getElementById('notif-wrapper');
  const profileWrapper = document.getElementById('profile-wrapper');
  if (notifWrapper && !notifWrapper.contains(e.target)) {
    document.getElementById('notif-dropdown')?.classList.add('hidden');
  }
  if (profileWrapper && !profileWrapper.contains(e.target)) {
    document.getElementById('profile-dropdown')?.classList.add('hidden');
  }
});

/* ──────────────────────────────────────────────────────────────
   17. PAGE TRANSITION
   ────────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('animate-pageIn');
  initScrollAnimations();
});

/* ──────────────────────────────────────────────────────────────
   18. CSS INJECTION (Animations & Custom Styles)
   ────────────────────────────────────────────────────────────── */
(function injectStyles() {
  const style = document.createElement('style');
  style.textContent = `
    /* Page fade in */
    @keyframes pageIn { from { opacity: 0; } to { opacity: 1; } }
    .animate-pageIn { animation: pageIn 0.4s ease-out; }

    /* Scroll reveal */
    .animate-on-scroll { opacity: 0; transform: translateY(20px); transition: opacity 0.6s ease-out, transform 0.6s ease-out; }
    .animate-visible { opacity: 1 !important; transform: translateY(0) !important; }

    /* Modal animations */
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    .animate-fadeIn { animation: fadeIn 0.2s ease-out; }
    @keyframes slideUp { from { opacity: 0; transform: translateY(20px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
    .animate-slideUp { animation: slideUp 0.3s ease-out; }

    /* Toast slide in */
    @keyframes slideIn { from { opacity: 0; transform: translateX(100%); } to { opacity: 1; transform: translateX(0); } }
    .animate-slideIn { animation: slideIn 0.3s ease-out; }

    /* Pulse */
    @keyframes pulse-dot { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(1.5); opacity: 0.5; } }
    .animate-pulse-dot { animation: pulse-dot 2s ease-in-out infinite; }

    /* Smooth transitions for cards */
    .card-hover { transition: transform 0.2s ease, box-shadow 0.2s ease; }
    .card-hover:hover { transform: translateY(-4px); box-shadow: 0 12px 24px -8px rgba(0,0,0,0.12); }

    /* Custom scrollbar */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 3px; }
    ::-webkit-scrollbar-thumb:hover { background: #94A3B8; }

    /* Focus visible ring */
    *:focus-visible { outline: 2px solid #2563EB; outline-offset: 2px; border-radius: 4px; }

    /* Sidebar text hide on collapse */
    .sidebar-collapsed .sidebar-text { display: none; }

    /* Input styles */
    .form-input { transition: border-color 0.2s, box-shadow 0.2s; }
    .form-input:focus { border-color: #2563EB; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1); }
  `;
  document.head.appendChild(style);
})();
