# 🩺 Doctor Appointment Booking Application

A full-stack **Doctor Appointment Booking System** that allows patients to book appointments with doctors and doctors to manage their schedules. The project demonstrates **role-based access**, **appointment workflows**, and **core business logic** using **Node.js, Express, MongoDB, HTML, CSS, and JavaScript**.

---

## 🚀 Features

### 👨‍⚕️ Doctor

* Secure login
* View upcoming appointments
* Cancel appointments
* Manage availability (video consultation ON / OFF)

### 🧑‍⚕️ Patient

* Secure login
* View upcoming appointments
* Book appointments with available doctors
* Cancel booked appointments

### 🧠 Business Logic Implemented

* Role-based access (Doctor vs Patient)
* Appointment booking and cancellation workflow
* Authentication checks before dashboard access
* Doctor availability control
* Separate dashboards for Doctor and Patient

---

## 🛠️ Tech Stack

### Frontend

* HTML
* CSS
* JavaScript

### Backend

* Node.js
* Express.js

### Database

* MongoDB (Local / MongoDB Compass)

---

## 📁 Project Structure

```
project-root/
│
├── backend/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── index.js
│   └── .env
│
├── frontend/
│   ├── view/
│   │   ├── index.html
│   │   ├── signin.html
│   │   ├── signup.html
│   │   ├── doctorDashboard.html
│   │   └── patientDashboard.html
│   ├── js/
│   └── style/
│
├── package.json
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Prerequisites

Make sure you have the following installed:

* **Node.js (LTS)**
* **MongoDB Community Server**
* **VS Code**

---

### 2️⃣ Clone or Download Project

```bash
git clone <repository-url>
```

OR download the ZIP and extract it.

---

### 3️⃣ Install Dependencies

Open terminal in the project root:

```bash
npm install
```

---

### 4️⃣ Configure Environment Variables

Create a `.env` file in the backend root:

```env
PORT=5001
MONGO_URL=mongodb://127.0.0.1:27017/doctorApp
```

---

### 5️⃣ Start MongoDB

* Open **MongoDB Compass**
* Click **Connect**

---

### 6️⃣ Run Backend Server

```bash
npm start
```

OR

```bash
nodemon index.js
```

Expected output:

```
Server running on http://localhost:5001
MongoDB connected
```

---

### 7️⃣ Run Frontend

* Open `index.html`
* Use **Live Server** in VS Code

---

## 🔗 API Endpoints

### Doctor

* `GET /doctors/all`
* `GET /doctors/getdoctor/:id`
* `PATCH /doctors/update/:id`

### Appointments

* `POST /appointments/add`
* `GET /appointments/docapp/:doctorId`
* `GET /appointments/patapp/:patientId`
* `DELETE /appointments/delete/:appointmentId`

---

## ❌ Known Limitations

* No double-booking prevention
* No appointment approval workflow
* No payment integration
* No notification system

---

## 🌱 Future Enhancements

* Appointment status (Pending / Approved / Cancelled)
* Time-slot conflict validation
* Doctor approval before confirmation
* Payment gateway integration
* Email / SMS notifications

---

## 🎯 Learning Outcomes

* Full-stack application structure
* REST API design
* MongoDB CRUD operations
* Business logic implementation
* Role-based dashboard handling

---

## 👨‍💻 Author

**Allu Venkata Sai**
Aspiring Full-Stack Developer | Java | JavaScript | MERN

---

## ⭐ If you like this project

Give it a ⭐ on GitHub and feel free to fork and enhance it!

---

Happy Coding 🚀
