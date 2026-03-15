# Forest Fire Monitoring and Control System (FFMCS)

A full-stack web application designed for monitoring, reporting, predicting, and managing forest fire incidents in real time. Built as a comprehensive BTech Final Year Major Project, it demonstrates end-to-end software development using a modern React & Spring Boot stack.

## Key Features

- **Role-Based Authentication (JWT)**: Admin, Forest Officer, and Public User roles with secure access paths.
- **Incident Reporting**: Real-time fire reporting supporting severity levels, geolocation, and optional image uploads.
- **Interactive Live Map**: Leaflet.js map tracking all reported incidents with color-coded severity markers (Red, Orange, Green).
- **Incident Management**: Admins and Officers can track, update statuses (Reported -> In Progress -> Controlled -> Resolved), and assign personnel.
- **Analytics Dashboard**: Visual charts powered by Chart.js summarizing system activity, incident status, and severity distributions.
- **Rule-Based Fire Risk Prediction**: Calculates risk assessment based on Temperature, Humidity, Wind Speed, and Dryness levels.
- **Real-Time Alerts**: Displays immediate notifications for High-Severity fire triggers.

---

## Technology Stack

- **Frontend**: React.js (Vite), Tailwind CSS, React Router, Axios, Chart.js, React Leaflet, Lucide React (Icons).
- **Backend**: Java 17+, Spring Boot 3.x, Spring Security, Spring Data JPA, Lombok.
- **Database**: MySQL 8.
- **Authentication**: JSON Web Tokens (JWT).

---

## Setup & Run Instructions

### 1. Database Setup

1. Open your MySQL client (e.g., MySQL Workbench).
2. Execute the provided script to create the DB and populate it with sample data:
   ```bash
   source sample_data.sql
   ```
   *(Alternatively, copy and paste the contents of `sample_data.sql` into a MySQL query editor and execute it).*
3. The database is named `forest_fire_db`.

### 2. Backend Setup (Spring Boot)

1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Verify MySQL credentials in `src/main/resources/application.properties`. Update `spring.datasource.username` and `spring.datasource.password` if they differ from your local MySQL setup (Default in properties is root/root).
3. Build and run the Spring Boot application using Maven:
   ```bash
   ./mvnw spring-boot:run
   ```
   *(Or run the `ForestFireSystemApplication` main class from your IDE).*
4. The backend will start on `http://localhost:8080`.

### 3. Frontend Setup (React/Vite)

1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install the required Node dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. The frontend will start typically on `http://localhost:5173`.

---

## Project Structure Highlights

- `backend/src/main/java/com/ffmcs/controller/`: Contains the REST API definitions for routing frontend requests to backend logic.
- `backend/src/main/java/com/ffmcs/security/`: Contains JWT Token generation and Security Filter Chains.
- `frontend/src/pages/`: Contains all main views (Dashboard, Map, Analytics, Auth Pages).
- `frontend/src/services/`: Contains Axios API wrappers for fetching data.
- `frontend/src/components/`: Reusable Tailwind styled components (Navbar, Sidebar, AlertBanner).

## Default Test Credentials (From Sample Data)

Use these to test the application. The password for all accounts is: `password`

- **Admin Account**: `admin@ffmcs.com`
- **Forest Officer**: `officer1@ffmcs.com`
- **Public User**: `public@user.com`

## Future Enhancements (For Presentation/Viva)

If asked about how this project can be expanded in the real world:
- **IoT Sensor Integration**: Connecting real ESP32 sensors to feed temperature/humidity directly to the prediction endpoint.
- **Machine Learning**: Replacing the rule-based prediction engine with an actual trained ML model (Random Forest / Neural Network) hosted via a Python Flask microservice.
- **SMS/Email Notifications**: Integrating Twilio or AWS SES to notify officers automatically when an alert triggers.
- **Mobile Application**: Building a React Native app wrapper for field officers.
