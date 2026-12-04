# Simran Hospital — Demo Website

A responsive multi-specialty hospital web application for **Simran Hospital** built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **React Router**, and **Lucide React**.

## Features
- **Two-Tier Header & Sticky Navigation**: Utility top bar (`+91 98000 00000`, `info@simranhospital.com`, Appointment, Find a Doctor, Health/Lab Packages), sticky `#00aecd` navigation bar with dropdowns, inline search across doctors/specialties/packages, and responsive mobile drawer.
- **Homepage Showcase**:
  - Multi-slide Hero Banner Carousel
  - 14-card **Service & Specialities** grid (`Gynaecology and Obstetric`, `Emergency & Trauma Centre`, `Dental`, `ENT`, and 10 **Simran Centres of Excellence**)
  - **Simran Hospital** About section
  - **Latest at Simran** (alternating 50/50 split News & Events cards, featured Blog card, and interactive Corporate Video modal)
  - **Patient Speaks** testimonial cards
  - **Our Hospital Network & Care Footprint** with category filter pills, summary stats, and unit carousel
  - **Simran Updates** showcase with exterior lightbox, community outreach feed, and `@simranhospital` gallery
  - **3-Band Footer** with transparent implant/stent pricing modals and NABH-aligned quality badge
- **Interactive Pages**:
  - `/find-a-doctor` — Filter by specialty, search by name/procedure, view doctor profiles, and jump to appointment booking
  - `/book-an-appointment` — Interactive consultation scheduling with instant reference ID confirmation
  - `/health-lab-packages` — Preventive, Cardiac, Gastro, and Kidney screening packages with `Book Now` modal
  - `/centres-of-excellence` & `/centres-of-excellence/:slug` — Full clinical department directory and detail views
  - `/overview`, `/news-and-media`, `/paramedics`, `/careers`, `/contact-us`
- **Floating Widgets**: Collapsible mid-right Quick Help drawer, bottom-right **Simran Hospital Help Desk** chat widget (collapsed by default), and `#e53d34` Back-to-Top button.

## Setup & Run Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build production bundle (TypeScript check + Vite build)
npm run build

# Preview production build
npm run preview
```
