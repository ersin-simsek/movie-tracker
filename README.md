[English](README.md) | [Türkçe](README.tr.md) | [Deutsch](README.de.md)

# MovieTracker

[Open the live application](https://ersin-simsek.github.io/movie-tracker/)

## Project Background

MovieTracker was developed for the Web Applications Programming course during my Erasmus+ studies in Poland.

The project is a responsive web application that allows users to browse films, create personal watchlists, rate films and organise their viewing activity.

It was designed as a front-end course project using JavaScript and browser-based local storage.

## Features

- Browse the built-in film catalogue. Search by title, director or synopsis, filter by genre and sort by rating, year or title.
- Build a watchlist, mark films as watched, save favourites and give personal five-star ratings. Review recently viewed films and viewing statistics.
- See recommendations, add or edit personal film entries and switch between light and dark themes.
- Use guest mode, the demo profile or a local profile. Export, import or reset local profile data.

## Technology and data

HTML, CSS and vanilla JavaScript. GitHub Pages serves the static app. The catalogue is bundled in the client. Profiles, lists and ratings use the current browser’s Local Storage. Profiles are local identifiers. The app has no backend, server-side authentication or password collection.

## Run locally

Open `index.html` in a browser or start a static server from the repository directory with Python 3.

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Testing

Run the syntax check and six import and rendering regression tests with Node.js 24. No additional packages are required.

```bash
node --check app.js
node --test tests/import-and-render.test.cjs
```

[GitHub Actions CI](https://github.com/ersin-simsek/movie-tracker/actions/workflows/ci.yml) runs these checks on pushes and pull requests targeting `main`.

## Media credits

Film posters are served by TMDB. Trailer links open a YouTube search. The project was created for an educational, non-commercial course.
