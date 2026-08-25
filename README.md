# RevivePay — AI-Powered Revenue Recovery Platform

RevivePay is a fully working, polished fintech web application MVP built for automated payment failure recovery. It detects failed checkouts, conducts AI diagnostics, validates recovery tactics against safety policies, and retries payment transactions to capture revenue that would otherwise be lost.

## Features

- **Real-Time Failed Payment Monitoring**: Complete list view of transaction failures categorized by cause and risk levels.
- **AI Recovery Analysis**: Mock AI reasoning engine providing failure cause summaries, recovery suggestions, and confidence scores.
- **Deterministic Business Policies**: Compliance engine that overrides recovery recommendations (e.g. escalating payments exceeding a threshold limit to manual review).
- **Settings Dashboard & Dynamic Rules**: Edit safety policy threshold limits dynamically. The policies engine adjusts retry limits immediately.
- **User Authentication**: Secure landing page redirects with custom Login and Signup card templates featuring floating graphics.
- **Dreamy Visual Layouts**: Glassmorphism dashboard cards and pages colored in soft lavender and purple gradient meshes.
- **Mock Payment Gateway**: Simulates payment retry transactions.
- **Chronological Timeline Activity**: Fully logged audit trail of all automated recovery trials and safety checks.
- **Batch Recovery Simulation**: Runs the recovery pipeline in batch across all failed transactions, dynamically updating metrics.

---

## Architecture

```text
React UI (Vite) ──[REST/JSON]──> Spring Boot API ──> Services ──> MySQL Database (Spring Data JPA)
```

- **Frontend**: React, React Router, Tailwind CSS, Recharts, Lucide Icons
- **Backend**: Java 17/25, Spring Boot 3.3.2, Spring Data JPA, Hibernate, MySQL Connector

---

## API Endpoints

### 1. Dashboard
- `GET /api/dashboard`: Retrieve dynamic overview metrics (Revenue at Risk, Recovered Revenue, Recovery Rate, etc.).

### 2. Payments
- `GET /api/payments`: Retrieve all transaction records in the database.
- `GET /api/payments/{id}`: Retrieve detailed checkout payload and linked customer payment history.

### 3. Settings Config
- `GET /api/settings`: Fetch current manual review threshold limits and auto-retry toggles.
- `POST /api/settings`: Save updated safety parameters in the MySQL database.

### 4. Recovery Orchestration
- `POST /api/recovery/analyze/{paymentId}`: Conduct mock AI failure diagnostics and receive recovery suggestions.
- `POST /api/recovery/execute/{paymentId}`: Run execution flow: **AI analysis → Policy check → Mock payment gateway execution → Update status & metrics → Log activity**.
- `GET /api/recovery/activity`: Fetch all recent activity logs for the timeline audit trail.
- `POST /api/recovery/simulate`: Run automated recovery in batch across all eligible failed checkouts.

---

## Running the Application

### Prerequisites
- MySQL server running locally on port `3306`
- Java 17 or higher
- Node.js 18 or higher (with npm)
- Maven 3.x

### Database Credentials Config
1. Create a MySQL database named `revivepay` (or let the connection string initialize it automatically).
2. Configure credentials in [application.properties](file:///d:/RevivePay/backend/src/main/resources/application.properties):
   ```properties
   spring.datasource.username=root
   spring.datasource.password=YOUR_MYSQL_PASSWORD
   ```

### Running the Backend
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Compile and package:
   ```bash
   mvn-java25 clean package -DskipTests
   ```
3. Launch the JAR:
   ```bash
   java -jar target/revivepay-backend-0.0.1-SNAPSHOT.jar
   ```
4. The server will start on `http://localhost:8080/` and auto-initialize tables.

### Running the Frontend
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite dev server:
   ```bash
   npm run dev
   ```
4. Navigate to `http://localhost:5173/` to log in and access the merchant dashboard.
