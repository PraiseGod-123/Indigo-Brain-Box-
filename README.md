# Indigo Brain Box

Indigo helps people discover business ideas matched to their interests and turns them into a step-by-step roadmap with real numbers.

## Tech stack

- **Frontend:** React 19 + Vite 8 + React Router 7
- **Backend:** _to be decided in Step 2_

## Getting started

```bash
npm install
npm run dev      # start the dev server at http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview the production build
npm run lint     # check the code
```

## Project structure

```
public/            static files (favicon, images)
src/
  config/site.js   site-wide settings: contact email, social links, founder info
  lib/api.js       service layer; backend calls get plugged in here (Steps 2 & 3)
  components/      shared pieces: Navbar, Footer, Logo, StarField, AuthLayout, ...
  pages/           one file per public route
  index.css        design tokens, responsive layout classes, buttons, form fields
  app/             the logged-in app (everything under /app)
    AppLayout.jsx  sidebar + top bar shell
    app.css        app styles
    components/    Sidebar, IdeaCard, shared UI pieces
    data/          idea library, Indigo's matching logic, roadmap template, money maths, menu
    store/         app data (saved in the browser until the backend is connected)
    pages/         one file per app screen
```

The app currently saves data in the browser (localStorage). Steps 2 and 3 move it to the backend;
Step 7 replaces `src/app/data/indigo.js` with a real AI call.

## Routes

| Path                                            | Page                                           |
| ----------------------------------------------- | ---------------------------------------------- |
| `/`                                             | Home                                           |
| `/about`                                        | About + founder                                |
| `/explore`                                      | Explore ideas                                  |
| `/how-it-works`                                 | How it works                                   |
| `/pricing`                                      | Pricing                                        |
| `/blog`                                         | Blog                                           |
| `/contact`                                      | Contact                                        |
| `/privacy`, `/terms`                            | Legal (drafts)                                 |
| `/login`, `/signup`, `/forgot-password`         | Auth (no navbar/footer)                        |
| anything else                                   | 404                                            |
| `/app`                                          | Main app (after login): dashboard              |
| `/app/chat`                                     | Chat with Indigo (idea suggestions)            |
| `/app/ideas`                                    | Idea Box: saved, in progress, used             |
| `/app/roadmaps`                                 | Step-by-step launch plan per idea              |
| `/app/validate`                                 | Readiness check for an idea                    |
| `/app/estimate`                                 | Startup cost, profit and break-even calculator |
| `/app/business-plan`                            | Editable business plan, printable to PDF       |
| `/app/marketing`                                | Name ideas, social posts, launch checklist     |
| `/app/funding`                                  | Funding options and investor readiness         |
| `/app/learn`                                    | Short guides                                   |
| `/app/profile`, `/app/billing`, `/app/settings` | Account                                        |

## Before launch

- Fill in `src/config/site.js` (contact email, social links, founder bio). Empty social links stay hidden.
- Put images in `public/`: `about-hero.jpg`, `coverup.jpg`, `hero.png`.
- Have the Privacy Policy and Terms reviewed by a lawyer.
