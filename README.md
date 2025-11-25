# Revolut - Next.js Landing Page

This project is a modern and vibrant landing page for Revolut, built with Next.js and styled with Tailwind CSS and ShadCN UI components. The content is uniquely themed around hyper-realistic 3D rendering concepts to create an immersive and futuristic experience.

## Project Structure

The project follows a standard Next.js App Router structure.

```
/
├── public/                 # Static assets
├── src/
│   ├── app/                # Main application source
│   │   ├── globals.css     # Global styles
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Main landing page component
│   ├── components/
│   │   ├── layout/         # Header and Footer components
│   │   ├── sections/       # Individual sections of the landing page
│   │   └── ui/             # Reusable UI components from ShadCN
│   ├── hooks/              # Custom React hooks
│   └── lib/                # Utility functions
├── .env                    # Environment variables (if any)
├── next.config.ts          # Next.js configuration
├── package.json            # Project dependencies and scripts
├── tailwind.config.ts      # Tailwind CSS configuration
└── tsconfig.json           # TypeScript configuration
```

## Tools and Frameworks

- **[Next.js](https://nextjs.org/)**: A React framework for building server-side rendered and static web applications.
- **[React](https://reactjs.org/)**: A JavaScript library for building user interfaces.
- **[TypeScript](https://www.typescriptlang.org/)**: A typed superset of JavaScript that compiles to plain JavaScript.
- **[Tailwind CSS](https://tailwindcss.com/)**: A utility-first CSS framework for rapid UI development.
- **[ShadCN UI](https://ui.shadcn.com/)**: A collection of beautifully designed, accessible, and customizable UI components.
- **[Lucide React](https://lucide.dev/)**: A library of simply designed, beautiful icons.

## Getting Started

Follow these instructions to set up and run the project locally.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- [npm](https://www.npmjs.com/) (or another package manager like yarn or pnpm)

### Installation

1.  **Clone the repository** (or ensure you have the project files).
2.  **Navigate to the project directory**:
    ```bash
    cd your-project-directory
    ```
3.  **Install dependencies**:
    ```bash
    npm install
    ```

### Running the Development Server

To start the development server, run the following command:

```bash
npm run dev
```

This will start the application on `http://localhost:9002`. You can now open your browser and view the application. The page will automatically reload if you make any changes to the code.

### Building for Production

To create a production-ready build of the application, run:

```bash
npm run build
```

This command will generate an optimized build in the `.next` directory.

### Starting the Production Server

To run the production build locally, use:

```bash
npm run start
```

This will start a production server on the default port (`http://localhost:3000`).
