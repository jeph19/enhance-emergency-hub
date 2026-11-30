# Emergency Records Hub

## Overview

Emergency Records Hub is a real-time emergency incident tracking and management system with Firebase Firestore backend. The system enables emergency response teams to log, track, and analyze ambulance calls and incidents through an intuitive interface. It provides comprehensive record management with calendar views, search capabilities, data export functionality, encoder tracking, and statistical analysis dashboards with visual charts. The application features real-time synchronization across devices and includes audit trails for all record entries.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Single-Page Application (SPA) Pattern**
- The application uses a tab-based navigation system where different views (Records, Calendar, Statistics) are toggled via JavaScript DOM manipulation
- All functionality is contained within a single HTML file (`emergency_hub_enhanced.html`) with embedded CSS and JavaScript
- View switching is handled through active state management on navigation buttons, showing/hiding corresponding content sections

**Real-Time Data Management**
- **Problem**: Need for persistent data storage with multi-device synchronization
- **Solution**: Firebase Firestore for cloud-based real-time data storage
- **Rationale**: Enables real-time synchronization across devices, automatic backup, and multi-user access
- **Benefits**: Cloud persistence, real-time updates, scalability, and automatic data synchronization

**State Management**
- In-memory JavaScript arrays hold the current session's records (ambulance calls and incidents)
- Data is synchronized in real-time via Firestore onSnapshot listeners
- Automatic UI updates when data changes in the cloud database
- Form state is managed through standard HTML form elements with JavaScript event handlers

### Data Layer

**Storage Schema**
- Two primary data entities stored in Firestore as documents in 'records' collection:
  - **Ambulance records**: Dispatch records with fields for date, time, patient info, location, driver, and encoder tracking
  - **Incident records**: Reports with date, time, victims, injuries, responders, actions, and encoder tracking
- Each record includes:
  - Unique Firestore document ID for identification
  - `type` field ('ambulance' or 'incident') for filtering
  - `encoded_by`: Name of person who created the record
  - `date_encoded` and `time_encoded`: Automatic timestamp in Philippine Time (Asia/Manila) when record was created

**Data Model Design**
- **Problem**: Need to track two related but distinct emergency event types with audit trails
- **Solution**: Separate record types (ambulance vs incident) with shared common fields and encoder tracking
- **Rationale**: Type separation allows for specific fields while encoder tracking provides accountability and audit capabilities
- **Benefits**: Clear domain modeling, real-time sync, and complete audit trail for all records

### UI/UX Architecture

**Responsive Design Pattern**
- CSS Flexbox and CSS Grid for layout (calendar view uses 7-column grid for week display)
- Mobile-first approach with flexible wrapping containers
- Viewport meta tag ensures proper mobile rendering

**Component-Based Structure**
- Reusable toast notification system for user feedback (success/warning/error states)
- Tabular data display with sticky headers for long lists
- Calendar day cells as self-contained components rendering multiple records

**Color-Coded System**
- **Design Decision**: Visual distinction between emergency types
- Ambulance records: Red theme (#b30000)
- Incident records: Blue theme (#0b63c4)
- Statistics: Green theme (#16a34a)
- Encoder badges: Purple/Indigo theme (#4338ca on #e0e7ff background)
- Improves quick recognition and reduces cognitive load during emergency operations

**GPS Tracking System**
- **Problem**: Dispatchers need to know where ambulance drivers are in real-time
- **Solution**: Driver location check-in page + live map dashboard using Leaflet.js and Firebase Firestore
- **How it works**:
  - Dispatcher sends driver a WhatsApp/Viber message with their personal check-in link (from Drivers tab, "📍 WA" or "📍 Viber" button)
  - Driver opens the link on their phone and taps "Share My Location" — their GPS is saved to Firestore `driver_locations` collection
  - GPS Tracking dashboard tab shows a live OpenStreetMap with all active driver pins (green = live, orange = stale >5 min)
  - Each driver card shows name, last update time, GPS accuracy, and a Google Maps link
  - Drivers no longer appear when they tap "Stop Sharing" or close the page
- **Files**: `driver_checkin.html` (driver-facing mobile page), main app GPS section
- **Map**: Leaflet.js with OpenStreetMap tiles (no API key required), default center: Cebu City

**Encoder Tracking System**
- **Problem**: Need accountability and audit trails for record entries
- **Solution**: Automatic capture of encoder name and timestamp for all records
- **Implementation**:
  - Manual entry of "Encoded By" field (required) in both ambulance and incident forms
  - Automatic capture of date and time encoded using Philippine Time (Asia/Manila timezone)
  - Timestamp is preserved on record edits (only captured on initial creation)
  - Encoder information displayed in all views: tables, calendars, print tickets, and exports
  - Statistics dashboard includes "Top Encoders" leaderboard showing most active personnel
- **Benefits**: Complete audit trail, accountability, and performance tracking for data entry staff

### Data Visualization

**Statistics Dashboard**
- **Problem**: Need to analyze trends and patterns in emergency data with encoder accountability
- **Solution**: Integrated Chart.js library for comprehensive visual analytics
- **Features**:
  - Summary metrics cards: Total records, ambulance trips, incidents
  - Key metrics table: Date ranges, busiest dates, average records per day, type distribution percentages
  - Top encoders leaderboard: Shows most active data entry personnel
  - Monthly trends chart: Line graph showing ambulance vs incident trends over time
  - Type distribution chart: Doughnut chart visualizing ambulance/incident ratio
  - Date range filtering for focused analysis
  - Printable statistics reports

**Calendar View**
- **Problem**: Need temporal organization of emergency events
- **Solution**: Grid-based calendar rendering with inline record previews
- Allows quick daily overview and pattern recognition across weeks
- Records are filtered and displayed within their corresponding date cells

### Data Export/Import

**Excel Export Functionality**
- **Integration**: SheetJS (xlsx.js) library for client-side Excel file generation
- **Rationale**: Enables data portability and integration with external reporting systems
- Exports both record types to separate worksheets in a single workbook
- Maintains data structure for analysis in spreadsheet applications

**Print Optimization**
- CSS @media print rules for ticket/record printing
- Letter-size page formatting with appropriate margins
- Print-specific styling hides navigation and interactive elements

### Application Flow

**CRUD Operations**
1. **Create**: Form submission → validation → localStorage write → UI update → toast notification
2. **Read**: localStorage load on init → render to appropriate view (table/calendar/stats)
3. **Update**: Edit form population → modification → localStorage update → re-render
4. **Delete**: Confirmation → array filter → localStorage sync → UI refresh

**Search and Filter**
- Real-time client-side filtering using JavaScript array methods
- Search across multiple fields (location, patient name, incident type)
- Date range filtering for temporal queries

## External Dependencies

### Third-Party Libraries

**SheetJS (xlsx.js) - v0.18.5**
- **Purpose**: Excel file generation and export
- **Integration**: Loaded via CDN (cdnjs.cloudflare.com)
- **Usage**: Converts JavaScript data arrays to Excel workbook format for download

**Chart.js - v4.4.0**
- **Purpose**: Data visualization and statistical charts
- **Integration**: Loaded via CDN (cdn.jsdelivr.net)
- **Usage**: Renders interactive charts for emergency record analytics and trend analysis

### Browser APIs

**DOM APIs**
- Standard HTML5 form elements for data input
- Canvas API (via Chart.js) for chart rendering
- Blob and download APIs for file export functionality

**Date/Time APIs**
- Intl.DateTimeFormat for Philippine timezone conversion
- Used to capture accurate local time for encoder timestamps

### Infrastructure

**Deployment Model**
- Static file hosting with Python HTTP server for development
- Entry point: `index.html` (redirects to `emergency_hub_enhanced.html`)
- Cloud database: Firebase Firestore for real-time data storage
- Multi-device synchronization with automatic updates