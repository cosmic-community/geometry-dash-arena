# Geometry Dash Arena

A Geometry Dash–style web game powered by Cosmic content for dynamic level selection, difficulty metadata, and visual theming.

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS
- **Content:** Cosmic for level data and visuals

## Features
- Cosmic-powered level list with difficulty badges
- Interactive canvas gameplay with jump controls
- Score tracking and instant restart
- Responsive, arcade-inspired UI
- Server-side content fetching for secure Cosmic access

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69c6d814f9808e52fa7d7cac&clone_repository=69c6d8f7f9808e52fa7d7cc0)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> No content model prompt provided - app built from existing content structure

### Code Generation Prompt

> a geometry dash game

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Cosmic SDK

## Getting Started

### Prerequisites
- Bun installed
- A Cosmic bucket with access keys

### Installation
```bash
bun install
bun run dev
```

Add your Cosmic credentials to your hosting provider’s environment variables:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`
- `COSMIC_WRITE_KEY`

## Cosmic SDK Examples
```ts
import { cosmic } from '@/lib/cosmic'

export async function getLevels() {
  const response = await cosmic.objects.find({ type: 'levels' }).depth(1)
  return response.objects
}
```

## Cosmic CMS Integration
This app uses Cosmic to fetch level objects. Each level can include:
- Difficulty (select-dropdown)
- Speed and gravity (numbers)
- Theme color and images (text + file)

## Deployment Options
- **Vercel:** Recommended for Next.js apps
- **Netlify:** Suitable for static export or SSR

Be sure to add your Cosmic environment variables in the hosting dashboard.

<!-- README_END -->