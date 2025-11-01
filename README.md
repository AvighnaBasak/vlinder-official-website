# Vlinder Browser Landing Page

A beautiful, modern landing page for Vlinder Browser built with React, TypeScript, Tailwind CSS, and Framer Motion.

✨ **Live**: [Deployed on Vercel](#) | 🌐 **Browser**: [Vlinder-Browser](https://github.com/AvighnaBasak/Vlinder-Browser)

## 🎨 Features

- **Animated Hero Section**: Stunning geometric shapes with smooth animations
- **Interactive 3D Scroll**: Browser showcase with 3D perspective effects
- **Feature Showcase**: Auto-rotating feature presentations
- **Download Section**: Version table with direct GitHub releases
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Modern Stack**: React 18, TypeScript, Tailwind CSS, and Framer Motion
- **shadcn/ui Ready**: Configured with shadcn/ui component structure
- **Fast Development**: Powered by Vite for instant HMR
- **Vercel Ready**: Configured for one-click deployment

## 🚀 Quick Start

### Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` to see your landing page!

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
vlinder-web/
├── src/
│   ├── components/
│   │   └── ui/
│   │       └── shape-landing-hero.tsx    # Hero component
│   ├── lib/
│   │   └── utils.ts                      # Utility functions (cn)
│   ├── App.tsx                           # Main app component
│   ├── main.tsx                          # Entry point
│   └── index.css                         # Global styles with Tailwind
├── public/                               # Static assets
├── index.html                            # HTML entry point
├── package.json                          # Dependencies
├── tsconfig.json                         # TypeScript config
├── vite.config.ts                        # Vite config
├── tailwind.config.js                    # Tailwind config
└── postcss.config.js                     # PostCSS config
```

## 🛠️ Tech Stack

- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe development
- **Vite**: Next-generation frontend tooling
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Production-ready animation library
- **lucide-react**: Beautiful icon library
- **shadcn/ui**: Component structure and utilities

## 🎯 Component: HeroGeometric

The hero section component is fully customizable:

```tsx
<HeroGeometric
  badge="🦋 Vlinder Browser"
  title1="Browse Smarter"
  title2="Build Better"
  description="Your custom description here"
/>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `badge` | string | "Design Collective" | Badge text above title |
| `title1` | string | "Elevate Your Digital Vision" | First line of title |
| `title2` | string | "Crafting Exceptional Websites" | Second line of title (gradient) |
| `description` | string | "Crafting exceptional..." | Description text |

## 🎨 Customization

### Colors

Edit `tailwind.config.js` to customize colors:

```js
theme: {
  extend: {
    colors: {
      // Add your custom colors here
    }
  }
}
```

### Animations

Modify animations in `src/components/ui/shape-landing-hero.tsx`:

- Adjust `ElegantShape` props for different animations
- Change gradient colors via the `gradient` prop
- Modify timing with `delay`, `duration` values

### Shapes

Add or remove floating shapes by adding/removing `<ElegantShape />` components:

```tsx
<ElegantShape
  delay={0.8}
  width={250}
  height={70}
  rotate={10}
  gradient="from-blue-500/[0.15]"
  className="left-[50%] top-[50%]"
/>
```

## 📦 Adding More Components

This project is set up with shadcn/ui structure. To add more components:

1. Create components in `src/components/ui/`
2. Use the `cn()` utility from `@/lib/utils` for className merging
3. Import and use in your pages

## 🔧 Configuration Files

### TypeScript (`tsconfig.json`)

- Path mapping configured (`@/*` → `./src/*`)
- Strict mode enabled
- Modern ES2020 target

### Vite (`vite.config.ts`)

- React plugin configured
- Path aliases set up
- Fast HMR enabled

### Tailwind (`tailwind.config.js`)

- shadcn/ui color variables
- Custom animations
- Responsive breakpoints

## 🌐 About Vlinder Browser

Vlinder Browser is a fully-featured, tabbed web browser built on Electron with:

- ✅ Comprehensive Chrome extension support
- 🤖 AI chat integration
- 🔖 Bookmarks and history management
- 🎨 Themes and custom backgrounds
- 📥 Download manager
- 🔒 Password management

Learn more in [VLINDER_README.md](./VLINDER_README.md)

## 📝 Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run server` | Run Express server (legacy) |

## 🤝 Contributing

Feel free to customize this landing page for your Vlinder Browser project!

## 📄 License

ISC

---

Built with ❤️ for Vlinder Browser

