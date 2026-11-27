# Jayamurugan Balaji — Portfolio

A personal developer portfolio built with Next.js 16, TypeScript, Tailwind CSS, and Framer Motion.

## Project Structure

```
app/            → Next.js App Router pages & layouts
components/     → React components
  ui/           → Reusable UI primitives
data/           → Central content file (edit your profile here)
public/         → Static assets
  images/       → Photos and OG image (add your photo here)
  video/        → Intro video (add intro.mp4 here)
  certificates/ → Certificate files
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Customizing Your Profile

Edit `data/content.ts` to update:
- Your personal info, bio, and stats
- Technologies and skill categories
- Journey / timeline entries
- Project details

## Setting Up the Contact Form (EmailJS)

1. Create a free account at [emailjs.com](https://www.emailjs.com)
2. Copy `.env.local.example` to `.env.local`
3. Fill in your Service ID, Template ID, and Public Key
4. Uncomment the EmailJS block in `components/Contact.tsx`

## Adding Your Photo & Video

- **Profile photo:** Add to `public/images/profile.jpg` and update `About.tsx`
- **Intro video:** Add `public/video/intro.mp4` and uncomment the `<video>` element in `components/ui/IntroVideo.tsx`
- **Resume:** Add `public/Jayamurugan_Balaji_Resume.pdf`

## Deployment

Deploy to Vercel:

```bash
npx vercel
```

Remember to add your environment variables in the Vercel dashboard.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React, React Icons
- **Email:** EmailJS (configure separately)
