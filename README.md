# Intelligent Welfare Distribution & Leakage Prevention Platform (IWDP)
### Smart India Hackathon (SIH) 2026 — Frontend Prototype

An AI-powered, modern government portal designed to streamline citizen discovery of welfare schemes, automate application tracking, and empower administrators with fraud detection analytics.

---

## 🚀 Key Features

### 👥 For Citizens
- **Smart Discovery**: Search and filter through 142+ welfare schemes with responsive category tags and real-time eligibility status checks.
- **Dynamic Application Portal**: Multi-step application submission workflow with automatic state/district cascading dropdowns, drag-and-drop document upload zones, and declarations.
- **Live Status Tracker**: Visual status timeline displaying actual approval stages, pending verifications, and custom remarks left by reviewing officers.
- **Personalized Profile & Security Settings**: Manage contact details, upload identity documents, verify completion rate, configure notifications, adjust security settings, or delete your account.

### 👮 For Welfare Officers
- **Welfare Review Dashboard**: Clear indicators for pending, approved, and rejected applications.
- **AI-Powered Fraud Intelligence**: Automatic flagging of suspicious duplicates or income mismatch anomalies with dedicated risk assessment ratings (e.g., *Fraud Risk Score: 12/100*).
- **Direct Application Audit**: Review applicant details, audit documents, write custom feedback remarks, and execute instant Approvals or Rejections.

### 👑 For Administrators
- **Executive Analytics Overview**: Visual performance charts monitoring cumulative applications, monthly disbursement trends (₹ Cr), and regional distribution.
- **District Performance Rankings**: Structured comparative metrics displaying total applications and approval rates across administrative sectors.

---

## 🛠️ Tech Stack & Compliance
- **HTML5**: Structured semantic markup.
- **Tailwind CSS**: Modern styled responsive utilities (loaded via official CDN).
- **Vanilla JavaScript**: Pure ES6 logic for state rendering, search queries, custom timeline visualizations, and data manipulation.
- **No Heavy Frameworks / UI Libraries**: Zero usage of React, Vue, Angular, Bootstrap, jQuery, or Chart.js libraries to comply with constraints.

---

## 📁 Repository Structure
```bash
SIH frontend design/
├── README.md              # Project documentation
├── shared.js              # Central module (Gov bar, Navbar, Sidebar, Canvas charts, global dummy store)
├── index.html             # Main portal landing page
├── login.html             # Multi-role authentication (Citizen, Officer, Admin)
├── register.html          # Citizen registration with validation
├── dashboard.html         # Citizen dashboard & quick actions
├── schemes.html           # Scheme database with advanced category filters
├── scheme-details.html    # In-depth scheme tabs (Overview, Eligibility, How to Apply)
├── apply.html             # Multi-step application wizard with file uploads
├── status.html            # Visual live application status tracker
├── officer.html           # Officer panel (Fraud assessment, application reviews)
├── admin.html             # Admin metrics panel
├── analytics.html         # Analytics deep-dive report
├── profile.html           # User profile & document uploads
└── settings.html          # Notifications & account preferences
```

---

## ⚙️ Running Locally
1. Clone this repository:
   ```bash
   git clone https://github.com/vishwkant/IWDP-gov.in.git
   ```
2. Navigate to the project directory:
   ```bash
   cd IWDP-gov.in
   ```
3. Open `index.html` directly in any web browser (Chrome, Firefox, Edge, Safari):
   ```bash
   # On Windows (PowerShell)
   Start-Process index.html
   
   # On macOS
   open index.html
   ```

---

## 🔑 Demo Credentials
For testing convenience, use the **Demo Credentials** buttons on the Login page to auto-fill configurations for:
- **Citizen**: `rajesh.kumar@email.com` / Password: `password`
- **Welfare Officer**: `officer@iwdp.gov.in` / Password: `password`
- **Platform Admin**: `admin@iwdp.gov.in` / Password: `password`
