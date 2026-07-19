# Talha Ilyas — Portfolio

React + Tailwind CSS v4 + Vite. Content is pulled from your resume; framed as
a "personal API console" — each section reads like an endpoint (`GET /about`,
`POST /contact`), and the hero mocks a `curl` request/response.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL. `npm run build` produces a production
build in `dist/`.

## Contact form (optional)

The form works out of the box — it validates and shows a friendly fallback
toast pointing to your email. To make it actually send mail, create a free
account at [emailjs.com](https://emailjs.com), set up a service + template,
copy `.env.example` to `.env`, and fill in the three IDs.

## Structure

```
src/
  App.jsx                Assembles all sections
  index.css               Tailwind import + design tokens (colors, fonts)
  components/              Reveal, SectionHeading, StatusPill, Button, Card,
                           Navbar, Footer — shared building blocks
  hooks/useToast.jsx        Toast notification system
  constants/social.js       Email / phone / LinkedIn / GitHub
  data/                     profile, skills, services, experience, projects,
                           timeline, faq, testimonials — all your content,
                           separate from markup
  Pages/                    Hero, About, Skills, Services, Experience,
                           Projects, Timeline, Testimonials, FAQ, Contact
                           — one section each
```

## Notes

- `data/testimonials.js` has `SHOW_TESTIMONIALS = false` since there's no
  quote to show yet — flip it to `true` once you have one or two.
- `lucide-react` is pinned to `0.577.0` — the newer 1.x line drops brand
  icons (GitHub/LinkedIn), which this design uses in the footer and hero.
- Colors, fonts, and spacing all live in `src/index.css` under `@theme` —
  change a value there and it updates everywhere.
