# ProCura

<<<<<<< HEAD
ProCura is a React application built with Vite. It includes a landing page, dashboard, patient information, profile, settings, and a shared application layout.

The sign-in and sign-up pages use the Express API in `Backend/`. Successful registration/login returns a JWT; the frontend uses that token for protected profile and patient-record requests. Account and profile information, plus saved patient health inputs, are persisted by the backend in MongoDB. The token and the current patient-record ID are stored in browser storage for API access; they are not the database records themselves.

## Requirements

- [Node.js](https://nodejs.org/) (npm is included)
- [Git](https://git-scm.com/)
- [GitHub CLI](https://cli.github.com/) for creating pull requests from the command line (optional)

## Get started

Clone the repository, install its dependencies, and start the development server:

```powershell
git clone https://github.com/hadymohamed1371/ProCura.git
cd ProCura
npm install
npm run dev
```

Vite prints the local URL in the terminal. To check a production build or run the linter:

```powershell
npm run build
npm run lint
```
=======
ProCura is a health-record and screening application with a React frontend, an Express/MongoDB API, and optional machine-learning services. Screening results are informational and are not medical diagnoses.
>>>>>>> 3451f7a8220a4e9ce2f352faab3bf2d758edf46d

## Backend connection

Start MongoDB and the backend API by following [the Backend README](../Backend/README.md). During Vite development, API requests use the same origin and are proxied to `http://localhost:5000`, so no frontend environment file is required for a local backend. For a deployed frontend, set `VITE_API_BASE_URL` in the build environment to the API base URL (for example, `https://api.example.com/api`):

```env
VITE_API_BASE_URL=https://api.example.com/api
```

Restart Vite after changing environment variables. Sign up or sign in to receive a token, then save profile changes or patient information using the existing forms. Patient-info values are sent to the backend only when **Save Data** is selected. Risk evaluations are currently an API capability; the dashboard does not yet call the evaluation endpoint.

## Project structure

```text
ProCura/
<<<<<<< HEAD
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── main.jsx
    ├── assets/
    │   ├── icons/
    │   ├── images/
    │   └── logos/
    ├── components/
    │   ├── Layout/
    │   │   ├── components/
    │   │   │   ├── Auth_Layout.jsx
    │   │   │   └── Layout.jsx
    │   │   └── stylesheets/
    │   │       ├── Auth_Layout.css
    │   │       └── Layout.css
    │   ├── badge/
    │   │   ├── components/
    │   │   │   └── Badge.jsx
    │   │   ├── stylesheets/
    │   │   │   └── Badge.css
    │   │   └── README/
    │   │       └── Badge_README.md
    │   ├── button/
    │   │   ├── Button.jsx
    │   │   ├── stylesheets/
    │   │   │   └── Button.css
    │   │   └── README/
    │   │       └── Button_README.md
    │   ├── disease_navbar/
    │   │   ├── Disease_Navbar.jsx
    │   │   ├── Disease_Navbar.css
    │   │   └── Disease_Navbar_README.md
    │   ├── footer/
    │   │   ├── components/
    │   │   │   └── Footer.jsx
    │   │   └── stylesheet/
    │   │       └── Footer.css
    │   ├── head_title/
    │   │   ├── Head_Title.jsx
    │   │   ├── stylesheets/
    │   │   │   └── Head_Title.css
    │   │   └── README/
    │   │       └── Head_Title_README.md
    │   ├── navbar/
    │   │   ├── Navbar.jsx
    │   │   ├── Navbar.css
    │   │   └── Navbar_README.md
    │   ├── section/
    │   │   ├── Section.jsx
    │   │   ├── stylesheets/
    │   │   │   └── Section.css
    │   │   └── README/
    │   │       └── Section_README.md
    │   └── vital/
    │       ├── components/
    │       │   └── Vital.jsx
    │       ├── stylesheets/
    │       │   └── Vital.css
    │       └── README/
    │           └── Vital_README.md
    └── pages/
        ├── landing/
        │   ├── Landing_Page.jsx
        │   └── sections/
        │       ├── components/
        │       │   ├── About.jsx
        │       │   ├── Features.jsx
        │       │   └── Get_Started.jsx
        │       └── stylesheets/
        ├── sign_in/
        │   ├── components/
        │   │   └── Sign_In.jsx
        │   └── stylesheets/
        ├── sign_up/
        │   ├── components/
        │   │   └── Sign_Up.jsx
        │   └── stylesheets/
        ├── dashboard/
        │   ├── Dashboard.jsx
        │   ├── sections/
        │   │   ├── components/
        │   │   └── stylesheets/
        │   └── subpages/
        │       ├── components/
        │       └── stylesheets/
        ├── patient_info/
        ├── profile/
        ├── edit_profile/
        └── settings/
```

- `src/main.jsx` starts the React application.
- `src/App.jsx` defines the application routes. `/get-started`, `/sign-in`, and `/sign-up` use `Auth_Layout`; `/` and the dashboard, patient information, settings, and profile routes use the shared `Layout`.
- `src/components/` contains reusable interface components and the shared layout. Some component code and stylesheets are organized into `components/` and `stylesheets/` subfolders.
- `src/pages/` contains page-level components.
- `src/assets/` contains images, logos, and icons.
=======
├── Backend/       Express API, MongoDB integration, and ML integration
│   └── MLAIM/     Machine-learning models and inference services
├── Frontend/      React application built with Vite
└── docs/          Project and technical documentation
```

See [Backend/README.md](Backend/README.md) for API, ML-service, and deployment details, and [docs/README.md](docs/README.md) for the documentation index.
>>>>>>> 3451f7a8220a4e9ce2f352faab3bf2d758edf46d

## Requirements

- Node.js 22 LTS and npm
- MongoDB for the backend
- Python only when running the optional ML inference services

## Run locally

Clone the repository:

```powershell
git clone https://github.com/hadymohamed1371/ProCura.git
cd ProCura
```

Configure the backend environment file, then start MongoDB and the API. Review `Backend/.env.example` and replace its placeholder database credentials and JWT secret with strong, unique values:

```powershell
Copy-Item Backend/.env.example Backend/.env
cd Backend
npm ci
npm run dev
```

From the repository root, open a second terminal and start the frontend:

```powershell
cd Frontend
npm ci
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). During development, Vite proxies `/api` requests to the backend at `http://localhost:5000`. The backend health endpoint is `http://localhost:5000/api/health`.

The frontend can be configured with `VITE_API_BASE_URL` in `Frontend/.env.local` if the API is hosted at a different origin. Values prefixed with `VITE_` are included in browser code: never put passwords, API keys, or other secrets in frontend environment variables.

Some disease predictions require the optional ML service. Follow the setup instructions in [Backend/README.md](Backend/README.md). MongoDB and the API are required for account and patient-record features.

## Checks

From the repository root, run backend tests:

```powershell
cd Backend
npm test
```

From the repository root, build and lint the frontend:

```powershell
cd Frontend
npm ci
npm run lint
npm run build
```

## Security and sensitive data

- Keep real credentials in local environment files or your deployment platform's secret manager. Commit only example files such as `.env.example`; never commit passwords, tokens, private keys, or production connection strings.
- Use synthetic data for development and testing. Patient health information is sensitive; do not add real patient records, database files, or uploads to the repository.
- Use HTTPS for deployed services, restrict database and API access, and set production CORS origins explicitly.
- The root `.gitignore` helps prevent common local secrets and generated files from being staged. Git ignores do not affect files already tracked or remove secrets from commit history. If a credential was committed, revoke or rotate it immediately.

Before committing, review `git status` and stage only the intended files.

## Contributing

Create a feature branch from the latest `main`, commit focused changes, and open a pull request targeting `main`:

```powershell
git switch main
git pull origin main
git switch -c feature/short-description
git status
git add <intended-files>
git commit -m "Describe your changes"
git push -u origin feature/short-description
```
