# Wealth Elite Financial Dashboard

This project is a modern, responsive financial dashboard application built to provide a comprehensive overview of key financial metrics. It features a clean, intuitive UI with interactive charts and statistics, designed to replicate a professional financial analysis tool.



## Features

- **Responsive Design**: Fully functional and visually optimized for mobile, tablet, and desktop screens.
- **Interactive Data Cards**: At-a-glance statistics for key metrics like AUM (Assets Under Management) and SIP (Systematic Investment Plan).
- **Dynamic Time Filters**: Filter transaction data across different time ranges (3, 7, 10, 30 days) to view relevant statistics.
- **Rich Data Visualization**:
    - **Clients Chart**: A custom-built bubble chart to visualize client segments (Online, New, Active, InActive).
    - **SIP Business Chart**: A combination bar and line chart from Recharts showing business performance.
    - **Monthly MIS Chart**: A multi-line area chart from Recharts displaying monthly trends.
- **PDF Report Generation**: Download a complete snapshot of the dashboard as a high-quality PDF file for reporting and offline viewing.
- **Component-Based Architecture**: Built with reusable React components for maintainability and scalability.

## Tech Stack

- **Frontend**: React 18
- **Styling**: Tailwind CSS
- **Charting**: Recharts
- **PDF Generation**: jsPDF & html2canvas

*Note: This project uses CDN links for its dependencies to simplify the setup and avoid a complex build process. It is structured as a modern static web application.*

## Project Structure

```
/
├── components/
│   ├── ClientsChart.tsx
│   ├── Header.tsx
│   ├── MonthlyMisChart.tsx
│   ├── Navbar.tsx
│   ├── SipBusinessChart.tsx
│   ├── StatCard.tsx
│   └── TransactionInfo.tsx
├── App.tsx                 # Main application component and layout
├── index.html              # HTML entry point with CDN links
├── index.tsx               # React root renderer
├── metadata.json           # Application metadata
├── types.ts                # TypeScript type definitions
└── README.md               # This file
```

## Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites

You need a modern web browser and a local web server to run this project correctly. The `serve` package is a simple and effective option. If you don't have it, install it globally via npm:
```bash
npm install -g serve
```

### Installation & Running

1.  **Clone the repository:**
    ```bash
    git clone <your-repository-url>
    cd <repository-directory>
    ```

2.  **Serve the project:**
    Run the following command from the root of the project directory:
    ```bash
    serve .
    ```

3.  **Open in browser:**
    Open your web browser and navigate to the local URL provided by the `serve` command (usually `http://localhost:3000`).

## How It Works

### UI & Components

The application UI is built with Tailwind CSS for rapid, utility-first styling. The interface is broken down into logical, reusable React components located in the `/components` directory. The main `App.tsx` component assembles these components to form the complete dashboard layout.

### State Management

The primary application state, such as the active time filter for the transaction summary, is managed within the `App.tsx` component using the `useState` hook. Data is passed down to child components via props. For this demonstration, mock data is used directly within the `TransactionInfo.tsx` component.

### PDF Generation

The PDF download functionality is powered by two client-side libraries:
1.  **html2canvas**: This library captures a "screenshot" of the main dashboard DOM element and converts it into a canvas image.
2.  **jsPDF**: This library takes the generated canvas image and embeds it into a new PDF document, which is then triggered for download in the browser.

Buttons and other non-essential UI elements for the report are hidden during the capture process by applying a `.no-print` class.

## Converting for Mobile (iOS/Android) with Capacitor

This web project is structured to be easily converted into a native mobile application using [Capacitor](https://capacitorjs.com/).

### Steps to Convert:

1.  **Set up a `package.json`**:
    Initialize a Node.js project if you don't have one:
    ```bash
    npm init -y
    ```

2.  **Install Capacitor CLI**:
    ```bash
    npm install @capacitor/cli @capacitor/core
    ```

3.  **Initialize Capacitor**:
    Follow the prompts after running the init command. You will be asked for an app name and package ID.
    ```bash
    npx cap init
    ```

4.  **Install Native Platforms**:
    Add the desired mobile platforms to your project.
    ```bash
    npm install @capacitor/ios @capacitor/android
    npx cap add ios
    npx cap add android
    ```
    *Note: You will need Xcode for iOS and Android Studio for Android development.*

5.  **Configure `capacitor.config.json`**:
    Make sure the `webDir` property points to your project's root directory (`.`) since this is a static project.
    ```json
    {
      "appId": "com.example.app",
      "appName": "WealthElite",
      "webDir": ".",
      "bundledWebRuntime": false
    }
    ```

6.  **Sync Web Assets**:
    Copy your web assets into the native projects.
    ```bash
    npx cap sync
    ```

7.  **Open in Native IDE**:
    Open the native project in its respective IDE to build, run, and deploy the app.
    ```bash
    npx cap open ios
    npx cap open android
    ```
