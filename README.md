# Sri Krishna Tours & Travels

A React-based frontend project for a tours and travels booking experience.

## Overview

The application guides a visitor through a basic vehicle-selection and booking journey. The current frontend uses React Router for page navigation and React context to share booking details between pages.

## Current application flow

1. **Home** — landing page.
2. **Vehicles** — browse available vehicle options.
3. **Booking** — enter traveller details, phone number, number of persons, and travel date.
4. **Confirmation** — continue to a booking confirmation screen.

The vehicle list is currently imported from frontend data, and booking state is managed in the client through a Booking Context.

## Technology

- React
- React DOM
- React Router
- Vite
- JavaScript (ES modules)
- CSS

## Project structure

```text
Sri_Krishna_tours_Travels/
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── context/
    │   ├── data/
    │   ├── pages/
    │   └── styles/
    ├── package.json
    └── ...
```

## Run locally

Requirements: Node.js and npm.

```bash
cd frontend
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Current limitations

This repository documentation describes the frontend implementation. Do not assume that online payments, persistent booking storage, admin management, or a production backend are available unless they are separately implemented and tested.

## Privacy and security

Use sample information when demonstrating the application. Do not commit customer phone numbers, travel records, credentials, API keys, or private business information.

## Project status

Frontend application in development. Review validation, responsive behavior, accessibility, error handling, and backend integration before production deployment.

## Author

**Marun Sriram**  
[GitHub](https://github.com/Marunsriram)
