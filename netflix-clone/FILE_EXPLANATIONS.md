# File Explanations

## Configuration Files

### `vite.config.js`
Configures Vite to use the React plugin. This enables JSX support and hot module replacement (HMR) for React components.

### `package.json`
Manages project dependencies (React, Vite) and defines scripts:
- `dev`: Starts the local development server.
- `build`: bundles the app for production.
- `preview`: Serves the production build locally.

## Core Files

### `public/index.html`
The main HTML entry point. It contains the `<div id="root"></div>` where the React app is mounted.

### `src/main.jsx`
The JavaScript entry point. It imports React and ReactDOM, and renders the `<App />` component into the root div. It also imports global styles.

### `src/App.jsx`
The root component of the application. It orchestrates the layout by rendering the Header, Hero, MovieRows, and Footer components. It also handles the logic for categorizing movies.

## Components

### `src/components/Header.jsx`
Displays the top navigation bar.
- **Key Feature**: Uses a `useEffect` hook to track scroll position and add a dark background class (`header--scrolled`) when the user scrolls down.

### `src/components/Hero.jsx`
Shows a large featured movie banner at the top.
- **Key Feature**: Takes a `featuredMovie` prop and sets the background image dynamically. Includes Play and Info buttons.

### `src/components/MovieRow.jsx`
Displays a horizontal list of movie posters for a specific category.
- **Key Feature**: Uses CSS `overflow-x: scroll` to enable horizontal scrolling of posters.

### `src/components/Footer.jsx`
Renders the bottom section with links to various pages (FAQ, Help Center, etc.) laid out in a grid.

## Data

### `src/data/movies.js`
Contains an array of mock movie objects. Each object has an id, title, description, image URL, and category. This simulates an API response.

## Styles

### `src/styles/App.css`
Global styles, including CSS resets and scrollbar hiding for a cleaner look.

### `src/styles/*.css`
Component-specific styles using Flexbox and CSS transitions (e.g., hover effects on movie cards in `MovieRow.css` and navbar background transition in `Header.css`).
