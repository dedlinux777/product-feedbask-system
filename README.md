# Product Feedback System

A full-stack web application designed to collect and manage product feedback, featuring a public interface for submissions and an admin dashboard for management.

## Features

* **Public Feedback Submission:** Users can submit feedback with a username, a rating (1-5 stars), a message, and specify the product and category.
* **Feedback Filtering:** Public feedback can be filtered by product category and star rating.
* **Admin Authentication:** Secure login/registration for administrators using JWT (JSON Web Tokens) and Bcryptjs for password hashing.
* **Admin Dashboard:** Protected route to view analytics (total feedback, average rating) and manage (edit/delete) all submitted feedback.

## Tech Stack

**Frontend:**
* React 19
* React Router DOM (v7)
* React-Bootstrap (Bootstrap 5)
* Axios

**Backend:**
* Node.js & Express 5.x
* MongoDB / Mongoose 8.x
* `dotenv` for configuration

## Prerequisites

* [Node.js](https://nodejs.org/en/) (LTS recommended)
* [MongoDB](https://www.mongodb.com/) instance (local or remote)

## Installation and Setup

### 1. Backend

1.  **Navigate** to the `backend` directory:
    ```bash
    cd backend
    ```
2.  **Install** dependencies:
    ```bash
    npm install
    ```
3.  **Configure:** Ensure your `.env` file is set up with your MongoDB URI and, optionally, an Unsplash API key for seeding:
    ```
    MONGO_URI=mongodb://127.0.0.1:27017/product_feedback
    UNSPLASH_ACCESS_KEY="YOUR_UNSPLASH_ACCESS_KEY_HERE"
    ```
4.  **Seed** the database with initial product and feedback data:
    ```bash
    npm run seed
    ```
5.  **Start** the server on port `5000`:
    ```bash
    node server.js
    ```

### 2. Frontend

1.  **Navigate** back to the project root and then into the `frontend` directory:
    ```bash
    cd ../frontend
    ```
2.  **Install** dependencies:
    ```bash
    npm install
    ```
3.  **Start** the development server:
    ```bash
    npm start
    ```
    The application will open at `http://localhost:3000`.

## Available Scripts

### Backend

| Script | Description |
| :--- | :--- |
| `node server.js` | Starts the Express backend server on port 5000. |
| `npm run seed` | Clears existing data and populates new products and sample feedback. |
| `npm run seed:drop` | Deletes all data from the database (products and feedback). |

### Frontend

| Script | Description |
| :--- | :--- |
| `npm start` | Runs the app in development mode. |
| `npm run build` | Creates a production build in the `build` folder. |
| `npm test` | Launches the test runner. |
