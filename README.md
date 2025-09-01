# DeepFlx Digital Marketing Agency Website

## Overview

DeepFlx is a modern, responsive digital marketing agency website built with React, TypeScript, and Tailwind CSS. This website showcases the agency's services, portfolio, and contact information in an engaging and interactive manner.

## Features

- **Responsive Design**: Fully responsive layout that works on all devices from mobile to desktop
- **Modern UI**: Clean, modern interface with animations and transitions using Framer Motion
- **Multi-step Contact Form**: Interactive form with FormSubmit integration for email delivery
- **Portfolio Showcase**: Filterable portfolio with detailed project information
- **Service Showcase**: Highlights the agency's services with detailed descriptions
- **Client Testimonials**: Display of client feedback and success stories

## Technologies Used

- **React**: Frontend library for building user interfaces
- **TypeScript**: Static typing for enhanced development experience
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Framer Motion**: Animation library for smooth transitions and effects
- **Vite**: Build tool for fast development and optimized production builds
- **FormSubmit**: Form submission service for contact form functionality

## Services Offered

The website showcases the following services:

1. **Meta Ads**: Facebook & Instagram advertising solutions
2. **Google Ads**: Search, Display & Local ad campaigns
3. **Graphic Designing**: Creative posters, branding, and ad designs
4. **Power BI Dashboard**: Business intelligence and data visualization
5. **AI Automation**: Automated workflow solutions with AI
6. **Content Creation**: Engaging and effective content strategies
7. **Pro Video Editing**: Professional video production for ads and social media
8. **SEO & Performance Optimization**: Search engine and website performance optimization

## Project Structure

```
project/
├── public/
│   └── images/
│       └── portfolio/  # Portfolio project images
├── src/
│   ├── components/     # React components
│   │   ├── About.tsx
│   │   ├── Clients.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Portfolio.tsx
│   │   └── Services.tsx
│   ├── data/           # Centralized data management
│   │   ├── clients.ts
│   │   ├── projects.ts
│   │   └── services.ts
│   ├── App.tsx         # Main application component
│   ├── index.css       # Global styles
│   └── main.tsx        # Application entry point
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## Key Components

### Header
The navigation header with links to different sections of the website.

### Hero
The main landing section with a call to action.

### Services
Displays the agency's service offerings with icons and descriptions.

### Portfolio
A filterable portfolio showcase with detailed project information. Users can filter by service category and search for specific projects.

### Contact
A multi-step form that collects client information and project requirements, with integration to FormSubmit for email delivery.

### Clients
Displays logos and testimonials from satisfied clients.

### Footer
Contains contact information, social links, and a site map.

## Contact Form

The contact form is a multi-step process collecting:

1. **Personal Information**: Name, email, phone
2. **Business Information**: Company, position, website
3. **Project Details**: Service type, budget, timeline
4. **Message**: Additional details and requirements

Form submissions are handled via FormSubmit and delivered to the specified email address.

## Portfolio

The portfolio section displays projects organized by service category, with:

- Filtering by service type
- Search functionality
- Detailed project view with:
  - Project description
  - Technologies used
  - Results achieved
  - Client testimonials (when available)

## Getting Started

### Prerequisites
- Node.js (v14 or later)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/deepflx-project.git
cd deepflx-project
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Start the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
# or
yarn build
```

The build artifacts will be located in the `dist/` directory.

## Customization

### Adding Portfolio Projects
To add new projects, modify the `src/data/projects.ts` file following the existing structure.

### Adding Services
To add new services, update the `src/data/services.ts` file.

### Adding Clients
To add new clients, update the `src/data/clients.ts` file.

## License

This project is licensed under the MIT License - see the LICENSE file for details.
