# 👨‍💻 Andy Montalvo — Portfolio

My personal portfolio website, built with React, TypeScript and Vite. It showcases my experience, education, skills and projects.

**Live site:** [andymontalvowd-portfolio.netlify.app](https://andymontalvowd-portfolio.netlify.app/)

## Sections

- **Hello** — introduction with an animated typewriter effect
- **Experience** — professional timeline with automatically calculated durations
- **Education**
- **Skills** — interactive 3D cloud of technology icons
- **Projects** — cards with live demos and source code links
- **Contact**

## Tech stack

- TypeScript
- React
- Vite
- Styled Components
- react-icon-cloud + Simple Icons
- react-parallax-tilt, react-scroll, react-simple-typewriter
- Deployed on Netlify

## Featured projects

| Project | Live demo | Code |
| --- | --- | --- |
| Pizza Store (React + Spring Boot) | [Demo](https://spring-pizza-store.netlify.app/) | [Client](https://github.com/amontalvof/springboot-pizza-client) · [Server](https://github.com/amontalvof/springboot-pizza-server) |
| TULOGO E-Commerce (React + Node.js) | [Demo](https://tulogo-ecommerce.netlify.app/) | [Frontend](https://github.com/amontalvof/ts-frontend-ecommerce) · [Backend](https://github.com/amontalvof/ts-backend-ecommerce) |
| Effortless React (custom hooks library) | [Storybook](https://amontalvof.github.io/effortless-react/) | [Repo](https://github.com/amontalvof/effortless-react) |

## Project structure

```
src
├── components   # Reusable UI (NavBar, Timeline, Card, GlassCard...)
├── constants    # Content: experience, education, projects, menu
├── helpers
├── hooks        # Custom hooks (media queries, scroll, events)
├── types
└── views        # Page sections
```

Content lives in `src/constants`, so updating the portfolio doesn't require touching components.

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build
npm run preview   # preview the build
```

## Contact

[LinkedIn](https://www.linkedin.com/in/andy-montalvo-6a9a37148) · [GitHub](https://github.com/amontalvof)
