# Positivus Digital Marketing Agency

A modern, responsive website for Positivus, a digital marketing agency specializing in helping businesses grow and succeed online. The site showcases the agency's services, team, case studies, and provides a contact form for potential clients.

## Overview

This project is a single-page application (SPA) built with React and Vite, featuring a clean and professional design using Tailwind CSS. The website includes multiple sections that highlight the agency's expertise in digital marketing, including SEO, PPC advertising, social media marketing, email marketing, content creation, and analytics.

## Features

- **Hero Section**: Eye-catching introduction with call-to-action for consultations
- **Services**: Detailed showcase of six core services:
  - Search Engine Optimization (SEO)
  - Pay-per-Click (PPC) Advertising
  - Social Media Marketing
  - Email Marketing
  - Content Creation
  - Analytics and Tracking
- **Team**: Profiles of the skilled team members with their roles and experience
- **Case Studies**: Showcase of successful projects
- **Process**: Overview of the agency's working methodology
- **Testimonials**: Client feedback and reviews
- **Contact Form**: Interactive form for inquiries and quotes
- **Responsive Design**: Optimized for desktop and mobile devices

## Tech Stack

- **Frontend Framework**: React 19.2.0
- **Build Tool**: Vite 7.2.4
- **Styling**: Tailwind CSS 4.1.17
- **Development Tools**:
  - ESLint for code linting
  - Vite React Plugin for fast development

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd voicene
   ```

2. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open your browser and visit `http://localhost:5173` (or the port shown in the terminal).

## Available Scripts

- `npm run dev` - Starts the development server
- `npm run build` - Builds the project for production
- `npm run lint` - Runs ESLint to check for code issues
- `npm run preview` - Previews the production build locally

## Project Structure

```
frontend/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/          # Images and media files
│   ├── components/      # React components
│   │   ├── Brands.jsx
│   │   ├── CaseStudies.jsx
│   │   ├── Contact.jsx
│   │   ├── CTA.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Process.jsx
│   │   ├── Services.jsx
│   │   ├── Team.jsx
│   │   └── Testimonials.jsx
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # App entry point
│   ├── App.css          # Global styles
│   └── index.css        # Additional styles
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
└── eslint.config.js     # ESLint configuration
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
