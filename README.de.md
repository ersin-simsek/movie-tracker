[English](README.md) | [Türkçe](README.tr.md) | [Deutsch](README.de.md)

# MovieTracker

MovieTracker habe ich während meines Erasmus+-Studiums in Polen für einen Kurs zur Webanwendungsprogrammierung entwickelt.

Mein Ziel war eine Webanwendung, mit der Benutzer Filme entdecken, persönliche Filmlisten erstellen und bereits gesehene Filme bewerten können. Das Projekt wurde mit HTML, CSS und JavaScript entwickelt. Listen und Einstellungen werden lokal im Browser gespeichert. Die Anwendung passt sich an verschiedene Bildschirmgrößen an.

**[Live-Demo öffnen](https://ersin-simsek.github.io/movie-tracker/)** · HTML · CSS · JavaScript

## Was die Anwendung tut

- Den integrierten Filmkatalog durchsuchen; nach Titel, Regie oder Handlung suchen, nach Genre filtern und nach Bewertung, Jahr oder Titel sortieren.
- Eine Merkliste anlegen, Filme als gesehen markieren, Favoriten speichern und mit bis zu fünf Sternen bewerten; zuletzt angesehene Filme und einfache Statistiken ansehen.
- Empfehlungen ansehen, eigene Filmeinträge hinzufügen oder bearbeiten und zwischen hellem und dunklem Design wechseln.
- Gastmodus, Demoprofil oder ein lokales Profil verwenden und die lokalen Profildaten exportieren, importieren oder zurücksetzen.

Profile sind nur lokale Namen in diesem Browser. Es gibt kein Backend, kein Serverkonto und keine Passworterfassung; Listen und Bewertungen bleiben im lokalen Speicher des Browsers.

## Lokal starten

Die Datei `index.html` im Browser öffnen oder im Repository-Verzeichnis mit Python 3 einen statischen Server starten:

```bash
python -m http.server 8000
```

Anschließend `http://localhost:8000` öffnen.

## Tests

Mit Node.js 24, ohne zusätzliche Pakete:

```bash
node --check app.js
node --test tests/import-and-render.test.cjs
```

Diese Prüfungen umfassen die Syntaxprüfung und sechs Regressionstests für Import und Darstellung. Importierte Daten werden vor der Verwendung geprüft, und Filmtexte werden über DOM-Eigenschaften statt über HTML-Zeichenketten dargestellt. [GitHub Actions CI](https://github.com/ersin-simsek/movie-tracker/actions/workflows/ci.yml) führt dieselben Prüfungen bei Pushes und Pull Requests nach `main` aus.

## Bildquellen

Die Filmplakate werden über TMDB bereitgestellt, und Trailer-Links öffnen eine YouTube-Suche. Dies ist ein nichtkommerzielles Studienprojekt.
