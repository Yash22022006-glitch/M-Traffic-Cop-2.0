# 🚦 M-TRAFFIC COP
## AI-Powered Traffic Enforcement, Accident Detection & Emergency Response Platform

M-TRAFFIC COP is a community-powered AI road safety platform that combines traffic enforcement, accident detection, emergency response, crowdsourced reporting, and digital evidence management into a single smart city system.

The platform transforms smartphones and connected cameras into intelligent traffic monitoring devices capable of detecting traffic violations, detecting accidents in real time, filing digital cases automatically, providing emergency SOS functionality, and helping users locate nearby emergency services.

---

## 📱 Project Overview
Urban traffic management and emergency response systems often rely on expensive CCTV infrastructure and manual monitoring, which limits coverage and response time. M-TRAFFIC COP provides a scalable, low-cost solution using smartphones, AI, and cloud systems to improve road safety and emergency response efficiency.

This system supports:
- Traffic violation detection
- Accident detection
- Emergency SOS alerts
- Crowdsourced violation reporting
- Dashcam mode using smartphone
- Admin analytics dashboard
- Public traffic safety dashboard
- Insurance and legal digital evidence export

---

## 👥 User Roles

### 🚓 Police / 👤 Citizen (User)
- AI-based traffic violation detection using camera
- Crowdsourced violation reporting
- Manual case filing
- Case history and filtering
- Emergency SOS with location sharing
- Nearby emergency services finder
- Multilingual voice chatbot
- Dashcam mode for passive monitoring
- Real-time accident detection and alerts

### 🛠 Admin
- View and filter all cases
- Monitor police activity
- Analytics and heatmaps
- Violation statistics
- Emergency statistics
- Public traffic dashboard
- System management and instructions

---

## 📲 Mobile App Modules
1. Camera Detection
2. Crowdsourced Reporting
3. Manual Case Filing
4. Case History
5. Chatbot Assistant
6. Emergency SOS
7. Dashcam Mode
8. Nearby Emergency Services

---

## 🧠 Core Features
- AI Traffic Violation Detection
- Automatic Case Filing
- Crowdsourced Violation Reporting
- Real-Time Accident Detection
- Emergency SOS System
- Ambulance Alert System
- Nearby Emergency Services Finder
- Dashcam Mode
- Insurance & Legal Evidence Export
- Public Traffic Dashboard
- Offline Mode Support
- Notifications
- GPS Location Tagging
- Number Plate Recognition
- Admin Dashboard
- Analytics & Heatmap

---

## 🏗 System Architecture
The system consists of:
- Mobile Application (Android)
- AI Detection Engine
- Backend Server
- Database
- Admin Web Dashboard
- Public Traffic Dashboard
- Emergency Services Integration
- CCTV Integration
- Analytics Engine

Workflow:
1. Camera or CCTV captures traffic video
2. AI detects violation or accident
3. Evidence captured with GPS and timestamp
4. Case generated and stored
5. Admin dashboard updated
6. Analytics and heatmaps updated
7. Accident detection triggers SOS and ambulance alerts
8. Cases exportable for insurance/legal use

---

## 🗄 Database Entities
- Users
- Police
- Admin
- Cases
- AccidentEvents
- EmergencyContacts
- Notifications
- Services (Hospitals, Police Stations, etc.)
- AnalyticsData
- InsuranceLegalExports
- CCTVSources

---

## 🛠 Technology Stack
### Mobile
- Android (Kotlin)
- CameraX API
- GPS Location Services

### AI / Computer Vision
- YOLO Object Detection
- TensorFlow Lite
- OpenCV
- Number Plate Recognition (OCR)

### Backend
- Node.js / FastAPI
- REST APIs

### Database
- MySQL / MongoDB

### Dashboard
- React.js / Web Dashboard
- Heatmap & Analytics

### Other
- Firebase Notifications
- Google Maps / OpenStreetMap
- PDF Report Generation

---

## 📊 Analytics Features
- Violation Heatmap
- Accident Heatmap
- Time-based Graphs
- Location-based Graphs
- Officer Activity Graphs
- Violation Trends
- Emergency Response Statistics
- Road Safety Scores

---

## 💼 Business Model
- Government licensing (Traffic Departments)
- Insurance companies (Digital evidence reports)
- Legal firms (Case documentation)
- Smart city analytics dashboard subscription
- Data API for research and planning

---

## 🎯 Project Goal
To create a unified, community-powered platform for traffic enforcement, accident detection, emergency response, and road safety analytics using mobile devices and artificial intelligence, reducing infrastructure cost and improving road safety and emergency response time.

---

## 🚀 Vision
**Turn any smartphone into a community-powered, AI-driven traffic enforcement, accident detection, and emergency response system.**

---

## 📌 Future Enhancements
- Predictive accident risk zones
- Traffic congestion prediction
- Integration with traffic signals
- Automatic challan system
- Multi-language support
- Government database integration
- Smart city integration
- Driver behavior scoring system

---

## 👨‍💻 Project Status
Prototype / MVP Development Stage

---

## 📄 License
This project is intended for research, smart city development, and road safety innovation.




<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/7bf31999-9343-4d1c-8dfd-a9fccedf5980

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
