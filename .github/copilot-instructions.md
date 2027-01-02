# OCDUI Repository Instructions

## Build and validation

- Install dependencies: `npm ci`
- Start the Vite development server: `npm run dev`
- Create a Vite production bundle: `npm run build`
- Run the full type-checked production build: `npm run buildfull` (`tsc -b && vite build`)
- Lint the repository: `npm run lint`
- Lint one file: `npx eslint src/path/to/file.tsx`
- Preview a built bundle: `npm run preview`
- The repository has no test script, test runner dependency, or existing `*.test.*` / `*.spec.*` files, so there is no single-test command at present.

## Architecture

- This is a React 18 + TypeScript single-page application built with Vite.
- `src/main.tsx` mounts `AuthProvider` and `App`.
- `src/App.tsx` owns the React Router route table. `src/components/Layout.tsx` provides the shared app bar, drawer, and `<Outlet>` content area.
- `src/pages/` contains top-level route screens; `src/components/` contains reusable views and feature sections; `src/hooks/` contains authentication context.
- `src/api/` contains data-access functions and custom hooks, organized by domain (`rides`, `gear`, `user`, `tags`, and `clusters`). API modules are not re-exported centrally except the small API barrel in `src/api/index.ts`.
- Shared API DTOs and UI data shapes are declared in `src/types/types.ts`.
- `src/utilities/` contains cross-cutting formatting, JWT, validation, metrics, string, and tag helpers.
- `src/components/formatters/`, `src/components/filters/`, and `src/components/filters2/` contain feature-specific formatting and filter implementations.
- MUI 6 components and MUI styling are used throughout. `vite.config.ts` also registers PWA support and the application manifest/service worker.
- The remote API is configured through `VITE_API_BASE_URL`; the checked-in `.env` supplies the deployment URL. Environment files are gitignored.

## Data and authentication conventions

- Most API calls use `fetch` directly; some existing screens use Axios. Preserve the local style where editing a file, and do not introduce a new global HTTP client unless it is needed for a cross-cutting change.
- Set `VITE_API_BASE_URL` in `.env.local` or the environment for a local API override. It is read as `import.meta.env.VITE_API_BASE_URL` by feature files.
- Authenticated API calls send `Authorization: Bearer <token>`.
- The JWT is stored in `localStorage` under `token`. Use `src/utilities/jwtUtils.tsx` or `src/hooks/AuthContext.tsx` for token validity and auth state; keep expired-token cleanup consistent.
- Custom hooks in `src/api/` commonly own loading, error, and data state and expose `refetch` for mutations to refresh the view.
- Route data loading is frequently implemented inside page/component `useEffect` hooks rather than through a router loader or a central state/store library.

## TypeScript and UI conventions

- The app is strict TypeScript (`strict`, `noUnusedLocals`, and `noUnusedParameters`) and emits no JavaScript from `tsconfig.app.json`.
- Source code is under `src`; path aliases are not configured, so imports use relative paths.
- MUI `sx` props and MUI `Box`, `Container`, `Paper`, `Grid`, and `Typography` are common for layout and styling. Component-level `.css` files are used for styles that cannot or should not be expressed in `sx`.
- Chart.js/react-chartjs-2 and the plotting components under `src/components/plotting/` support chart views.
- Preserve existing domain spelling when changing adjacent code: APIs and route names include legacy forms such as `Cummulative` and `Cummulatives`.
