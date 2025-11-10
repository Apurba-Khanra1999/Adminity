# Adminity - Comprehensive Admin Dashboard

Adminity is a modern, full-featured admin dashboard built with Next.js, TypeScript, and Tailwind CSS. It provides a robust starting point for any application requiring user management, role-based access control (RBAC), and system auditing. The dashboard leverages AI to provide intelligent suggestions for role permissions.

## Features

- **Dashboard & Analytics**: A central hub providing a quick overview of system health, user statistics, and recent activities. Includes summary cards, charts for user sign-ups and role distribution, and a feed of recent actions.

- **User Management**: A complete solution for managing user accounts.
  - View all users in a searchable, sortable, and filterable table.
  - Create, edit, and view user profiles.
  - Activate, deactivate, or delete user accounts.
  - Assign roles to users.

- **Role & Permission Management**: Fine-grained access control to secure your application.
  - Define and manage roles with specific names and descriptions.
  - A comprehensive set of permissions categorized by module (e.g., Users, Roles, Billing).
  - Assign permissions to roles using an intuitive interface.
  - **AI-Powered Suggestions**: Get intelligent permission recommendations for roles based on their description and historical data.
  - Duplicate or delete roles.

- **Audit Log**: Track all critical actions performed within the system for transparency and compliance.
  - Log every create, update, and delete operation.
  - Filter logs by user, action, or details.

- **Profile & Settings**: Allow users to manage their personal account settings.
  - Edit profile information (name, email, avatar).
  - Change password.
  - Manage notification preferences.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [ShadCN/UI](https://ui.shadcn.com/)
- **AI Integration**: [Genkit](https://firebase.google.com/docs/genkit)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Forms**: [React Hook Form](https://react-hook-form.com/)
- **Schema Validation**: [Zod](https://zod.dev/)

## Folder Structure

The project follows a standard Next.js App Router structure, with a clear separation of concerns.

```
.
├── src
│   ├── app
│   │   ├── (dashboard)       # Layout and pages for the main dashboard
│   │   │   ├── audit-log
│   │   │   ├── roles
│   │   │   ├── settings
│   │   │   └── users
│   │   ├── actions.ts        # Server Actions
│   │   ├── globals.css       # Global styles and Tailwind directives
│   │   └── layout.tsx        # Root layout
│   ├── ai
│   │   ├── flows             # Genkit AI flows for suggestions
│   │   └── genkit.ts         # Genkit configuration
│   ├── components
│   │   ├── dashboard         # Feature-specific components
│   │   └── ui                # Reusable UI components from ShadCN
│   ├── hooks                 # Custom React hooks (e.g., use-toast)
│   ├── lib                   # Core logic, utilities, types, and mock data
│   └── ...
├── public                    # Static assets
└── tailwind.config.ts        # Tailwind CSS configuration
```

## Getting Started

Follow these instructions to get the project up and running on your local machine for development and testing purposes.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [npm](https://www.npmjs.com/), [yarn](https://yarnpkg.com/), or [pnpm](https://pnpm.io/)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-repo/adminity.git
    cd adminity
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

### Running the Development Server

To start the development server, run the following command:

```bash
npm run dev
```

The application will be available at [http://localhost:9002](http://localhost:9002).

## Available Scripts

- `npm run dev`: Starts the Next.js development server with Turbopack.
- `npm run build`: Builds the application for production.
- `npm run start`: Starts a Next.js production server.
- `npm run lint`: Runs ESLint to check for code quality and style issues.
- `npm run typecheck`: Runs the TypeScript compiler to check for type errors.
