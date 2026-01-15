# 🛍️ E-commerce Web Application (MERN Stack)

This is a full-stack e-commerce web application built using the **MERN Stack** (MongoDB, Express.js, React, Node.js). It supports customer shopping, a cart system, and a separate admin panel for managing products.

---

## 🚀 Key Features
* **User Authentication:** Sign up and Login functionality.
* **Product Browsing:** View latest and popular products.
* **Shopping Cart:** Add products to cart and checkout.
* **Admin Dashboard:** Add and remove products easily.
* **Responsive Design:** Works on both Desktop and Mobile.

---

## 🛠️ Tech Stack
* **Frontend:** React.js
* **Backend:** Node.js, Express.js
* **Database:** MongoDB
* **Tools:** VS Code, Git

---

## 📂 Project Structure
This project is divided into three main folders:
* `frontend/` - The User Interface (Website).
* `backend/` - The Server and Database connection.
* `admin/` - The Admin Dashboard.

---

## ⚙️ How to Run Locally (Step-by-Step)

Follow these instructions to set up the project on your computer.

### 1. Prerequisites
Make sure you have **Node.js** installed on your machine.

### 2. Setup the Backend
The backend connects to the database.

1.  Open a terminal and navigate to the backend folder:
    ```bash
    cd backend
    ```
2.  Install the necessary libraries:
    ```bash
    npm install
    ```
3.  **Configure Database:**
    * Create a file named `.env` inside the `backend` folder.
    * Add your MongoDB Connection String inside it like this:
        ```env
        MONGO_URL=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/ecommerce
        ```
        *(Note: Replace `<username>`, `<password>`, and the link with your actual MongoDB Atlas credentials.)*

4.  Start the Backend Server:
    ```bash
    node index.js
    ```
    *(You should see a message like "Server Running on Port 4000")*

---

### 3. Setup the Frontend (User App)
This runs the main shopping website.

1.  Open a **new** terminal (do not close the backend terminal).
2.  Navigate to the frontend folder:
    ```bash
    cd frontend
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```
4.  Start the website:
    ```bash
    npm start
    ```
    *(The website should open automatically in your browser.)*

---

### 4. Setup the Admin Panel
This runs the dashboard to manage products.

1.  Open another **new** terminal.
2.  Navigate to the admin folder:
    ```bash
    cd admin
    ```
3.  Install dependencies:
    ```bash
    npm install
    ```
4.  Start the admin panel:
    ```bash
    npm run dev
    ```

---

## 🐛 Troubleshooting
* **"Authentication Failed" or "ENOTFOUND" Error:** Check your internet connection and make sure the MongoDB connection string in the `.env` or `index.js` file is correct.
* **"Module not found":** Make sure you ran `npm install` in the correct folder (backend, frontend, or admin).

---

### 👨‍💻 Author
Himesh Isanka - Full Stack Developer