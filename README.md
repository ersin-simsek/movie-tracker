[English](README.md) | [Türkçe](README.tr.md) | [Deutsch](README.de.md)

# MovieTracker

I developed MovieTracker for a web application programming course during my Erasmus+ studies in Poland.

My aim was to create a web application where users could explore films, build watchlists and rate the films they had watched. I developed the project using HTML, CSS and JavaScript. User lists and preferences are stored locally in the browser, and the application adapts to different screen sizes.

**[Open the live demo](https://ersin-simsek.github.io/movie-tracker/)** · HTML · CSS · JavaScript

## What it does

- Browse the built-in film catalogue; search by title, director or synopsis, filter by genre and sort by rating, year or title.
- Build a watchlist, mark films as watched, save favourites and give five-star ratings; see recently viewed films and simple viewing statistics.
- Get recommendations, add or edit your own film entries and switch between light and dark themes.
- Use guest mode, the demo profile or a local profile, and export, import or reset the local profile data.

Profiles are just local names in this browser. There is no backend, no server account and no password collection; lists and ratings stay in the browser's local storage.

## Running it locally

Open `index.html` in a browser, or start a static server from the repository directory with Python 3:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Testing

With Node.js 24, no extra packages needed:

```bash
node --check app.js
node --test tests/import-and-render.test.cjs
```

These checks cover the syntax and six import/rendering regression tests. Imported data is validated before use, and film text is rendered through DOM properties rather than HTML strings. [GitHub Actions CI](https://github.com/ersin-simsek/movie-tracker/actions/workflows/ci.yml) runs the same checks on pushes and pull requests to `main`.

## Media credits

Film posters are served by TMDB and trailer links open a YouTube search. This is an educational, non-commercial course project.
