# E-Commerce Platform

A full-stack e-commerce web application built with **React 19**, **Redux Toolkit**, **Node.js**, **Express**, **MongoDB**, and **Cloudinary** for product images. Users can browse products, add items to their cart, and manage their account.

---

## **Features**

### Frontend (React)
- Responsive product listing with category filter
- Product cards with images (Cloudinary hosted)
- Add to cart, remove from cart, and update quantity
- Cart persists per user after login/logout
- User authentication: Signup, Login, Logout
- React + Redux for state management
- Material-UI for styling

### Backend (Node.js + Express)
- REST API with routes:
  - `/api/items` → fetch products
  - `/api/cart` → add, remove, update items per user
  - `/api/auth` → signup, login
- JWT authentication
- MongoDB database
- Cloudinary integration for product images

---

## **Tech Stack**

- **Frontend:** React 19, Redux Toolkit, Axios, Material-UI, React Router
- **Backend:** Node.js 20.x, Express
- **Database:** MongoDB Atlas
- **Cloud Storage:** Cloudinary
- **Authentication:** JWT

  
## **Backend Setup**
-cd backend
-npm install
-node app.js

## **Frontend Setup**
 -cd frontend
 -npm install
 -npm start
