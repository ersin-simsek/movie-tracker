[English](README.md) | [Türkçe](README.tr.md) | [Deutsch](README.de.md)

# MovieTracker

[Live-Anwendung öffnen](https://ersin-simsek.github.io/movie-tracker/)

## Projekthintergrund

MovieTracker wurde im Rahmen des Kurses für Webanwendungsprogrammierung während meines Erasmus+-Studiums in Polen entwickelt.

Die responsive Webanwendung ermöglicht es, Filme zu entdecken, persönliche Merklisten anzulegen, Filme zu bewerten und die eigenen Sehaktivitäten zu organisieren.

Das Projekt wurde als Frontend-Anwendung mit JavaScript und lokalem Browserspeicher entwickelt.

## Funktionen

- Den integrierten Filmkatalog durchsuchen. Nach Titel, Regie oder Handlung suchen, nach Genre filtern und nach Bewertung, Jahr oder Titel sortieren.
- Eine Merkliste anlegen, Filme als gesehen markieren, Favoriten speichern und persönliche Bewertungen bis zu fünf Sternen vergeben. Zuletzt aufgerufene Filme und Statistiken ansehen.
- Empfehlungen ansehen, eigene Filmeinträge hinzufügen oder bearbeiten und zwischen hellem und dunklem Design wechseln.
- Gastmodus, Demoprofil oder ein lokales Profil verwenden. Lokale Profildaten exportieren, importieren oder zurücksetzen.

## Technik und Daten

HTML, CSS und JavaScript ohne Framework. GitHub Pages stellt die statische Anwendung bereit. Der Filmkatalog wird im Client mitgeliefert. Profile, Listen und Bewertungen liegen im Local Storage des aktuellen Browsers. Profile dienen der lokalen Zuordnung. Die Anwendung hat kein Backend, keine serverseitige Anmeldung und erfasst keine Passwörter.

## Lokal starten

Die Datei `index.html` im Browser öffnen oder im Repository-Verzeichnis mit Python 3 einen statischen Server starten.

```bash
python -m http.server 8000
```

Anschließend `http://localhost:8000` öffnen.

## Bildquellen

Die Filmplakate werden über TMDB geladen. Die Trailer-Links öffnen eine YouTube-Suche. Die Anwendung entstand als nichtkommerzielles Studienprojekt.
