# Emergency Records Hub - Comprehensive Documentation

## 1. Overview
The Emergency Records Hub is a real-time tracking and management system designed for Local Disaster Risk Reduction and Management Offices (LDRRMO). It centralizes the logging of ambulance trips and incident reports, providing a unified dashboard for emergency responders.

## 2. Key Features
*   **Real-Time Synchronization**: Powered by Firebase Firestore, ensuring all devices see the same data instantly.
*   **Dual Record Tracking**: Dedicated modules for Ambulance Trips and Incident Reports.
*   **Dispatcher Dashboard**: View records in Table, Weekly, or Monthly calendar formats.
*   **Patient Application System**: Public-facing form accessible via QR code for ambulance scheduling.
*   **Driver Directory**: Centralized list of drivers with quick-action notification buttons for Viber and WhatsApp.
*   **Automated Statistics**: Visual charts and metrics for monthly trends and record distribution.
*   **Audit Trail**: Automatic tracking of encoder names and Philippine Standard Time (PHT) for every entry.

## 3. System Components
### Frontend
*   Single-Page Application (SPA) using HTML5, CSS3, and Vanilla JavaScript.
*   **Chart.js**: For data visualization.
*   **SheetJS (XLSX)**: For Excel data exports.
*   **QRCode.js**: For generating patient request links.

### Backend
*   **Firebase Firestore**: NoSQL cloud database for persistent, real-time storage.
*   **Timezone Management**: All timestamps are forced to `Asia/Manila` using `Intl.DateTimeFormat`.

## 4. Workflows
### Patient Request Workflow
1.  **QR Scan**: Patient scans the office QR code.
2.  **Form Submission**: Patient fills out details (Name, Contact, Address, Case, Schedule).
3.  **Notification**: Dispatcher sees a red badge on the "Applications" tab.
4.  **Review**: Dispatcher reviews contact details and requested schedule.
5.  **Action**: Dispatcher approves (assigns driver), reschedules, or denies the request.

### Emergency Logging Workflow
1.  **Input**: Encoder enters incident/trip details in the respective form.
2.  **Save**: Data is pushed to Firestore.
3.  **Sync**: All open dashboards update automatically without refreshing.
