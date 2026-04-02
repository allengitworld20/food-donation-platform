# Food Donation Platform

A full-stack web application that connects food donors with organizations in need, featuring a machine learning-powered demand prediction engine.

---

##  Overview

This platform allows individuals or businesses to donate surplus food and enables organizations to claim available donations efficiently. The system also includes a machine learning model that predicts food demand to support smarter distribution decisions.

---

##  Features

###  Authentication
- User signup and login
- Role-based access (Donor vs Organization)

### 🍽 Donation System
- Donors can create food donations
- Organizations can view and claim available donations
- Real-time updates of donation status

###  Machine Learning Prediction Engine
- Predicts food demand using regression models
- Built with Scikit-learn, Pandas, and NumPy
- Evaluated using MAE and MSE metrics

###  User Interface
- Clean, responsive UI built with React and Tailwind CSS
- Dashboard with role-specific functionality

---

## Machine Learning Details

- Model: Linear Regression
- Features:
  - Quantity
  - Location (encoded)
  - Time (hour of day)
- Metrics:
  - Mean Absolute Error (MAE)
  - Mean Squared Error (MSE)

---

## 🛠 Tech Stack

### Frontend
- React
- Tailwind CSS
- React Router

### Backend
- FastAPI
- SQLAlchemy
- PostgreSQL

### Machine Learning
- Scikit-learn
- Pandas
- NumPy

---

## 📂 Project Structure

``` id="y93clu"
food-donation-platform/
│
├── frontend/        # React frontend
├── server/          # FastAPI backend
│   ├── ml/          # ML model
│   ├── models/      # Database models
│   ├── schemas/     # Pydantic schemas
│   └── main.py      # API routes
