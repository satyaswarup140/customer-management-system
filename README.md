# Customer Management System

A full-stack **Customer Management System** built with **React.js (frontend)** and **Node.js + Express.js (backend)**.  
It allows users to manage customer records with features like **Add, Edit, View, and Delete**.

---

## 🚀 Features
- Add a new customer with details
- View customer list
- Edit customer information
- Delete customers
- Responsive and clean UI with CSS styling
- API integration with Express backend

---

## 🏗️ Project Structure

### Frontend (`/frontend`)
- **React.js** with functional components
- Pages:
  - `CustomerListPage.js` → Displays list of customers
  - `CustomerDetailPage.js` → Shows details of a single customer
  - `CustomerFormPage.js` → Add/Edit customer form
- **Services**
  - `services/api.js` → Handles all API calls to backend

### Backend (`/backend`)
- **Node.js + Express.js**
- Routes:
  - `GET /api/customers` → Get all customers
  - `GET /api/customers/:id` → Get customer by ID
  - `POST /api/customers` → Add a new customer
  - `PUT /api/customers/:id` → Update a customer
  - `DELETE /api/customers/:id` → Delete a customer
- Uses **MongoDB/MySQL** (depending on your setup)

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
git clone <repo-url>
cd customer-management-system

2️⃣ Backend Setup
cd backend
npm install
npm start

Backend will run at: http://localhost:5000

3️⃣ Frontend Setup
cd frontend
npm install
npm start

Frontend will run at: http://localhost:3000

🔗 API Endpoints

| Method | Endpoint             | Description        |
| ------ | -------------------- | ------------------ |
| GET    | `/api/customers`     | Get all customers  |
| GET    | `/api/customers/:id` | Get customer by ID |
| POST   | `/api/customers`     | Add new customer   |
| PUT    | `/api/customers/:id` | Update customer    |
| DELETE | `/api/customers/:id` | Delete customer    |

🛠️ Tech Stack

. Frontend: React.js, Axios, CSS 
. Backend: Node.js, Express.js
. Database: MongoDB / MySQL
. Tools: ESLint, Nodemon, Postman
