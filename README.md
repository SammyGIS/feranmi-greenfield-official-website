# Feranmi Greenfield Resources Ltd Website

A modern, professional website for Feranmi Greenfield Resources Ltd - a leading construction and engineering company.

## 🚀 Features

- **Modern Design**: Sleek, professional design with smooth animations
- **Responsive**: Fully responsive design that works on all devices
- **Project Showcase**: Dedicated pages for completed and ongoing projects
- **Image Galleries**: Interactive image galleries with navigation
- **Content Management**: Sanity CMS integration for easy content updates
- **SEO Optimized**: Built-in SEO optimization for better search rankings
- **Performance**: Optimized for speed and performance

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons
- **CMS**: Sanity
- **Language**: TypeScript
- **Font**: Poppins (Google Fonts)

## 📦 Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd feranmi-greenfield-website
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up environment variables**
   \`\`\`bash
   cp .env.example .env.local
   \`\`\`
   Fill in your Sanity project details and other configuration.

4. **Run the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

\`\`\`
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx          # Homepage
│   └── projects/         # Projects pages
├── components/           # Reusable components
├── lib/                 # Utility functions and data
├── sanity/              # Sanity schemas and configuration
├── public/              # Static assets
└── package.json         # Dependencies and scripts
\`\`\`

## 🎨 Customization

### Colors
The website uses a custom emerald color palette. You can modify colors in `tailwind.config.js`.

### Fonts
The website uses Poppins font. You can change this in `app/layout.tsx`.

### Content
All content is managed through the centralized data file in `lib/data.ts` and can be connected to Sanity CMS.

## 📱 Pages

- **Homepage**: Company overview, services, testimonials, contact
- **Projects**: Listing of completed and ongoing projects
- **Project Detail**: Individual project pages with comprehensive information
- **About**: Company information and team (to be added)
- **Contact**: Contact form and information (to be added)

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run type-check` - Run TypeScript type checking
- `npm run format` - Format code with Prettier

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms
The website can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 📊 Performance

The website is optimized for performance with:
- Image optimization
- Code splitting
- Lazy loading
- Minimal bundle size
- Fast loading times

## 🔒 Security

Security features included:
- Content Security Policy headers
- XSS protection
- CSRF protection
- Secure environment variable handling

## 📞 Support

For support or questions about this project, please contact:
- Email: contact@feranmigreenfield.com
- Phone: +234 802 955 0118

## 📄 License

This project is proprietary and confidential. All rights reserved by Feranmi Greenfield Resources Ltd.
