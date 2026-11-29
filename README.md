# 🏥 MediCare+ | Multi-Role Telemedicine & Pharmacy Management System

A full-stack, role-based Telemedicine Clinic & Smart Pharmacy web application designed to streamline remote healthcare consultations, digital prescriptions, and automated pharmacy inventory balancing.

🔗 **Live Demo:** [https://telemedicine-clinic-system.vercel.app](https://telemedicine-clinic-system.vercel.app)

## ✨ Key Features by Role

### 1. 👤 Patient Portal (`patient.html`)
* **Specialist Channeling:** Browse and filter doctors by specialty (Cardiologist, General Physician, Dermatologist, Pediatrician, Neurologist) and book appointments.
* **Health & Medicine History:** View past diagnoses, prescribed dosages, and live clinic queue token numbers.
* **Medical Reports Vault:** Upload and organize lab reports, ECGs, and scans.
* **Telemedicine Video Room:** Join encrypted live video consultations via Jitsi Meet integration.

### 2. 🩺 Doctor Portal (`doctor.html`)
* **Daily Schedule & Queue:** Monitor scheduled patients, arrival times, and live token order.
* **Digital E-Prescriptions:** Issue prescriptions directly linked to available pharmacy stock.
* **Live Stock Visibility:** Check real-time medicine availability before prescribing.

### 3. 💊 Pharmacist Portal (`pharmacist.html`)
* **Balanced Store Inventory:** Track total medicine stock, unit prices, and overall store valuation.
* **Low-Stock Alerts:** Automatic warnings when medicines drop below reorder levels.
* **One-Click Dispensing:** Dispensing a prescription automatically deducts the quantity and balances store inventory.

### 4. 🛡️ Admin Control Center (`admin.html`)
* **Complete Pharmacy Analytics:** Real-time overview of total stock, low-stock alerts, and store valuation.
* **Doctors & Patients Directory:** Monitor registered specialists and patient records across the clinic.

## 🛠️ Tech Stack
* **Frontend:** HTML5, Tailwind CSS, Vanilla JavaScript
* **Backend & Database:** Supabase (PostgreSQL, Authentication, Row-Level Security)
* **Video Conferencing:** Jitsi Meet Embed API
* **Deployment:** Vercel
