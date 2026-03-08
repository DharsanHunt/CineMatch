# 🎬 CineMatch — Movie Recommendation Platform

CineMatch is a sleek, modern movie discovery platform built with React and Vite. Browse curated films, filter by genre, get mood-based recommendations, manage your watchlist, and discover random picks — all in a beautiful dark-themed UI.

---

## ✨ Features

- **40+ Curated Movies** with real poster artwork
- **Genre Filtering** — Action, Sci-Fi, Thriller, Romance, Comedy, Animation, Drama, Horror
- **Mood-Based Recommendations** — "I want something funny", "I want something scary", etc.
- **Watchlist** — Save movies and persist them across sessions via localStorage
- **Random Movie** — One click to discover something new
- **Search by Title** — Instant filtering as you type
- **Scroll-Aware Navbar** — Active section highlights as you scroll
- **Responsive Design** — Works on desktop and mobile

---

## 📸 Screenshots

### 🏠 Home

The landing page features a hero section with a bold call-to-action, quick stats (40+ movies, 8 genres, 6 mood filters), and smooth navigation to all sections.

![Home](src/Readme_Images/Home.png)

### 🔥 Trending Now

A horizontally scrollable carousel showcasing the highest-rated movies in the collection, complete with poster art, ratings, genre badges, and release year.

![Trending](src/Readme_Images/Trending.png)

### 🎥 Explore Movies

Browse the full movie catalog with a search bar and genre filter pills. Each card displays the poster with a rating badge and reveals action buttons on hover.

![Explore](src/Readme_Images/Explore.png)

### ✨ Recommendations

Mood-based movie recommendations — pick how you're feeling and get a tailored list. Options include funny, mind-blowing, emotional, scary, adrenaline rush, and beautiful.

![Recommendations](src/Readme_Images/Recommendation.png)

### 📋 Watchlist

Your saved movies in one place. Easily manage your list with add/remove functionality. Persisted in localStorage so it survives page refreshes.

![Watchlist](src/Readme_Images/WishList.png)

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- npm

### Installation

```bash
git clone https://github.com/DharsanHunt/CineMatch.git
cd CineMatch
npm install
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React | UI framework |
| Vite | Build tool & dev server |
| CSS (BEM) | Styling with BEM naming convention |
| localStorage | Watchlist persistence |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Footer.jsx
│   ├── GenreFilter.jsx
│   ├── HeroSection.jsx
│   ├── MovieCard.jsx
│   ├── MovieDetailsModal.jsx
│   ├── MovieGrid.jsx
│   ├── Navbar.jsx
│   ├── RecommendationPanel.jsx
│   ├── SearchBar.jsx
│   ├── TrendingCarousel.jsx
│   └── Watchlist.jsx
├── data/
│   ├── genres.js
│   └── movies.js
├── Movie_Poster/       # Local poster images
├── App.jsx
├── index.css
└── main.jsx
```

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
