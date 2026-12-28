# Kindikeri Srujan Kumar Reddy — Personal Portfolio

A clean, minimal personal portfolio website for **Kindikeri Srujan Kumar Reddy**, a B.Tech Computer Science and Engineering student specializing in **Data Science & Data Engineering** at Lovely Professional University.

Built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**.

## Features

- **Hero Section**: Introduction, social links (GitHub, LinkedIn, Email, Website), circular profile photo, **Preview CV** modal, **Download CV**, and **Active CV** selector.
- **CV Preview & Active CV Management**:
  - Embedded PDF preview modal (`Preview CV`) with download, Escape/backdrop/X close, and background scroll locking.
  - Active CV selector modal (`Select Active CV`) supporting `General Resume` and `Data Science Resume` with `localStorage` persistence.
- **About Me**: Academic background, areas of interest, and engineering goals.
- **Technological DNA (Skills)**: Interactive skill categories with detail modals.
- **Internships & Professional Training**: Expandable experience cards with highlights and certificates.
- **Featured Projects**: Category filters (`All`, `AI`, `Full Stack`, `Data Engineering`, `Machine Learning`, `Data Visualization`), initial 4-project grid with **View More Projects / Show Less** toggle, and detailed project showcase view.
- **LifeFlow Project Showcase**: Dedicated spotlight for **LifeFlow – Personal Life Management Platform**.
- **Certificates & Certifications**: Interactive certificate carousel and detail modal.
- **Achievements & Education**: Academic timeline and notable accomplishments.
- **Get in Touch**: Contact information cards with one-click email copy-to-clipboard, availability card, and validated contact form powered by `@emailjs/browser`.

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`)
- **Build Tool**: Vite 6
- **Email Delivery**: EmailJS (`@emailjs/browser`)

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation & Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/SrujanKindikeri/Portfolio-main.git
   cd Portfolio-main
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables (optional, required for live contact form delivery):
   ```bash
   cp .env.example .env
   ```
   Fill in your EmailJS credentials in `.env`:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`

4. Start the development server (runs on `http://localhost:3000`):
   ```bash
   npm run dev
   ```

5. Build for production:
   ```bash
   npm run build
   ```

6. Preview the production build:
   ```bash
   npm run preview
   ```

## Deployment

### Vercel

1. Push the repository to GitHub.
2. Import the project into [Vercel](https://vercel.com/).
3. Vercel will automatically detect the Vite configuration (`npm run build` -> `dist`).
4. Add the `VITE_EMAILJS_*` environment variables in the Vercel dashboard if using the contact form.
5. Deploy.

### Static Hosting / GitHub Pages

Run `npm run build` and deploy the generated `dist/` folder.

## Contact

- **GitHub**: [github.com/SrujanKindikeri](https://github.com/SrujanKindikeri)
- **LinkedIn**: [linkedin.com/in/kindiekri-srujan](https://www.linkedin.com/in/kindiekri-srujan/)
- **Email**: [kindikerisr@gmail.com](mailto:kindikerisr@gmail.com)
