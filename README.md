# Allan Rodríguez — Portfolio

Personal portfolio of Allan Rodríguez, a full-stack developer based in Costa Rica.

**Live site:** [allanrodriguez.vercel.app](https://allanrodriguez.vercel.app)

![Portfolio home page](public/og-image.png)

## Features

- Responsive layout, with dedicated mobile and desktop versions of the Services and Stack sections
- Scroll-driven animations with Framer Motion and smooth scrolling with Lenis
- Contact form backed by a serverless function, with server-side validation and a honeypot field against spam
- Accessible mobile menu with focus management and keyboard support
- Responsive WebP images and self-hosted fonts

## Tech stack

| Area | Tools |
| --- | --- |
| Frontend | React 19, Tailwind CSS 4, Framer Motion, Lenis |
| Contact form | Vercel Functions, Resend |
| Tooling | Vite, ESLint |
| Hosting | Vercel |

## Getting started

Requires Node.js 22.13 or later.

```bash
git clone https://github.com/AllanRV09/portfolio.git
cd portfolio
npm install
npm run dev
```

### Contact form

`npm run dev` only runs the frontend. To test the form locally:

1. Copy `.env.example` to `.env` and add your [Resend](https://resend.com) API key:

   ```env
   RESEND_API_KEY=your_api_key
   ```

2. Set your own recipient address in `api/contact.js`.
3. Run the project with the [Vercel CLI](https://vercel.com/docs/cli):

   ```bash
   npx vercel dev
   ```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Project structure

```text
api/            Serverless contact endpoint
public/         Fonts, resume and social preview image
src/
├── assets/     Project images
├── components/ Reusable UI components
├── context/    Smooth scrolling provider
├── data/       Site content
├── hooks/      Custom React hooks
└── sections/   Page sections
```

## Contact

- [LinkedIn](https://www.linkedin.com/in/allanrodriguezv)
- [Email](mailto:allanrod0908@gmail.com)
