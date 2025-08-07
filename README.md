# Prime Homes - Professional Real Estate Website

A modern, responsive real estate website built with React, TypeScript, and Tailwind CSS. Prime Homes showcases frame houses and properties with a beautiful, user-friendly interface.

## 🏠 Features

### Core Functionality
- **Property Showcase**: Browse available frame houses and properties
- **Property Details**: Detailed property pages with images, features, and descriptions
- **Responsive Design**: Mobile-first design that works on all devices
- **Smooth Animations**: Framer Motion powered page transitions and interactions
- **Modern UI/UX**: Clean, professional design with Tailwind CSS

### Pages & Sections
- **Home Page**: Hero section, property catalog, team showcase, and more
- **Properties**: Complete property listing with filtering options
- **Property Detail**: Individual property pages with image galleries
- **Construction**: Construction services and process information
- **Portfolio**: Project showcase and completed works
- **About**: Company information and team details
- **Contact**: Contact form and location information

### Technical Features
- **TypeScript**: Full type safety and better development experience
- **React Router**: Client-side routing with smooth transitions
- **Framer Motion**: Advanced animations and micro-interactions
- **Tailwind CSS**: Utility-first CSS framework for rapid development
- **Vite**: Fast development server and build tool
- **ESLint**: Code quality and consistency

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd prime-homes
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

## 📁 Project Structure

```
prime-homes/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.tsx      # Navigation header
│   │   ├── Footer.tsx      # Site footer
│   │   ├── HeroSection.tsx # Homepage hero
│   │   ├── PropertyCard.tsx # Property display cards
│   │   └── ...             # Other components
│   ├── pages/              # Page components
│   │   ├── Home.tsx        # Homepage
│   │   ├── Properties.tsx  # Property listings
│   │   ├── PropertyDetail.tsx # Individual property pages
│   │   └── ...             # Other pages
│   ├── data/               # Static data
│   │   └── properties.ts   # Property data and types
│   ├── utils/              # Utility functions
│   │   └── localStorage.ts # Local storage utilities
│   ├── App.tsx             # Main app component
│   └── main.tsx            # Application entry point
├── public/                 # Static assets
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind CSS configuration
└── vite.config.ts          # Vite configuration
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint for code quality

## 🎨 Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling framework
- **Framer Motion** - Animation library
- **React Router DOM** - Client-side routing
- **Lucide React** - Icon library
- **ESLint** - Code linting

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🏗️ Property Types

The application supports various property types:
- **Frame Houses**: Modern, eco-friendly construction
- **Apartments**: Urban living spaces
- **Villas**: Luxury residential properties

## 🔧 Customization

### Adding New Properties
Edit `src/data/properties.ts` to add new properties:

```typescript
{
  id: 'unique-id',
  title: 'Property Name',
  price: 'From $XXX,XXX',
  area: 'XXm²',
  beds: X,
  baths: X,
  location: 'Location Name',
  image: 'image-url',
  images: ['image-url-1', 'image-url-2'],
  description: 'Property description',
  features: ['Feature 1', 'Feature 2'],
  type: 'house' | 'apartment' | 'villa',
  status: 'available' | 'sold' | 'pending',
  yearBuilt: 2024,
  lotSize: 'XXXm²'
}
```

### Styling
- Modify `tailwind.config.js` for theme customization
- Update component styles in individual component files
- Global styles in `src/index.css`

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`

### Deploy to Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For support or questions, please contact the development team.

---

**Prime Homes** - Building dreams, one frame at a time. 🏠✨
