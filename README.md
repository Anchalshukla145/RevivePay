# RevivePay — AI-Powered Revenue Recovery Platform

[![RevivePay](https://img.shields.io/badge/RevivePay-AI%20Revenue%20Recovery-7C5CFC?style=for-the-badge)](https://github.com/Anchalshukla145/RevivePay)

RevivePay is a fully working, polished fintech web application MVP built for **automated payment failure recovery**. It detects failed checkouts, analyzes failure reasons using an AI-assisted recovery engine, validates recovery recommendations against deterministic safety policies, and executes mock payment retries to recover revenue that would otherwise be lost.

The platform follows a safety-first architecture:

```text
AI recommends → Policy validates → Payment service executes → Audit service records
```

All payment processing in the MVP is simulated using a mock payment gateway. No real money is moved.

---

## Features

* **Real-Time Failed Payment Monitoring**: Complete list of failed transactions categorized by payment status, failure reason, and risk level.

* **AI Recovery Analysis**: Mock AI reasoning engine providing failure explanations, recovery recommendations, confidence scores, and expected recovery amounts.

* **Deterministic Business Policies**: Safety policy engine validates every recommended recovery action and can override AI recommendations, such as escalating high-value payments for manual review.

* **Dynamic Recovery Rules**: Configure recovery-related business rules and thresholds through the settings interface.

* **User Authentication UI**: Dedicated Login and Signup interfaces providing a realistic SaaS onboarding experience for the MVP.

* **Revenue Recovery Dashboard**: Monitor Revenue at Risk, Recovered Revenue, Recovery Rate, Failed Payments, Active Recoveries, and recovery trends.

* **Mock Payment Gateway**: Simulates payment retry transactions with deterministic success and failure outcomes.

* **Recovery Execution Workflow**: Executes the complete recovery pipeline from AI analysis through policy validation and mock payment processing.

* **Chronological Activity Timeline**: Maintains an audit trail of recovery actions, payment results, timestamps, and system decisions.

* **Batch Recovery Simulation**: Runs the recovery pipeline across multiple eligible failed payments and dynamically updates dashboard metrics.

* **Responsive Fintech UI**: Modern light interface using soft lavender backgrounds, deep navy typography, purple accents, rounded cards, subtle shadows, and clean data visualization.

---

## Application Screenshots

### 1. Login

The RevivePay login interface provides a polished entry point into the merchant operations dashboard.

<img src="screenshots/Screenshot 2026-08-25 234826.png" alt="RevivePay Login" />
> **Screenshot Holder:** Add your Login page screenshot at `screenshots/login.png`.

---

### 2. Revenue Recovery Dashboard

The main dashboard gives merchants an immediate overview of revenue currently at risk and revenue already recovered.

<img src="screenshots/Screenshot 2026-08-25 234803.png" alt="RevivePay Dashboard" />
> **Screenshot Holder:** Add your Dashboard screenshot at `screenshots/dashboard.png`.

---

### 3. AI Payment Analysis

The payment analysis screen combines payment information, customer history, failure reasoning, AI recommendations, confidence, and expected recovery value.

<img src="screenshots/Screenshot 2026-08-25 234810.png" alt="AI Recovery Analysis" />
> **Screenshot Holder:** Add your Payment Analysis screenshot at `screenshots/payment-analysis.png`.

---

### 4. Recovery Execution

The recovery workflow demonstrates how RevivePay moves from AI recommendation to policy validation and finally to mock payment activity.

<img src="screenshots/Screenshot 2026-08-25 234819.png" alt="Recovery Execution" />
> **Screenshot Holder:** Add your Recovery Execution screenshot at `screenshots/recovery-execution.png`.

---

## Architecture

```text
React UI (Vite)
       │
       │ REST / JSON
       ▼
Spring Boot API
       │
       ├── Dashboard Service
       ├── Payment Service
       ├── Recovery Service
       │       │
       │       ├── AI Analysis
       │       ├── Recovery Decision
       │       ├── Policy Validation
       │       └── Mock Payment Gateway
       │
       └── Recovery Audit Service
               │
               ▼
          MySQL Database
```

### Technology Stack

* **Frontend**: React, Vite, JavaScript, React Router, Tailwind CSS, Recharts, Lucide React
* **Backend**: Java 17+/25, Spring Boot 3.3.2, Spring Web
* **Database**: MySQL
* **ORM**: Spring Data JPA, Hibernate
* **Build Tool**: Maven
* **Communication**: REST APIs / JSON
* **Payment Processing**: Mock Payment Gateway
* **AI Layer**: Mock AI Analysis Service

---

## Core Recovery Architecture

RevivePay separates AI reasoning from financial execution.

```text
                 Failed Payment
                       │
                       ▼
              Payment Analysis
                       │
                       ▼
                 AI Analysis
                       │
                       ▼
             Recovery Recommendation
                       │
                       ▼
              Policy Validation
                 │           │
              Approved     Rejected
                 │           │
                 ▼           ▼
         Mock Payment      Manual
            Service        Review
                 │
                 ▼
          Recovery Result
                 │
        ┌────────┴────────┐
        ▼                 ▼
 Update Revenue      Audit Activity
```

The most important architectural principle is:

```text
AI recommends.
Policy decides.
Payment service executes.
Audit service records.
```

---

## API Endpoints

### 1. Dashboard

* `GET /api/dashboard`: Retrieve dynamic dashboard metrics including Revenue at Risk, Recovered Revenue, Recovery Rate, Failed Payments, and Active Recoveries.

### 2. Payments

* `GET /api/payments`: Retrieve all payment records.
* `GET /api/payments/{id}`: Retrieve detailed payment information and associated customer history.

### 3. Settings Config

* `GET /api/settings`: Retrieve current recovery policy configuration and threshold values.
* `POST /api/settings`: Save updated recovery safety parameters.

### 4. Recovery Orchestration

* `POST /api/recovery/analyze/{paymentId}`: Analyze a failed payment and generate an AI recovery recommendation.

* `POST /api/recovery/execute/{paymentId}`: Execute the complete recovery workflow:

  **AI Analysis → Policy Check → Mock Payment Gateway → Update Status → Update Metrics → Log Activity**

* `GET /api/recovery/activity`: Retrieve recovery and audit activity.

* `POST /api/recovery/simulate`: Run batch recovery simulation across eligible failed payments.

### 5. Mock Payment Gateway

* `POST /api/mock-payment/retry`: Simulate a payment retry.

Example request:

```json
{
  "paymentId": "PAY_1021"
}
```

Example response:

```json
{
  "paymentId": "PAY_1021",
  "status": "SUCCESS",
  "message": "Payment recovered successfully",
  "recoveredAmount": 4999
}
```

---

## Running the Application

### Prerequisites

Install the following before running RevivePay:

* **Java 17 or higher**
* **Node.js 18 or higher**
* **npm**
* **Maven 3.x**
* **MySQL Server**
* **Git**

Verify your installations:

```bash
java --version
node --version
npm --version
mvn --version
mysql --version
git --version
```

---

## Downloading the Project

Clone the repository:

```bash
git clone https://github.com/Anchalshukla145/RevivePay.git
```

Navigate into the project:

```bash
cd RevivePay
```

Project structure:

```text
RevivePay/
│
├── frontend/
│
├── backend/
│
├── screenshots/
│   ├── login.png
│   ├── dashboard.png
│   ├── payment-analysis.png
│   └── recovery-execution.png
│
└── README.md
```

---

## Database Configuration

### 1. Start MySQL

Make sure MySQL is running locally on:

```text
localhost:3306
```

### 2. Create the Database

Create a database named:

```sql
CREATE DATABASE revivepay;
```

### 3. Configure Credentials

Open:

```text
backend/src/main/resources/application.properties
```

Configure:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/revivepay
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

Replace:

```text
YOUR_MYSQL_PASSWORD
```

with your local MySQL password.

---

## Running the Backend

Open a terminal and navigate to:

```bash
cd backend
```

Install/build the backend:

```bash
mvn clean package -DskipTests
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

Or run the generated JAR:

```bash
java -jar target/revivepay-backend-0.0.1-SNAPSHOT.jar
```

The backend will start at:

```text
http://localhost:8080/
```

API base URL:

```text
http://localhost:8080/api
```

---

## Running the Frontend

Open another terminal.

Navigate to:

```bash
cd frontend
```

Install all frontend dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

The frontend will normally be available at:

```text
http://localhost:5173/
```

Open the URL in your browser to access RevivePay.

---

## Frontend Dependencies

The project uses the following primary dependencies:

```bash
npm install react react-dom
npm install react-router-dom
npm install recharts
npm install lucide-react
```

Tailwind CSS is used for the application's styling and responsive UI.

---

## Demo Workflow

The complete RevivePay demo can be demonstrated in under two minutes.

### Step 1 — Login

Open:

```text
http://localhost:5173/
```

Enter the demo credentials or continue through the demo login interface.

---

### Step 2 — Dashboard

The dashboard displays:

```text
Revenue at Risk
Recovered Revenue
Recovery Rate
Failed Payments
Active Recoveries
```

The recovery trend and recent AI recovery activity are also displayed.

---

### Step 3 — Select Failed Payment

Navigate to:

```text
Payments
```

Select:

```text
PAY_1021
```

Example:

```text
Customer: Rahul Sharma
Amount: ₹4,999
Failure: Insufficient Funds
Risk: High
Status: Failed
```

---

### Step 4 — AI Analysis

Click:

```text
Analyze
```

RevivePay displays:

```text
AI Recovery Analysis

Failure Reason:
Insufficient funds

Recommended Action:
Retry after 6 hours

Confidence:
92%

Expected Recovery:
₹4,999
```

---

### Step 5 — Recover Revenue

Click:

```text
Recover Revenue
```

The system executes:

```text
AI Analysis
      ↓
Customer History
      ↓
Recovery Recommendation
      ↓
Safety Policy
      ↓
Mock Payment Gateway
      ↓
Payment Result
      ↓
Revenue Update
      ↓
Audit Log
```

---

### Step 6 — Recovery Result

Successful recovery:

```text
✓ Revenue Recovered

₹4,999

Payment PAY_1021 was successfully recovered.
```

The dashboard metrics are updated automatically.

---

### Step 7 — Activity Timeline

Navigate to:

```text
Recovery Activity
```

The newly completed recovery appears in the chronological audit trail.

---

## Recovery Rules

RevivePay uses deterministic business rules to validate recovery actions.

Example:

```text
INSUFFICIENT_FUNDS
        ↓
RETRY_LATER
```

```text
NETWORK_ERROR
        ↓
RETRY_NOW
```

```text
CARD_EXPIRED
        ↓
REQUEST_NEW_PAYMENT_METHOD
```

```text
BANK_DECLINED
        ↓
SEND_PAYMENT_REMINDER
```

High-value payments can be automatically escalated for manual review.

Example:

```text
Payment Amount > ₹50,000
             ↓
      Manual Review
```

This ensures that AI recommendations cannot directly trigger unrestricted financial actions.

---

## Sample Payment Data

The application contains realistic dummy payment records such as:

| Payment ID | Customer     |  Amount | Failure Reason     |
| ---------- | ------------ | ------: | ------------------ |
| PAY_1021   | Rahul Sharma |  ₹4,999 | Insufficient Funds |
| PAY_1022   | Priya Singh  |  ₹1,499 | Network Error      |
| PAY_1023   | Arjun Mehta  |  ₹9,999 | Card Expired       |
| PAY_1024   | Neha Kapoor  |  ₹2,499 | Bank Declined      |
| PAY_1025   | Rohan Gupta  |  ₹1,299 | Payment Timeout    |
| PAY_1026   | Aditi Shah   |  ₹7,499 | Insufficient Funds |
| PAY_1027   | Karan Verma  | ₹54,999 | Bank Declined      |
| PAY_1028   | Simran Kaur  |  ₹3,999 | Network Error      |
| PAY_1029   | Vivek Jain   |  ₹8,499 | Card Expired       |
| PAY_1030   | Meera Joshi  |  ₹2,999 | Insufficient Funds |

---

## Batch Recovery Simulation

RevivePay also provides:

```text
Run Recovery Simulation
```

The simulation demonstrates the complete recovery pipeline across multiple failed payments.

```text
Scanning failed payments...
        ↓
Payments detected
        ↓
Analyzing failures...
        ↓
Finding eligible recoveries...
        ↓
Running safety policies...
        ↓
Executing mock recoveries...
        ↓
Updating revenue metrics...
        ↓
Creating audit events...
        ↓
Recovery Complete
```

All transactions are simulated locally and no external payment gateway is contacted.

---

## Project Structure

```text
RevivePay/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   ├── dashboard/
│   │   │   ├── payments/
│   │   │   ├── recovery/
│   │   │   └── common/
│   │   │
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Payments.jsx
│   │   │   └── RecoveryActivity.jsx
│   │   │
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/com/revivepay/
│   │       │   ├── controller/
│   │       │   ├── service/
│   │       │   ├── model/
│   │       │   ├── dto/
│   │       │   ├── repository/
│   │       │   ├── config/
│   │       │   └── exception/
│   │       │
│   │       └── resources/
│   │           └── application.properties
│   │
│   └── pom.xml
│
├── screenshots/
│   ├── login.png
│   ├── dashboard.png
│   ├── payment-analysis.png
│   └── recovery-execution.png
│
└── README.md
```

---

## Safety & Design Philosophy

RevivePay is built around a simple principle:

> **AI should assist financial decision-making, not independently control financial execution.**

Therefore:

```text
AI Analysis
     ↓
Recommendation
     ↓
Deterministic Policy
     ↓
Approval / Rejection
     ↓
Mock Payment Execution
     ↓
Audit Trail
```

This architecture makes the system easier to understand, test, audit, and eventually extend toward real payment infrastructure.

---

## Future Scope

RevivePay can be extended with:

* Real Razorpay/payment gateway integration
* Production authentication and OAuth
* PostgreSQL/MySQL production deployment
* Predictive recovery probability
* Customer risk scoring
* AI-powered recovery timing
* Automated email/SMS reminders
* Smart retry scheduling
* Real-time payment monitoring
* Role-based access control
* Advanced analytics
* Cloud deployment

---

## Business Impact

Payment failure does not necessarily mean permanent revenue loss.

RevivePay transforms a failed transaction from:

```text
Payment Failed
      ↓
Revenue Lost
```

into:

```text
Payment Failed
      ↓
Understand Why
      ↓
Identify Recovery Opportunity
      ↓
Validate Safe Action
      ↓
Attempt Recovery
      ↓
Revenue Recovered
```

### **RevivePay turns failed payments into recovery opportunities.**

---

## Built For

**Fintech Hackathon — AI Revenue Recovery**

**Focus Areas:**

`AI` • `FinTech` • `Revenue Recovery` • `Automation` • `React` • `Spring Boot` • `MySQL` • `REST APIs`

---

## RevivePay

### **Recover Lost Revenue. Automatically.**

A polished fintech MVP demonstrating how AI-assisted reasoning, deterministic business policies, mock payment execution, and auditability can work together to create a safe and practical revenue recovery platform.
