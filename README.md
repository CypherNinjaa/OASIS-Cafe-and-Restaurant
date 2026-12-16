# Oasis Cafe & Restro

A responsive restaurant and cafe website for Oasis Cafe & Restro, located on Boring Road in Patna, Bihar. The site presents the restaurant menu, dish details, offers, table reservations, guest reviews, legal information, and WhatsApp ordering links.

**Live site:** https://cypherninjaa.github.io/OASIS-Cafe-and-Restaurant/

## Features

- Responsive React interface with animated sections and mobile navigation
- 240+ dish catalog with category filtering and a full menu view
- Dish quantities and an interactive order tray
- Table booking interface for lunch, cafe, dinner, and late-hour slots
- Opening, student ID, birthday, and kitty-party offers
- WhatsApp order and booking links
- Restaurant hours, address, Google Maps location, and contact details
- SEO metadata, Open Graph tags, sitemap, and restaurant structured data
- Automated deployment to GitHub Pages

## Tech Stack

- React 19
- TypeScript
- Vite 6
- Tailwind CSS 4
- Motion
- GSAP
- Lucide React

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Installation

```bash
git clone https://github.com/CypherNinjaa/OASIS-Cafe-and-Restaurant.git
cd OASIS-Cafe-and-Restaurant
npm install
```

### Development

```bash
npm run dev
```

Vite prints the local development URL in the terminal, typically `http://localhost:5173`.

### Production Build

```bash
npm run build
npm run preview
```

The build output is generated in `dist/`.

## Environment Variables

Create a `.env.local` file in the project root if the reviews API is configured:

```env
VITE_REVIEWS_API_URL=https://example.com/api/reviews
```

The GitHub Actions deployment passes this value from the `VITE_REVIEWS_API_URL` repository variable.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check the project and create the production build |
| `npm run preview` | Preview the production build locally |

## Project Structure

```text
src/
  components/      React UI sections and dialogs
  data/            Menu catalog, dishes, offers, and restaurant information
  services/        External API integration
  styles/          Global styles
  App.tsx          Main application views and state
  main.tsx         React entry point
public/
  images/          Brand and dish assets
  robots.txt
  sitemap.xml
scripts/
  prepare-dishes.mjs
  prepare-logos.mjs
.github/workflows/
  deploy.yml       GitHub Pages deployment workflow
```

## Deployment

The repository includes a GitHub Actions workflow that builds and deploys `dist/` to GitHub Pages on pushes to `main` or through manual workflow dispatch.

In repository settings, configure GitHub Pages to use **GitHub Actions** as the deployment source.

## Restaurant Information

- **Address:** Dhiraj Complex, 1st Floor, opposite Lata Kunj, Boring Road, Patna, Bihar 800001
- **Hours:** Monday–Sunday, 10:30 AM–11:30 PM
- **Phone / WhatsApp:** +91 9631433477, +91 7070095467
- **Map:** https://maps.app.goo.gl/Tatjyie5FPosLow18

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
