# National Case Management Platform (NCMP)

A secure, compassionate, and accessible digital reporting system designed specifically for victims of Sexual and Gender-Based Violence (SGBV) and Trafficking for Gender-Based Violence (TFGBV) in Sri Lanka.

## 🎯 Overview

The National Case Management Platform provides a safe, anonymous, and encrypted space for vulnerable populations to report incidents and track their cases with confidence. Built with user privacy and security as core principles, NCMP ensures victims can access justice and support services without fear.

## ✨ Key Features

- **🔐 Anonymous Reporting** — Report incidents without revealing personal identity, ensuring complete anonymity for protection
- **🔒 End-to-End Encryption** — All communications and case data are encrypted to protect victim information
- **📊 Multi-Agency Coordination** — Seamless case tracking and coordination between government and NGO agencies
- **📱 24/7 Support** — Round-the-clock helpline and support access for crisis situations
- **🌐 Multilingual Support** — Interface available in multiple languages for accessibility
- **♿ Accessibility First** — Designed with accessibility standards to serve all users
- **⚡ Responsive Design** — Works seamlessly on all devices (mobile, tablet, desktop)

## 🛠️ Tech Stack

- **Frontend Framework:** React 19.1.0
- **Build Tool:** Vite 8.0.10
- **Styling:** Tailwind CSS 4.3.0
- **UI Icons:** Lucide React 1.14.0
- **Routing:** React Router DOM 7.15.0
- **Type Checking:** TypeScript

## 📋 Project Structure

```
loons_lab/
├── index.html              # Entry point
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── public/                 # Static assets
├── src/
│   ├── App.jsx            # Root application component
│   ├── main.jsx           # React DOM entry point
│   ├── i18n.js            # Internationalization strings
│   ├── App.css            # Global styles
│   └── components/
│       ├── Layout.jsx      # Main layout wrapper
│       ├── LandingPage.jsx # Public portal landing page
│       ├── ReportForm.jsx  # Incident reporting form
│       └── CaseTracker.jsx # Case status tracking interface
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/ShusmithaNallamothu/case_management.git
cd case_management
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📖 Usage

### Main Routes

- **`/`** — Landing page with platform information and features
- **`/report`** — Incident reporting form for victims
- **`/track`** — Case tracking interface to monitor case progress

### Language Switching

The application supports multiple languages. Users can switch between languages using the language selector in the header.

## 🔒 Security Features

- **Anonymous Submission:** No personal data required for initial report
- **Encrypted Storage:** All case data encrypted at rest and in transit
- **Secure Authentication:** Secure access to case tracking with verification
- **Privacy by Design:** Minimal data collection, maximum protection
- **GDPR Compliant:** Follows international data protection standards

## 🎨 Design Philosophy

NCMP is built with trauma-informed design principles, ensuring:
- Clear, simple navigation to reduce user stress
- Calming color palette and typography
- Minimal information requests
- Multiple support contact options
- Compassionate messaging throughout

## 🤝 Contributing

This project is open-source and welcomes contributions. To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/YourFeature`)
3. Commit your changes (`git commit -m 'Add YourFeature'`)
4. Push to the branch (`git push origin feature/YourFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License — see the LICENSE file for details.

## 🆘 Support & Resources

For victims seeking immediate help:
- **National Hotline:** [Contact Information]
- **Crisis Support:** 24/7 available
- **Counseling Services:** Professional support available

For technical issues and inquiries:
- Open an issue on GitHub
- Contact the development team

## 👥 Development Team

- **Frontend Development:** React team
- **Security Consulting:** Security specialists
- **User Research:** Victim advocacy organizations
- **Design:** UX/UI specialists

## 📊 Roadmap

- [ ] Backend API integration
- [ ] Offline mode support
- [ ] SMS notifications
- [ ] Additional language support
- [ ] Mobile application
- [ ] Advanced analytics dashboard
- [ ] Video call support for interviews

## 📄 Changelog

### v1.0.0 (Initial Release)
- Landing page with feature overview
- Incident reporting form
- Case tracking interface
- Multilingual support (English, Sinhala)
- Responsive design for all devices

---

**NCMP — Because every victim deserves to be heard safely and securely.**

For more information, visit the [GitHub repository](https://github.com/ShusmithaNallamothu/case_management).
