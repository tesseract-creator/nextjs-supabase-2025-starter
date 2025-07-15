# 🚀 Next.js 15 + Supabase Starter 2025

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-15.3.3-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Ready-3ECF8E?style=for-the-badge&logo=supabase)](https://supabase.com/)
[![MIT License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

**A modern, production-ready Next.js 15 starter with TypeScript, Tailwind CSS, Framer Motion, and Supabase integration.**

[Live Demo](#) • [Get Started](#-quick-start) • [Documentation](#-documentation) • [Deploy](#-deployment)

</div>

---

## 📸 Screenshots

<div align="center">

### 🏠 Landing Page

![Landing Page](public/assets/images/landing-page.png)
*Beautiful, responsive landing page with dark/light mode support*

### 📱 Mobile Experience  

![Mobile View](public/assets/images/mobile-view.png)
*Fully responsive design optimized for all devices*

### 🎨 Component Showcase

![Components](public/assets/images/components-showcase.png)
*Rich component library with smooth animations*

</div>

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 🎨 **Design & UI**

- ✅ Beautiful, modern design system
- ✅ Dark/light mode with system preference
- ✅ Fully responsive (mobile-first)
- ✅ Smooth Framer Motion animations
- ✅ Glass morphism effects
- ✅ Custom CSS variables & utilities

</td>
<td width="50%">

### ⚡ **Technical Stack**

- ✅ **Next.js 15.3.3** with App Router
- ✅ **TypeScript** with strict mode
- ✅ **Tailwind CSS** utility-first styling
- ✅ **Framer Motion** animations
- ✅ **Supabase** integration ready
- ✅ **ESLint + Prettier** code quality

</td>
</tr>
</table>

### 🧩 **Components Included**

| Component | Description | Preview |
|-----------|-------------|---------|
| 🧭 **Navigation** | Responsive nav with theme toggle | ![Nav](docs/images/nav-preview.png) |
| 🦸 **Hero Section** | Animated hero with rotating text | ![Hero](docs/images/hero-preview.png) |
| 🎥 **Video Player** | Placeholder for product demos | ![Video](docs/images/video-preview.png) |
| ⭐ **Features** | Expandable feature showcase | ![Features](docs/images/features-preview.png) |
| 💰 **Pricing** | Comparison table with CTAs | ![Pricing](docs/images/pricing-preview.png) |
| 💬 **Testimonials** | Customer reviews carousel | ![Testimonials](docs/images/testimonials-preview.png) |
| ❓ **FAQ** | Accordion-style questions | ![FAQ](docs/images/faq-preview.png) |
| 📧 **Email Capture** | Newsletter signup forms | ![Email](docs/images/email-preview.png) |

---

## 🏃‍♂️ Quick Start

### 1️⃣ **Clone & Install**

```bash
# Clone the repository
git clone https://github.com/tesseract-creator/nextjs-supabase-2025-starter.git
cd nextjs-supabase-2025-starter

# Install dependencies
npm install
```

### 2️⃣ **Environment Setup**

```bash
# Copy environment template
cp .env.example .env.local

# Edit your environment variables
# Add your Supabase credentials, API keys, etc.
```

### 3️⃣ **Start Development**

```bash
# Start the development server
npm run dev

# Open http://localhost:3000
```

### 4️⃣ **Customize Your Brand**

- 🎨 Update colors in `src/app/globals.css`
- 🖼️ Replace logos in `/public/assets/logos/`
- 📝 Edit content in component files
- 🚀 Deploy to your favorite platform

---

## 🔧 Configuration

<details>
<summary><b>📋 Environment Variables</b></summary>

Create a `.env.local` file with these variables:

```bash
# 🗄️ Supabase (Required for database features)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# 📧 Email Marketing (Optional)
KIT_API_KEY=your_kit_api_key
SENDGRID_API_KEY=your_sendgrid_api_key
SENDGRID_TEMPLATE_ID=your_sendgrid_template_id

# 📊 Analytics (Optional)
NEXT_PUBLIC_MICROSOFT_CLARITY_ID=your_clarity_project_id
NEXT_PUBLIC_GA_MEASUREMENT_ID=your_ga_measurement_id

# 🔒 Security & Monitoring (Optional)
SENTRY_DSN=your_sentry_dsn
NEXT_PUBLIC_SENTRY_DSN=your_sentry_dsn
RATE_LIMIT_API_KEY=your_rate_limit_key

# 🌐 Site Configuration
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NODE_ENV=production
```

</details>

<details>
<summary><b>🎨 Brand Customization</b></summary>

### Colors

Update your brand colors in `src/app/globals.css`:

```css
:root {
  --brand-primary: 218 50 41;    /* Your primary color */
  --brand-secondary: 92 38 35;   /* Your secondary color */
  --brand-accent: 224 57 47;     /* Your accent color */
}
```

### Logos

Replace these files in `/public/assets/logos/`:

- `logo-light.svg` - Full logo for light theme
- `logo-dark.svg` - Full logo for dark theme  
- `icon-light.svg` - Icon for mobile (light)
- `icon-dark.svg` - Icon for mobile (dark)

### Content

Key files to customize:

- `src/components/HeroOptimized.tsx` - Hero section
- `src/components/Features.tsx` - Product features
- `src/components/Pricing.tsx` - Pricing plans
- `src/components/Testimonials.tsx` - Customer reviews
- `src/components/FAQ.tsx` - Questions & answers

</details>

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | 🔥 Start development server |
| `npm run build` | 🏗️ Build for production |
| `npm start` | 🚀 Start production server |
| `npm run lint` | 🔍 Run ESLint checks |
| `npm run typecheck` | 📝 Run TypeScript checks |
| `npm run format` | ✨ Format code with Prettier |
| `npm run test` | 🧪 Run test suite |

---

## 🚀 Deployment

<div align="center">

### Deploy with one click to your favorite platform

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/tesseract-creator/nextjs-supabase-2025-starter)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/tesseract-creator/nextjs-supabase-2025-starter)

</div>

<details>
<summary><b>🔧 Manual Deployment Instructions</b></summary>

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Add your environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

This template works with:

- **Netlify** - Static site hosting
- **AWS Amplify** - Full-stack deployment
- **Railway** - Container deployment
- **Digital Ocean** - App platform
- **Heroku** - Container deployment

**Build Settings:**

- Build command: `npm run build`
- Start command: `npm start`
- Node version: `18.x` or `20.x`

</details>

---

## 📁 Project Structure

```text
📦 nextjs-supabase-2025-starter/
├── 📂 .github/                 # GitHub templates & workflows
├── 📂 docs/                    # Documentation & screenshots
│   └── 📂 images/             # README images
├── 📂 public/                  # Static assets
│   ├── 📂 assets/
│   │   ├── 📂 logos/          # Brand logos
│   │   └── 📂 images/         # Public images
│   └── 📄 favicon.ico
├── 📂 src/                     # Source code
│   ├── 📂 app/                # Next.js App Router
│   │   ├── 📂 api/            # API routes
│   │   ├── 📄 globals.css     # Global styles
│   │   ├── 📄 layout.tsx      # Root layout
│   │   └── 📄 page.tsx        # Homepage
│   ├── 📂 components/         # React components
│   │   ├── 📂 ui/            # Reusable UI components
│   │   └── 📄 *.tsx          # Page components
│   └── 📂 lib/               # Utility functions
├── 📄 .env.example            # Environment template
├── 📄 .gitignore             # Git ignore rules
├── 📄 CLAUDE.md              # AI assistant guidelines
├── 📄 CONTRIBUTING.md        # Contribution guidelines
├── 📄 LICENSE                # MIT license
├── 📄 next.config.ts         # Next.js configuration
├── 📄 package.json           # Dependencies
├── 📄 README.md              # This file
├── 📄 tailwind.config.js     # Tailwind configuration
└── 📄 tsconfig.json          # TypeScript configuration
```

---

## 🎯 What's Included vs What You Add

<table>
<tr>
<td width="50%">

### ✅ **Included Out of the Box**

- Complete UI component library
- Responsive design system
- Dark/light mode toggle
- Smooth animations & transitions
- TypeScript setup
- Development tooling
- SEO optimization
- Performance optimization
- Error boundaries
- Loading states
- Accessibility features

</td>
<td width="50%">

### 📝 **You Need to Add**

- Your actual content & copy
- Real logos & branding assets
- Supabase database schema
- Authentication workflows
- Email marketing setup
- Analytics configuration
- Payment integration
- Your specific business logic
- Custom API endpoints
- Production monitoring

</td>
</tr>
</table>

---

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

<details>
<summary><b>🔄 Development Workflow</b></summary>

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

</details>

---

## 📚 Documentation

- 📘 [Next.js Documentation](https://nextjs.org/docs)
- 🎨 [Tailwind CSS Docs](https://tailwindcss.com/docs)
- ⚡ [Framer Motion Guide](https://framer.com/motion)
- 🗄️ [Supabase Documentation](https://supabase.com/docs)
- 🔧 [Component API Reference](docs/components.md)

---

## 🆘 Support

<div align="center">

[![GitHub Issues](https://img.shields.io/github/issues/tesseract-creator/nextjs-supabase-2025-starter)](https://github.com/tesseract-creator/nextjs-supabase-2025-starter/issues)
[![GitHub Discussions](https://img.shields.io/github/discussions/tesseract-creator/nextjs-supabase-2025-starter)](https://github.com/tesseract-creator/nextjs-supabase-2025-starter/discussions)

</div>

- 🐛 **Bug Reports**: [Open an issue](https://github.com/tesseract-creator/nextjs-supabase-2025-starter/issues/new?template=bug_report.md)
- 💡 **Feature Requests**: [Request a feature](https://github.com/tesseract-creator/nextjs-supabase-2025-starter/issues/new?template=feature_request.md)
- 💬 **Questions**: [Join discussions](https://github.com/tesseract-creator/nextjs-supabase-2025-starter/discussions)

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Credits

<div align="center">

**Built with ❤️ by [Tesseract Creator](https://github.com/tesseract-creator)**

Made possible by these amazing technologies:

[![Next.js](https://img.shields.io/badge/-Next.js-000000?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/-TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/-Tailwind%20CSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/-Framer%20Motion-0055FF?style=flat&logo=framer)](https://framer.com/motion)
[![Supabase](https://img.shields.io/badge/-Supabase-3ECF8E?style=flat&logo=supabase&logoColor=white)](https://supabase.com/)

### ⭐ If this project helped you, please give it a star

[![GitHub Stars](https://img.shields.io/github/stars/tesseract-creator/nextjs-supabase-2025-starter?style=social)](https://github.com/tesseract-creator/nextjs-supabase-2025-starter/stargazers)

</div>

---

<div align="center">

**Ready to build something amazing? [Get started now!](#-quick-start) 🚀**

</div>
