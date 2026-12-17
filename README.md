# Beyond the Interface — WarDude

The personal developer portfolio of Ganiu Waris (WarDude).

An engineering-focused portfolio exploring the relationship between
thoughtful interfaces, application architecture, and reliable software systems.

Rather than simply displaying project screenshots, the portfolio presents
projects through engineering case studies, actual application interfaces,
functional playgrounds, and interactive demonstrations.

**Live Portfolio:** [wardude.vercel.app](https://wardude.vercel.app)

## Features

- Responsive, editorial-inspired interface
- Engineering-focused project case studies
- Functional browser-based utility playground
- Interactive engineering demonstrations
- Actual application screenshot galleries
- GSAP-powered motion system
- Keyboard navigation and reduced-motion support
- Dynamic project metadata
- Generated social sharing image
- Automatic sitemap and robots configuration
- Optimized route prefetching
- Responsive image optimization

## Selected Projects

| Project              | Description                                                                                                                 | Status         | Links                                                                                                                         |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| DevKit               | Privacy-focused developer workspace featuring 12 browser-based utilities, local computation, and keyboard-driven navigation | Published      | [Live](https://devkit.wardude.workers.dev) · [Source](https://github.com/DevWarDude/devkit)                                   |
| Handyman Marketplace | Two-sided service marketplace connecting customers and local professionals through structured service workflows             | In development | [Case Study](https://wardude.vercel.app/projects/handyman-marketplace)                                                        |
| WarDude Task API     | Authenticated task management REST API built with ASP.NET Core, Entity Framework Core, and PostgreSQL                       | Completed      | [Source](https://github.com/DevWarDude/wardude-task-api) · [Case Study](https://wardude.vercel.app/projects/wardude-task-api) |
| CanvasFlow           | Visual website builder with component editing, responsive previews, local persistence, and HTML export                      | Live MVP       | [Live](https://fox-canvasflow.vercel.app) · [Source](https://github.com/DevWarDude/canvasflow)                                |
| Oryndiq              | Website analytics SaaS platform built around ASP.NET Core and PostgreSQL                                                    | In development | [Case Study](https://wardude.vercel.app/projects/oryndiq)                                                                     |

## Interactive Engineering Exhibits

The portfolio includes interactive environments that demonstrate
the engineering concepts behind each project.

| Exhibit           | Project              | Functionality                                                                              |
| ----------------- | -------------------- | ------------------------------------------------------------------------------------------ |
| Utility Lab       | DevKit               | Functional JSON formatting, validation, minification, UUID generation, and SHA-256 hashing |
| Request Simulator | Handyman Marketplace | Service request lifecycle and state transitions                                            |
| API Playground    | WarDude Task API     | REST API request and response simulation                                                   |
| Visual Studio     | CanvasFlow           | Interactive visual component editing demonstration                                         |
| Analytics Lab     | Oryndiq              | Data transformation, filtering, and visualization prototype                                |

The DevKit Utility Lab performs real computations directly in the browser
using native JavaScript and browser APIs.

The remaining exhibits are standalone educational demonstrations.
They do not connect to the underlying project APIs or production databases.

## Performance

During a previous Google PageSpeed Insights laboratory audit,
the deployed portfolio homepage achieved the following scores:

| Category       | Mobile | Desktop |
| -------------- | ------ | ------- |
| Performance    | 100    | 100     |
| Accessibility  | 100    | 100     |
| Best Practices | 100    | 100     |
| SEO            | 100    | 100     |

These scores represent laboratory measurements at the time of testing.
They predate the latest portfolio updates and do not represent continuous
real-world performance guarantees.

## Technology Stack

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- GSAP
- Lucide React

### Browser APIs

- Web Crypto API
- Clipboard API
- Native JSON processing

### Development and Code Quality

- ESLint
- Prettier
- Git
- GitHub

### Deployment

- Vercel

## Project Structure

```text
src/
├── app/          # Application routes and metadata
├── assets/       # Actual project screenshots
├── components/
│   ├── exhibits/ # Interactive engineering playgrounds
│   ├── layout/   # Shared application layout
│   ├── motion/   # Animation and motion components
│   ├── sections/ # Homepage sections
│   └── ui/       # Reusable interface components
├── data/         # Projects, capabilities and site configuration
└── lib/          # Exhibit logic and shared utilities

public/
├── brand/        # Brand assets
└── resume/       # Professional resume
```

## Getting Started

Clone the repository:

```bash
git clone https://github.com/DevWarDude/portfolio-v2.git
cd portfolio-v2
```

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Configuration

Set the following environment variable to the public website URL
before building for production:

```env
SITE_URL=https://your-domain.example
```

The portfolio intentionally disables search engine indexing when
a production HTTPS URL has not been configured.

## Quality Checks

Format the source code:

```bash
npm run format
```

Run linting, type checking, and production build verification:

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
- Privacy-conscious application design.
- Performance through measurable improvements.
- Reusable and extensible component architecture.
- Honest representation of project capabilities.

## Author

**Ganiu Waris — WarDude**

Frontend developer expanding into backend and full-stack
software engineering with C# and .NET.

Focused on building thoughtful interfaces, maintainable applications,
and reliable software systems.

- Portfolio: https://wardude.vercel.app
- GitHub: https://github.com/DevWarDude
- X: https://x.com/DevWarDude

---

Built with attention to detail, engineering curiosity,
and a commitment to continuous learning.
