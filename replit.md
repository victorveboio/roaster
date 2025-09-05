# RosterMasters Employee Scheduling Platform

## Overview

RosterMasters is a static website for an employee scheduling SaaS platform designed to help small-to-medium businesses optimize their workforce management. The platform focuses on smart shift planning that improves productivity and team satisfaction through AI-powered scheduling algorithms, conflict detection, and real-time team visibility.

The website serves as a marketing and information portal featuring company information, product features, pricing plans, and contact capabilities. It's built as a fully static site using only HTML, CSS, and vanilla JavaScript without any external frameworks or dependencies.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Technology Stack**: Pure HTML5, CSS3, and vanilla JavaScript
- **Design Pattern**: Component-based architecture using JavaScript modules
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox
- **Component Injection**: Dynamic header, footer, and pricing card injection via JavaScript modules

### File Structure
- **Page Organization**: Each page lives in its own directory with `index.html`
- **Asset Organization**: Centralized CSS in `/css/styles.css`, JavaScript components in `/js/` directory
- **Component Files**: 
  - `/js/header.js` - Navigation header with mobile hamburger menu
  - `/js/footer.js` - Site footer with contact and navigation links
  - `/js/plans.js` - Pricing plan cards with feature comparisons

### Design System
- **Color Palette**: Royal Blue primary (#1A73E8), Emerald Green accent (#34A853), Light Gray background (#F5F6FA)
- **Typography**: Poppins for headings, Roboto for body text via Google Fonts
- **CSS Architecture**: CSS custom properties for consistent theming, modular component styling
- **Responsive Strategy**: Mobile-first breakpoints with progressive enhancement

### Content Management
- **Static Content**: All content embedded directly in HTML files
- **SEO Optimization**: Meta tags, Open Graph properties, semantic HTML structure
- **Page Structure**: Consistent hero sections, feature grids, and call-to-action patterns

### Navigation System
- **Header Component**: Responsive navigation with mobile hamburger menu
- **Menu States**: Collapsible mobile menu, inline desktop navigation
- **Active State Management**: JavaScript-based current page highlighting

## External Dependencies

### Third-Party Services
- **Google Fonts API**: Poppins and Roboto font families
- **Font Loading**: Web font optimization with display=swap parameter

### Browser APIs
- **DOM Manipulation**: Native JavaScript for component injection and interactivity
- **Responsive Design**: CSS Media Queries for breakpoint management
- **Form Handling**: Native HTML5 form validation and JavaScript event handling

### Hosting Requirements
- **Static File Hosting**: Compatible with any static site hosting service
- **Domain Configuration**: Designed for rostermasters.org domain
- **File Serving**: Standard web server file serving for HTML, CSS, JS assets

Note: The website is designed to be completely self-contained with no external runtime dependencies beyond Google Fonts, making it highly portable and fast-loading.