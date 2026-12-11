# Beyond the Interface — WarDude

The personal developer portfolio of Ganiu Waris (WarDude).

An engineering-focused portfolio exploring the relationship
between thoughtful interfaces, application architecture,
and reliable software systems.

Rather than simply displaying project screenshots, the
portfolio presents projects through engineering case studies,
actual application interfaces, and interactive demonstrations.

## Features

- Responsive, editorial-inspired interface
- Engineering-focused project case studies
- Interactive project demonstrations
- Application screenshot galleries
- GSAP-powered motion system
- Keyboard navigation and reduced-motion support
- Dynamic project metadata
- Generated social sharing image
- Automatic sitemap and robots configuration

## Featured Projects

| Project | Description | Status |
| --- | --- | --- |
| WarDude Bank API V3 | RESTful banking API built with ASP.NET Core and PostgreSQL | Published |
| Handyman Marketplace | Service marketplace connecting customers and local professionals | In development |
| CanvasFlow | Visual website builder with local project persistence | MVP ready |
| WarDude Task API | Task management backend built with C# and .NET | In development |
| Oryndiq | Analytics dashboard application | Coming soon |

The interactive exhibits are educational simulations.
They do not connect to the underlying project APIs or
production databases.

## Technology Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- GSAP
- Lucide React
- ESLint
- Prettier

## Project Structure

```text
src/
├── app/          # Routes and metadata
├── assets/       # Project screenshots
├── components/   # UI, sections, exhibits and motion
├── data/         # Projects, profile and site configuration
└── lib/          # Exhibit logic and utilities

public/
├── brand/        # Brand assets
└── resume/       # Professional resume
```

## Getting Started

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Production Configuration

Set the following environment variable to the public
website URL before building for production:

```env
SITE_URL=https://your-domain.example
```

The portfolio intentionally disables search engine indexing
when a production HTTPS URL has not been configured.

## Quality Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

Start the production server:

```bash
npm run start
```

## Engineering Principles

- Maintainability over unnecessary complexity.
- Meaningful interactions over decorative effects.
- Accessibility as part of development.
- Clear separation between presentation and application logic.
- Honest representation of project capabilities.

## Author

**Ganiu Waris — WarDude**

Frontend developer expanding into backend and
full-stack software engineering.

- GitHub: https://github.com/DevWarDude
- X: https://x.com/DevWarDude

Built with attention to detail and a commitment
to continuous learning.
