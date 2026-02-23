# Anys Cake Shop

A full-featured e-commerce website for a cake shop with admin panel, built with Next.js, Tailwind CSS, Firebase, and Cloudinary.

## Features

### Customer Website
- 🎂 Beautiful homepage with hero slider
- 🍰 Menu with categories and filtering
- 🍓 Flavor chart with 20+ flavors
- 💼 Order form with customization options
- 🛒 Shopping cart
- 💳 bKash/Nagad payment integration
- 📦 Order tracking
- 📱 Fully responsive design

### Admin Panel (/admin)
- 📊 Dashboard with stats
- 🛒 Order management (view, update status)
- 🍰 Menu items CRUD
- 📁 Categories management
- ⭐ Flavors management
- 🏷️ Deals & promotions
- ⭐ Reviews management
- 🖼️ Gallery management
- 👥 Customer management
- 🚚 Delivery management
- ⚙️ Settings (store info, payment, delivery)

### Animations
- ✨ Framer Motion animations
- 🎠 Hero slider with auto-play
- 📜 Scroll reveal effects
- 🎯 Hover effects on cards/buttons

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Database**: Firebase Firestore
- **Auth**: Firebase Auth
- **Storage**: Cloudinary
- **State**: Zustand

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create `.env.local` with your credentials:
```env
# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Cloudinary
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLOUDINARY_UPLOAD_PRESET=anys-cake-shop
```

### 3. Setup Firebase
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable Firestore Database (test mode)
4. Enable Authentication (Email/Password, Google)
5. Get your config values

### 4. Setup Cloudinary
1. Go to [Cloudinary](https://cloudinary.com)
2. Create free account
3. Create unsigned upload preset named `anys-cake-shop`
4. Get your cloud name, API key

### 5. Run Development Server
```bash
npm run dev
```

### 6. Access the Website
- **Customer Website**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin

## Project Structure
```
src/
├── app/
│   ├── (public)/          # Public pages
│   │   ├── menu/
│   │   ├── about/
│   │   ├── contact/
│   │   ├── faq/
│   │   └── partners/
│   ├── (account)/         # Customer account pages
│   ├── admin/             # Admin panel
│   ├── api/               # API routes
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/                # Reusable UI components
│   └── public/            # Public website components
├── lib/
│   ├── firebase/          # Firebase config & utilities
│   └── utils/             # Utility functions
├── store/                 # Zustand stores
├── types/                 # TypeScript types
└── constants/             # Static data
```

## Default Admin Credentials
After setting up Firebase Auth, create an admin user and manually set their role to "admin" in Firestore.

## Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## License
MIT
