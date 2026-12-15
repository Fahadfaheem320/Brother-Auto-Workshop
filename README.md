# Brother EFI & Hybrid Auto Workshop

## Development plan

1. Establish a React, TypeScript, Vite and Tailwind foundation.
2. Create a shared, accessible site shell and reusable brand components.
3. Implement eight independent routes with dedicated content and metadata.
4. Add motion, responsive navigation, a gallery lightbox, WhatsApp links and a validated contact-to-WhatsApp form.
5. Verify the production build and check the local experience across routes and viewport sizes.

## Project architecture

```text
src/
  app/          Router, navigation, shared site layout and footer
  components/   Reusable buttons, cards, motion and page sections
  data/         Typed service, gallery and business content
  pages/        Home, About, Services, EFI & Hybrid, Specialized Services,
                Gallery, Why Choose Us and Contact
  styles/       Tailwind entry point and global design system
  main.tsx      React application entry point
```

Each route renders its own page inside the shared site layout. Shared visual elements
are data-driven, while page-specific sections remain composed in their page components.
The contact form validates in the browser and hands the prepared inquiry to WhatsApp;
it does not claim to send data to a backend.

## Run locally

```sh
npm install
npm run dev
```

Build and type-check with `npm run build`.

## Deploy to Firebase Hosting

The Firebase Hosting public directory is `dist`, and unknown paths are rewritten
to the app entry point so React Router routes work on direct visits.

```sh
npm run build
firebase deploy --only hosting
```

Select your Firebase project with `firebase use --add` before the first deploy.

## Brand and content notes

The visual direction is inspired by the supplied navy-and-metallic-gold workshop poster.
The website uses original layouts and the business facts supplied in the brief. It does
not invent reviews, certifications, awards, opening hours or performance statistics.
