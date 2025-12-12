# Netflix Clone

A React-based frontend clone of the Netflix homepage, built with Vite.

## Features

- **Responsive Design**: Adapts to mobile, tablet, and desktop screens.
- **Components**:
  - **Header**: Sticky navigation with scroll effect.
  - **Hero**: Featured movie banner with video/image background.
  - **MovieRow**: Horizontal scrolling lists of movies.
  - **Footer**: Link grid.
- **Tech Stack**: React, Vite, CSS Grid/Flexbox.

## Project Structure

```
netflix-clone/
├── public/          # Static assets
├── src/
│   ├── components/  # React components (Header, Hero, etc.)
│   ├── styles/      # CSS files for components
│   ├── data/        # Mock data
│   ├── App.jsx      # Main layout
│   └── main.jsx     # Entry point
└── package.json     # Dependencies and scripts
```

## Setup & Running

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

4. **Preview Build**:
   ```bash
   npm run preview
   ```

## Design Notes

- Uses Netflix's signature color palette (#E50914 red, #141414 black).
- Implements custom horizontal scrolling for movie rows.
- purely frontend implementation with mock data.
