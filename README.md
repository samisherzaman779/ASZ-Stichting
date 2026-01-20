# ASZ Stichting - Bespoke Tailoring Portfolio

A modern, premium portfolio website for ASZ Stichting, built with Next.js 15, TypeScript, Tailwind CSS, and shadcn/ui.

## ✨ Features

- 🎨 **Premium Design** - Luxury fashion-inspired UI with custom theme
- 🌓 **Dark/Light Mode** - Seamless theme switching
- 📱 **Fully Responsive** - Mobile-first design approach
- ⚡ **Performance Optimized** - Built with Next.js App Router
- ♿ **Accessible** - WCAG compliant components
- 🎯 **SEO Ready** - Optimized metadata and structure

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Components:** shadcn/ui + Radix UI
- **Icons:** Lucide React
- **Fonts:** Inter + Playfair Display
- **Theme:** next-themes

## 📂 Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with fonts and theme
│   └── page.tsx            # Main landing page
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── layout/
│   │   ├── Navbar.tsx      # Navigation with mobile menu
│   │   └── Footer.tsx      # Footer with links
│   └── sections/
│       ├── Hero.tsx        # Hero section
│       ├── About.tsx       # About section
│       ├── Services.tsx    # Services showcase
│       ├── Portfolio.tsx   # Work gallery
│       ├── Testimonials.tsx # Client testimonials
│       └── Contact.tsx     # Contact form
├── lib/
│   ├── constants.ts        # App constants and data
│   └── utils.ts            # Utility functions
└── styles/
    └── globals.css         # Global styles and theme variables
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ASZ_Tailor_Portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎨 Customization

### Theme Colors

Edit `styles/globals.css` to customize the color palette:

```css
:root {
  --background: 42 15% 97%;    /* Off-white stone */
  --primary: 235 40% 22%;      /* Midnight blue */
  --accent: 35 65% 55%;        /* Warm copper */
  /* ... */
}
```

### Content

Update constants in `lib/constants.ts`:
- Navigation links
- Services
- Testimonials
- Portfolio items
- Contact information

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Sections

1. **Hero** - Eye-catching landing with brand statement
2. **About** - Company story and values
3. **Services** - Tailoring services offered
4. **Portfolio** - Showcase of work (filterable)
5. **Testimonials** - Client reviews and trust indicators
6. **Contact** - Contact form and information
7. **Footer** - Links and social media

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## ♿ Accessibility

- Semantic HTML5
- ARIA labels where needed
- Keyboard navigation support
- Focus indicators
- Color contrast compliance

## 📄 License

This project is private and proprietary.

## 👤 Author

**ASZ Tailors**
- Website: [asztailors.com]
- Email: info@asztailors.com
- Phone: +1 (555) 123-4567

---

Built with ❤️ using Next.js and Tailwind CSS
