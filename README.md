# MatProv Frontend

A modern, feature-rich React application built with Vite and Redux for managing study materials, previous papers, and educational resources.

## Overview

MatProv Frontend is a full-featured web application designed to help students access study materials, previous exam papers, important links, and other educational resources. It includes both student-facing and admin interfaces with role-based access control.

## Key Features

- 📚 **Study Materials Management** - Access organized study materials by branch and subject
- 📝 **Previous Papers** - Browse and download previous exam papers
- 🔗 **Important Links** - Quick access to important educational resources
- 👤 **Admin Dashboard** - Comprehensive admin panel for managing content
- 🔐 **Authentication** - Secure login with role-based access control
- 📊 **Statistics** - View usage statistics and analytics
- 🌳 **Branch & Subject Organization** - Content organized by branches and subjects
- ⬇️ **Download Support** - Download materials and papers with tracking

## Tech Stack

- **React 18** - UI Framework
- **Vite** - Build tool and development server
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **CSS** - Styling
- **ESLint** - Code quality

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── AdminNavbar.jsx     # Admin navigation bar
│   ├── AdminRoute.jsx      # Admin route protection
│   ├── Footer.jsx          # Footer component
│   ├── MaterialCard.jsx    # Study material card display
│   ├── Navbar.jsx          # Main navigation bar
│   └── ProtectedRoute.jsx  # Route protection wrapper
├── features/           # Redux slices (state management)
│   ├── admin/          # Admin state slice
│   ├── auth/           # Authentication state
│   ├── branch/         # Branch management state
│   ├── explore/        # Explore page state
│   ├── link/           # Important links state
│   ├── material/       # Study materials state
│   ├── paper/          # Previous papers state
│   ├── stats/          # Statistics state
│   ├── subject/        # Subject management state
│   └── subjectDetail/  # Subject details state
├── layouts/            # Layout components
│   ├── AdminLayout.jsx     # Admin dashboard layout
│   └── PublicLayout.jsx    # Public pages layout
├── pages/              # Page components
│   ├── Home.jsx            # Landing page
│   ├── Explore.jsx         # Explore page
│   ├── AdminLogin.jsx      # Admin login page
│   └── admin/              # Admin pages
│       ├── Dashboard.jsx
│       ├── ManageAdmins.jsx
│       ├── ManageBranches.jsx
│       ├── ManageLinks.jsx
│       ├── ManageMaterials.jsx
│       ├── ManagePapers.jsx
│       └── ManageSubjects.jsx
├── explore/            # Explore feature pages
│   ├── Content.jsx
│   ├── ContentType.jsx
│   ├── Explore.jsx
│   ├── ExploreUtils.jsx
│   └── Subjects.jsx
├── services/           # API and utility services
│   ├── api.js          # API calls and HTTP client
│   └── scroll.js       # Scroll utility functions
├── utils/              # Utility functions
│   └── download.js     # Download handling utilities
├── app/                # Redux store setup
│   └── store.js        # Redux store configuration
├── App.jsx             # Root component
├── index.css           # Global styles
└── main.jsx            # Application entry point
```

## Installation

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Setup**
   
   Create a `.env` file in the frontend directory:
   ```
   VITE_API_BASE_URL=http://localhost:5000/api
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server with hot module reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint code quality checks

## Features Explained

### 🏠 Public Pages
- **Home** - Landing page with overview
- **Explore** - Browse materials by branch and subject
- **Admin Login** - Secure admin authentication

### 🛡️ Admin Features
- **Dashboard** - Admin overview and statistics
- **Manage Admins** - User and admin management
- **Manage Branches** - Create and maintain branches (BTech, MTech, etc.)
- **Manage Subjects** - Add and update subjects for branches
- **Manage Materials** - Upload and organize study materials
- **Manage Papers** - Manage previous exam papers
- **Manage Links** - Maintain important resource links

### 📌 Core Features

#### Study Materials
- Browse materials organized by branch and subject
- Download materials with tracking
- View material details

#### Previous Papers
- Access previous exam papers
- Download papers
- Filter by branch and subject

#### Important Links
- Quick access to educational resources
- Organized by category/type

#### Statistics
- View usage metrics
- Track downloads and views
- Analytics dashboard

## Redux Store Structure

The application uses Redux Toolkit for state management with the following slices:

```
store
├── auth          # Current user authentication state
├── admin         # Admin panel state
├── branch        # Branch list and details
├── subject       # Subject list and details
├── subjectDetail # Detailed subject information
├── material      # Study materials state
├── paper         # Previous papers state
├── link          # Important links state
├── explore       # Explore page filters and state
└── stats         # Statistics data
```

## API Integration

All API calls are centralized in `src/services/api.js`. The service handles:
- Base URL configuration
- Request/response interceptors
- Authentication tokens
- Error handling

### API Endpoints Used
- Authentication endpoints
- Branch management
- Subject management
- Study materials (CRUD)
- Previous papers (CRUD)
- Important links (CRUD)
- Statistics endpoints

## Styling

- Global styles in `index.css` and `App.css`
- Uses utility-first CSS approach
- Responsive design for mobile and desktop
- Component-scoped styles where needed

## Routing

Routes are protected using:
- `ProtectedRoute` - For authenticated user routes
- `AdminRoute` - For admin-only routes
- `AdminLayout` - Layout for admin pages
- `PublicLayout` - Layout for public pages

## Download Functionality

The `download.js` utility handles:
- File download initiation
- Download progress tracking
- Error handling during downloads

## Deployment

The app is configured for deployment with:
- `_redirects` file for client-side routing on Netlify
- Production build optimization via Vite
- Environment-based API configuration

### Deploy Commands
```bash
npm run build
# Output directory: dist/
```

## ESLint Configuration

Code quality is maintained using ESLint. Check configuration in `eslint.config.js`.

Run linting:
```bash
npm run lint
```

## Environment Variables

Create a `.env` file with:
```
VITE_API_BASE_URL=<backend-api-url>
```

## Contributing

1. Create a feature branch
2. Make your changes
3. Run `npm run lint` to check code quality
4. Submit a pull request

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Code splitting with Vite
- Lazy loading of routes
- Redux store optimization
- Image and asset optimization

## Troubleshooting

### Application won't start
- Ensure Node.js version is 16+
- Run `npm install` to install dependencies
- Clear node_modules and reinstall if needed

### API calls failing
- Check `.env` file has correct `VITE_API_BASE_URL`
- Ensure backend server is running
- Check network tab in browser DevTools

### Redux DevTools
Install [Redux DevTools Browser Extension](https://github.com/reduxjs/redux-devtools) for better debugging.

## License

[Add your license here]

## Support

For issues or questions, please contact the development team or open an issue in the repository.
