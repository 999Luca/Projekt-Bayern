# FC Bayern Fan Dashboard

Modern Angular dashboard concept for FC Bayern fans with match insights, squad overview, player cards, filters, and interactive UI elements.

## Live Project Focus

- Informative fan dashboard with polished UI/UX
- Team and Matches pages with functional navigation
- Interactive player cards, spotlight section, and modal details
- Local image assets for reliable rendering

## Tech Stack

- Angular 19 (Standalone Components + Router)
- TypeScript
- CSS (custom styling, responsive layout)

## Features

- Hero section with performance snapshot
- Team overview stats and form indicators
- Player card system with unified portrait format
- Team page with search and position filters
- Matches page with competition and home/away filters
- Match detail modal and player detail lightbox
- Bayern-themed custom header and footer

## Project Structure

```text
src/app/
	components/
		header/
		player-card/
	pages/
		home/
		team/
		matches/
	app.routes.ts
public/images/
	players/
	fc-bayern-crest-official.png (optional)
```

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npx ng serve
```

3. Open:

```text
http://localhost:4200
```

## Production Build

```bash
npm run build
```

Output directory:

```text
dist/fc-bayern-dashboard
```

## Assets and Crest

- Player images are served from `public/images/players`.
- Optional official crest file path used by app:
	- `public/images/fc-bayern-crest-official.png`
- If missing, app falls back to the local custom crest SVG.

## Notes

- This is a portfolio/demo project and not an official FC Bayern product.
- Logos, names, and media rights should be handled according to license terms before public/commercial use.

## Author

Created as a frontend portfolio project using Angular.
