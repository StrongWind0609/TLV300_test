# TLV300 - WHOIS Lookup Application

A modern, full-stack WHOIS lookup application built with TypeScript, React, and Express. Features a stunning dark theme with glass morphism effects, beautiful gradients, and smooth animations.

## ✨ Features

- 🔍 **Domain Information Lookup** - Get comprehensive domain details
- 👤 **Contact Information Lookup** - Retrieve registrant and contact details
- 🎨 **Stunning UI** - Glass morphism design with sophisticated color system
- 📱 **Responsive Design** - Perfect on all device sizes with mobile-first approach
- ⚡ **Full TypeScript** - Complete type safety across frontend and backend
- 🚀 **Performance Optimized** - Request cancellation and efficient state management
- 🎭 **Smooth Animations** - Elegant transitions, hover effects, and loading states
- 🌟 **Modern Design System** - Beautiful gradients, shadows, and interactive elements
- 🎯 **Enhanced UX** - Intuitive form layout with perfect alignment

## 🛠️ Tech Stack

### Frontend
- **React 19** with TypeScript
- **Custom CSS** with advanced design system and glass morphism
- **CSS Grid & Flexbox** for perfect responsive layouts
- **Hooks** for state management and side effects
- **Modern CSS Features** - CSS variables, backdrop-filter, advanced gradients
- **Responsive Design** with mobile-first approach

### Backend
- **Express.js** with TypeScript
- **Node.js** with modern ES2020 features
- **WHOIS API Integration** with error handling
- **CORS** enabled for cross-origin requests

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **WHOIS API Key** (from [WhoisXML API](https://whoisxmlapi.com/))

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd TLV300
```

2. **Install backend dependencies**
```bash
cd backend
npm install
```

3. **Install frontend dependencies**
```bash
cd ../frontend
npm install
```

### Environment Setup

Create a `.env` file in the backend directory:

```env
WHOIS_API_KEY=your_whois_api_key_here
WHOIS_API_URL=https://www.whoisxmlapi.com/whoisserver/WhoisService
PORT=3001
```

### Running the Application

1. **Start the backend server** (in development mode):
```bash
cd backend
npm run dev
```

2. **Start the frontend development server**:
```bash
cd frontend
npm start
```

3. **Open your browser** and navigate to [http://localhost:3000](http://localhost:3000)

### Quick Start

1. **Clone and install**:
```bash
git clone <repository-url>
cd TLV300
cd backend && npm install
cd ../frontend && npm install
```

2. **Set up environment** (create `backend/.env`):
```env
WHOIS_API_KEY=your_api_key_here
PORT=3001
```

3. **Start both servers**:
```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend  
cd frontend && npm start
```

4. **Enjoy the beautiful UI** at [http://localhost:3000](http://localhost:3000) 🎉

## 📡 API Endpoints

| Endpoint | Method | Parameters | Description |
|----------|--------|------------|-------------|
| `/api/whois` | GET | `name`, `type` | Lookup domain information |
| `/health` | GET | - | Health check endpoint |

### Query Parameters

- **`name`** (required): Domain name to lookup (e.g., `example.com`)
- **`type`** (optional): Information type (`domain`, `contact`, or `both`)

### Example Requests

```bash
# Domain information only
GET /api/whois?name=example.com&type=domain

# Contact information only
GET /api/whois?name=example.com&type=contact

# Both domain and contact information
GET /api/whois?name=example.com&type=both
```

## 🎨 Design System

### Color Palette
- **Base**: Deep space theme (`#0f0f23`, `#1a1a2e`, `#16213e`)
- **Panels**: Sophisticated dark surfaces (`#1e2749`, `#2a3441`, `#252d3a`)
- **Text**: Warm whites with high contrast (`#f1f5f9`, `#e2e8f0`, `#94a3b8`)
- **Brand**: Modern purple to cyan gradient (`#9333ea` → `#06b6d4` → `#a855f7`)
- **Accent**: Vibrant cyan spectrum (`#0891b2` → `#06b6d4` → `#22d3ee`)
- **Status**: Refined colors for success, warning, error, and info states

### Visual Effects
- **Glass Morphism**: Semi-transparent backgrounds with backdrop blur
- **Layered Shadows**: Sophisticated shadow system (sm, md, lg, xl, 2xl)
- **Gradient System**: Multi-stop gradients for depth and beauty
- **Interactive States**: Hover, focus, and active state animations
- **Smooth Transitions**: 0.3s ease for all animations

### Typography
- **Headings**: 900 weight with gradient text effects
- **Body**: 400-500 weight with high contrast
- **Labels**: 600 weight with proper spacing and letter-spacing
- **Interactive**: Enhanced focus states and accessibility

## 🏗️ Project Structure

```
TLV300/
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   └── whois.ts
│   │   └── server.ts
│   ├── dist/                    # Compiled JavaScript
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Domain.tsx
│   │   │   ├── DomainDetailsTable.tsx
│   │   │   ├── ContactDetailsTable.tsx
│   │   │   ├── Domain.test.tsx
│   │   │   ├── DomainDetailsTable.test.tsx
│   │   │   └── ContactDetailsTable.test.tsx
│   │   ├── hooks/
│   │   │   └── useWhois.ts
│   │   ├── App.tsx
│   │   ├── App.css              # Advanced design system
│   │   ├── App.test.tsx
│   │   └── setupTests.ts
│   ├── public/
│   ├── package.json
│   └── tsconfig.json
└── README.md
```

## 🔧 Development

### Available Scripts

#### Backend
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm run clean` - Clean build directory

#### Frontend
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run type-check` - Run TypeScript type checking

### TypeScript Configuration

Both frontend and backend use strict TypeScript configuration with:
- **Strict mode** enabled with all strict flags
- **No implicit any** allowed
- **Unused variables and parameters** detection
- **Exact optional property types**
- **No implicit returns** required
- **No implicit this** context
- **No unchecked indexed access**
- **Modern ES2020** target
- **Jest types** for testing support

### UI/UX Features

- **Perfect Form Alignment** - CSS Grid layout with consistent spacing
- **Custom Select Dropdown** - Beautiful styling with animated arrows
- **Glass Morphism Effects** - Semi-transparent elements with backdrop blur
- **Interactive Animations** - Hover, focus, and loading state transitions
- **Responsive Design** - Mobile-first approach with perfect scaling
- **Accessibility** - High contrast, proper focus states, and keyboard navigation

## 🚀 Deployment

### Backend Deployment
1. Build the TypeScript code: `npm run build`
2. Set environment variables
3. Start with: `npm start`

### Frontend Deployment
1. Build the React app: `npm run build`
2. Deploy the `build` folder to your hosting service

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆕 Recent Updates

### v2.0.0 - Major UI/UX Overhaul
- ✨ **Complete TypeScript Conversion** - All frontend files converted to TypeScript
- 🎨 **Beautiful Color System** - Sophisticated deep space theme with glass morphism
- 🎯 **Perfect Form Alignment** - CSS Grid layout with consistent spacing and proportions
- 🔽 **Enhanced Select Dropdown** - Custom styling with animated arrows and hover effects
- 🌟 **Glass Morphism Design** - Semi-transparent elements with backdrop blur effects
- 📱 **Improved Responsive Design** - Better mobile experience with touch-friendly elements
- 🎭 **Smooth Animations** - Enhanced transitions and interactive feedback
- ♿ **Better Accessibility** - High contrast, proper focus states, and keyboard navigation

### Technical Improvements
- **Strict TypeScript** - Full type safety with comprehensive configuration
- **Modern CSS** - Advanced features like CSS Grid, backdrop-filter, and CSS variables
- **Enhanced Testing** - All test files converted to TypeScript with proper typing
- **Performance** - Optimized animations and efficient state management
- **Code Quality** - Clean, maintainable code with consistent patterns

## 🙏 Acknowledgments

- [WhoisXML API](https://whoisxmlapi.com/) for domain lookup services
- [React](https://reactjs.org/) for the frontend framework
- [Express.js](https://expressjs.com/) for the backend framework
- [TypeScript](https://www.typescriptlang.org/) for type safety and developer experience
- Modern CSS features for beautiful, responsive design