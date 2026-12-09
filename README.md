# Movie App

A responsive movie discovery application built with React. Users can
browse popular movies, search for titles, and explore trending searches
based on search activity.

This project was built as a hands-on frontend learning project,
following and adapting concepts from the JavaScript Mastery Movie App
tutorial.

## Features

-   Browse popular movies using the TMDB API.
-   Search for movies by title.
-   Debounce search input to avoid sending a request on every keystroke.
-   Display trending searches based on search counts stored in Appwrite.
-   Responsive user interface.

## Tech Stack

-   React
-   JavaScript
-   Vite
-   Tailwind CSS
-   TMDB API
-   Appwrite
-   `react-use` (`useDebounce`)

## Getting Started

### Prerequisites

-   Node.js
-   npm
-   A TMDB account and API access
-   An Appwrite project with a database and collection configured for
    the search-tracking feature

### 1. Clone the repository

``` bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd <YOUR_PROJECT_DIRECTORY>
```

### 2. Install dependencies

``` bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

``` env
VITE_TMDB_API_KEY=your_tmdb_api_key
VITE_APPWRITE_PROJECT_ID=your_appwrite_project_id
VITE_APPWRITE_DATABASE_ID=your_appwrite_database_id
VITE_APPWRITE_COLLECTION_ID=your_appwrite_collection_id
```

Replace the placeholder values with your own configuration.

Do not commit `.env.local` or put an Appwrite server API key in a
`VITE_` variable. Vite exposes `VITE_` variables to the browser bundle.

### 4. Run the development server

``` bash
npm run dev
```

Open the local URL printed in your terminal.

## Available Scripts

  Command             Description
  ------------------- ----------------------------------------
  `npm run dev`       Start the local development server
  `npm run build`     Create the production build in `dist/`
  `npm run preview`   Preview the production build locally
  `npm run lint`      Run ESLint

## Environment Variables

  Variable                        Purpose
  ------------------------------- --------------------------------
  `VITE_TMDB_API_KEY`             TMDB API access
  `VITE_APPWRITE_PROJECT_ID`      Appwrite project identifier
  `VITE_APPWRITE_DATABASE_ID`     Appwrite database identifier
  `VITE_APPWRITE_COLLECTION_ID`   Appwrite collection identifier

For deployment, add the same variables in your hosting provider's
project settings. Environment variables configured in the hosting
dashboard are separate from your local `.env.local` file.

## Deployment

This project can be deployed to Vercel as a Vite frontend.

1.  Push the project to GitHub.
2.  Import the GitHub repository into Vercel.
3.  Keep the framework preset as **Vite** (or allow Vercel to detect
    it).
4.  Add the environment variables listed above in the Vercel project
    settings.
5.  Deploy the project.

Vercel normally detects the Vite build command (`npm run build`) and
output directory (`dist`) automatically.

## Project Structure

``` text
src/
├── components/
│   ├── MovieCard.jsx
│   ├── Search.jsx
│   └── Spinner.jsx
├── App.jsx
├── appwrite.js
├── index.css
└── main.jsx

public/
```

## Acknowledgements

-   Movie data provided by [The Movie Database
    (TMDB)](https://www.themoviedb.org/).
-   Built for learning and practice, using concepts from [JavaScript
    Mastery](https://www.youtube.com/@javascriptmastery).
