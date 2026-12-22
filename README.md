# Wellshift – Patient Referral Portal

A responsive patient referral portal built using React and TypeScript. Wellshift provides a simple interface for healthcare partners to submit patient referral details.

## Live Demo

[Visit Wellshift](https://wellshift-referralform-4gk9.vercel.app/)

## Project Overview

Wellshift is a healthcare referral portal designed to simplify the process of submitting patient referral information through a clean, user-friendly interface.

The application focuses on usability, form validation, reusable components and responsive design.

## Features

- Patient referral form with multiple input fields.
- Form validation for required fields and user inputs.
- Consent checkbox before submission.
- Character count for text input.
- Submission loading state.
- Success and error feedback messages.
- Responsive layout for desktop and mobile devices.
- Premium healthcare-inspired user interface.

## Tech Stack

- **Frontend:** React
- **Language:** TypeScript
- **Build Tool:** Vite
- **Styling:** CSS
- **Version Control:** Git and GitHub
- **Deployment:** Vercel

## Project Structure

```text
src/
├── api/
│   └── referralApi.ts
├── components/
│   ├── FormField.tsx
│   ├── ReferralForm.tsx
│   └── SuccessMessage.tsx
├── types/
│   └── referral.ts
├── App.tsx
├── App.css
├── index.css
└── main.tsx
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/arpita0305/wellshift-referral-form.git
```

2. Navigate to the project directory:

```bash
cd wellshift-referral-form
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal.

## Build

To create a production build:

```bash
npm run build
```

## Current Implementation Note

The referral submission currently uses a mock API to simulate successful and failed submissions. It is a frontend demonstration and is not connected to a production backend or patient database.

## Author

Developed as a healthcare referral portal project.

