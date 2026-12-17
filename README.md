# TaskFlow

An independently implemented Angular 20 practice project. The reference exercise is a small standalone Angular application; this implementation covers equivalent learning objectives with its own code, sample data and responsive layout.

## Start locally

Prerequisites: Node.js 20.19+ (or a compatible newer LTS version), npm and Git.

```bash
npm ci
npm start
```

Open http://localhost:4200.

```bash
npm run build
npm test
```

## Pages and Angular concepts

| Route | Feature |
| --- | --- |
| `/` | Home and navigation |
| `/task` | Task creation, examples, removal, clearing, signal and computed count; uppercase/date/custom colour pipes |
| `/courses` | Available-course computed filter, keyboard/form submission, update/set, effect logging |
| `/catalogue` | Product cards with required inputs; scoped cart service with constructor injection and inject(); live quantity and total |
| `/about` | Summary of the learning objectives |

The header demonstrates interpolation, event binding and disabled property binding. Each page is a standalone component. The catalogue provides one CartService instance for itself and its descendant product cards. All demo data is held in memory, so refresh or navigation can reset local state. No server or database is required.

## Project structure

- `src/app/app.routes.ts` — page routing.
- `src/app/{task,courses,catalogue,home,about,header,product-card}` — standalone components and templates.
- `src/app/services/cart.service.ts` — reactive cart state.
- `src/app/models/` — task/product interfaces.
- `src/app/pipes/title-color.pipe.ts` — custom pipe.
- `tests/core.test.ts` — core state, header, cart and pipe unit tests.

## Git

This repository contains the source, configuration, lockfile and tests. Generated build output and node_modules are ignored.
