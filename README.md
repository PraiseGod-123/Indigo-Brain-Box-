<div align="center">

<i<img src="https://capsule-render.vercel.app/api?type=waving&color=0:000000,50:171334,100:6c5fd6&height=240&section=header&text=Indigo%20Brain%20Box&fontColor=f4f2fb&fontSize=60&fontAlignY=38&desc=Something%20is%20growing%20in%20the%20dark.&descSize=20&descAlignY=58&animation=twinkling" alt="Indigo Brain Box" width="100%" />

<br />

![Status](https://img.shields.io/badge/status-in_the_light-6c5fd6?style=for-the-badge&labelColor=171334)
![Reach](https://img.shields.io/badge/reach-everywhere-c3bcf5?style=for-the-badge&labelColor=171334)
![Doors](https://img.shields.io/badge/doors-opening_soon-9fe1cb?style=for-the-badge&labelColor=171334)

<br />

<i>Every great thing started as a thought nobody else could see.</i>

</div>

<br />

## <img src="https://api.iconify.design/tabler/zoom-question.svg?color=%236c5fd6" width="26" align="top" /> &nbsp;The riddle

> I am born from a question you haven't asked yet. <br />
> I grow quietly, in the dark. <br />
> I see the road before you walk it. <br />
> I care where you're going, never where you're from. <br />
>
> **What am I?**

<br />

## <img src="https://api.iconify.design/tabler/puzzle.svg?color=%236c5fd6" width="26" align="top" /> &nbsp;Eight clues, one answer

<div align="center">

<table>
<tr>
<td align="center" width="25%"><br /><img src="https://api.iconify.design/tabler/bulb.svg?color=%236c5fd6" width="44" /><br /><br /><sub><b>SPARK</b></sub><br /><br /></td>
<td align="center" width="25%"><br /><img src="https://api.iconify.design/tabler/seedling.svg?color=%236c5fd6" width="44" /><br /><br /><sub><b>SEED</b></sub><br /><br /></td>
<td align="center" width="25%"><br /><img src="https://api.iconify.design/tabler/brain.svg?color=%236c5fd6" width="44" /><br /><br /><sub><b>MIND</b></sub><br /><br /></td>
<td align="center" width="25%"><br /><img src="https://api.iconify.design/tabler/route.svg?color=%236c5fd6" width="44" /><br /><br /><sub><b>PATH</b></sub><br /><br /></td>
</tr>
<tr>
<td align="center" width="25%"><br /><img src="https://api.iconify.design/tabler/box.svg?color=%236c5fd6" width="44" /><br /><br /><sub><b>BOX</b></sub><br /><br /></td>
<td align="center" width="25%"><br /><img src="https://api.iconify.design/tabler/world.svg?color=%236c5fd6" width="44" /><br /><br /><sub><b>WORLD</b></sub><br /><br /></td>
<td align="center" width="25%"><br /><img src="https://api.iconify.design/tabler/key.svg?color=%236c5fd6" width="44" /><br /><br /><sub><b>KEY</b></sub><br /><br /></td>
<td align="center" width="25%"><br /><img src="https://api.iconify.design/tabler/moon-stars.svg?color=%236c5fd6" width="44" /><br /><br /><sub><b>NIGHT</b></sub><br /><br /></td>
</tr>
</table>

</div>

<br />

## <img src="https://api.iconify.design/tabler/hourglass.svg?color=%236c5fd6" width="26" align="top" /> &nbsp;Where we are

```
  ✦ spark     ██████████  lit
  ✦ seed      ██████████  planted
  ✦ roots     ████████░░  spreading
  ✦ bloom     ██░░░░░░░░  coming
```

<br />

<div align="center">

<img src="https://api.iconify.design/tabler/sparkles.svg?color=%236c5fd6" width="34" />

### _What's in the box?_

**Not yet.** Watch this space.

<br />

![React](https://img.shields.io/badge/React_19-171334?style=flat-square&logo=react&logoColor=c3bcf5)
![Vite](https://img.shields.io/badge/Vite_8-171334?style=flat-square&logo=vite&logoColor=c3bcf5)
![React Router](https://img.shields.io/badge/React_Router_7-171334?style=flat-square&logo=reactrouter&logoColor=c3bcf5)
![Supabase](https://img.shields.io/badge/Supabase-171334?style=flat-square&logo=supabase&logoColor=c3bcf5)

</div>

<br />

<details>
<summary><img src="https://api.iconify.design/tabler/tool.svg?color=%236c5fd6" width="18" align="top" /> &nbsp;<b>For builders on the team</b> (click to open)</summary>

<br />

### Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview the production build
npm run lint     # check the code
```

### Connect the backend

Follow [`supabase/SETUP.md`](supabase/SETUP.md), then copy `.env.example` to `.env.local` and add the Supabase Project URL and publishable key. Without keys the site runs in preview mode.

> **Never** commit `.env.local`, and never put the `sb_secret_…` key in the frontend.

### Project structure

```
public/              static files (favicon, images)
supabase/            database schema and setup guide
src/
  config/site.js     site-wide settings: contact email, social links, founder info
  lib/api.js         service layer: sign up, log in, password reset, contact form
  lib/supabase.js    the connection to Supabase (reads .env.local)
  lib/auth/          who is logged in (AuthProvider, useAuth)
  components/        shared pieces: Navbar, Footer, Logo, StarField, AuthLayout, ...
  pages/             one file per public route
  index.css          design tokens, responsive layout classes, buttons, form fields
  app/               the signed-in app (everything under /app)
    AppLayout.jsx    sidebar + top bar shell
    app.css          app styles
    components/      Sidebar, IdeaCard, shared UI pieces
    data/            app data and logic
    store/           app data, synced to Supabase (cloudSync.js)
    pages/           one file per app screen
```

### Routes

| Path                                                       | Page          |
| ---------------------------------------------------------- | ------------- |
| `/`                                                        | Home          |
| `/about`                                                   | About         |
| `/explore`                                                 | Explore       |
| `/how-it-works`                                            | How it works  |
| `/pricing`                                                 | Pricing       |
| `/blog`                                                    | Blog          |
| `/contact`                                                 | Contact       |
| `/privacy`, `/terms`                                       | Legal         |
| `/login`, `/signup`, `/forgot-password`, `/reset-password` | Accounts      |
| `/app`                                                     | Dashboard     |
| `/app/chat`                                                | Chat          |
| `/app/ideas`                                               | Idea Box      |
| `/app/roadmaps`                                            | Roadmaps      |
| `/app/validate`                                            | Validate      |
| `/app/estimate`                                            | Estimate      |
| `/app/business-plan`                                       | Business plan |
| `/app/marketing`                                           | Marketing     |
| `/app/funding`                                             | Funding       |
| `/app/learn`                                               | Learn         |
| `/app/profile`, `/app/billing`, `/app/settings`            | Account       |
| anything else                                              | 404           |

</details>

<br />

<div align="center">

<sub>✦ &nbsp; Built in the dark, for the bold &nbsp; ✦</sub> <br />
<sub>© 2026 Indigo Brain Box. All rights reserved.</sub>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:6c5fd6,50:171334,100:000000&height=120&section=footer" width="100%" />

</div>
