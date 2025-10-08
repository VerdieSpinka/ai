# =================================================
# == PROJECT CONTEXT: Jaaz.app                   ==
# =================================================
# This document provides specific context for the Jaaz.app project.

## 1. Project Overview & Tech Stack
- **Project**: "Jaaz.app" - The world's first open-source multimodal canvas creative agent. It is a substitute for Canva and Manus that prioritizes privacy and is usable locally.
- **Tech Stack**:
  - **Frontend**: React 18 (TypeScript), Vite, Tailwind CSS, Zustand (for state), React Query (for data fetching), Excalidraw (for canvas).
  - **Backend**: Node.js 20 (TypeScript), Express.js, Prisma ORM.
  - **Database**: PostgreSQL 15.
  - **Authentication**: JWTs with refresh tokens.
  - **Deployment**: Dockerized containers on AWS ECS.

## 2. General Project Instructions
- Adhere strictly to the tech stack defined above. Do not suggest alternative libraries (e.g., Redux, TypeORM) unless asked for a comparison.
- Maintain strict separation of concerns between frontend and backend.
- All new code MUST include corresponding unit or integration tests using Jest and React Testing Library/Supertest.

## 3. Frontend Conventions (React & TypeScript)
- **Component Structure**: Use functional components with Hooks. All components must be strongly typed.
- **State Management**:
  - Use **Zustand** for global state (e.g., user authentication status).
  - Use **React Query** for caching server state. Do not manage server data with `useState`.
  - Use `useState`/`useReducer` only for trivial, local component state.
- **Styling**: Use Tailwind CSS utility classes directly in JSX. Avoid creating separate `.css` or `.module.css` files.
- **Naming**:
  - Components: `PascalCase.tsx` (e.g., `TaskCard.tsx`).
  - Hooks: `useCamelCase.ts` (e.g., `useTasks.ts`).
- **API Layer**: All API calls must go through the pre-configured Axios instance located at `src/services/api.ts`.

## 4. Backend Conventions (Node.js & Prisma)
- **Architecture**: Follow a layered architecture: **Routes -> Controllers -> Services -> Prisma Calls**.
  - **Routes**: Define API endpoints and link to controllers.
  - **Controllers**: Handle HTTP request/response, perform input validation using Zod, and call services.
  - **Services**: Contain business logic. Should be pure and testable.
  - **Prisma**: All database interaction MUST go through the Prisma Client. Do not write raw SQL.
- **Validation**: Use **Zod** for all incoming request body, query, and param validation.
- **Error Handling**: Utilize the global error handling middleware. Throw custom error classes from services.
- **Authentication**: Protect routes using the `requireAuth` middleware. Access user info via `req.user`.

## 5. Building and Running

### Development
- **Run the full application (React + Electron + Python):**
  ```bash
  npm run dev
  ```
- **Run React frontend only:**
  ```bash
  npm run dev:react
  ```
- **Run Electron main process only:**
  ```bash
  npm run dev:electron
  ```
- **Run Python backend only:**
  ```bash
  cd server
  pip install -r requirements.txt
  python main.py
  ```

### Production Build
- **Build the entire application for production:**
  ```bash
  npm run build:electron
  ```
- **Build for a specific platform:**
  - Windows: `npm run build:win`
  - macOS: `npm run build:mac`
  - Linux: `npm run build:linux`

## 6. Testing
- **Run all tests:**
  ```bash
  npm test
  ```
- **Run tests in watch mode:**
  ```bash
  npm run test:watch
  ```
