# 🎓 Edagen – Admission Hub

A powerful college admission & career guidance platform built with Next.js 14, TypeScript, MongoDB, and Tailwind CSS. Better than CollegeDekho!

## ✨ Features

### User Features
- 🏫 **College Listings** - Browse colleges with advanced filters (city, state, type)
- 📚 **Course Catalog** - Explore courses by level, specialization, and more
- 🔍 **Smart Search** - Search across colleges, courses, and articles with autocomplete
- ⚖️ **Compare Colleges** - Compare up to 3 colleges side by side
- 📖 **Blog & Articles** - Expert guidance and admission tips
- 👤 **Student Dashboard** - Save colleges, track applications, manage profile
- ⭐ **Reviews & Ratings** - Read and write college reviews
- 📊 **Cutoff Trends** - View previous year cutoffs
- 💰 **Fee Structure** - Detailed fee information for all courses
- 📱 **Fully Responsive** - Works seamlessly on all devices

### Admin Features
- 🎛️ **Admin Dashboard** - Comprehensive statistics and overview
- 🏫 **Manage Colleges** - Add, edit, and manage college information
- 📚 **Manage Courses** - Create and update course details
- 📝 **Manage Articles** - Publish and manage blog posts
- 📋 **View Applications** - Review and manage student applications
- ⭐ **Moderate Reviews** - Approve and manage college reviews

### SEO & Performance
- 🔍 **SEO Optimized** - Meta tags, Open Graph, Twitter cards
- 📊 **JSON-LD Schema** - Structured data for better search visibility
- 🗺️ **Sitemap** - Auto-generated sitemap.xml
- 🤖 **Robots.txt** - Search engine crawler instructions
- 🖼️ **OG Image Generator** - Dynamic Open Graph images
- ⚡ **ISR & SSR** - Hybrid rendering for optimal performance
- 🚀 **Lighthouse Score** - Optimized for 90+ performance score

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** MongoDB with Mongoose
- **Authentication:** NextAuth.js (Email/Password + Google OAuth)
- **UI Components:** Custom reusable components
- **Icons:** Lucide React
- **Notifications:** React Hot Toast
- **Image Optimization:** Next.js Image component
- **Deployment:** Vercel optimized

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js 18+ and npm/yarn
- MongoDB database (local or MongoDB Atlas)
- Git

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd collegewesbite
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Environment Variables

Create a `.env.local` file in the root directory:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/edagen
# or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/edagen

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here-generate-with-openssl-rand-base64-32

# Google OAuth (Optional)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Base URL (for production)
NEXT_PUBLIC_BASE_URL=https://your-domain.com
```

**Generate NEXTAUTH_SECRET:**
```bash
openssl rand -base64 32
```

### 4. Seed the Database

Run the seed script to populate the database with sample data:

```bash
npm run seed
```

This will create:
- 10 sample colleges
- 10 sample courses
- 5 blog articles
- 1 admin user (email: `admin@edagen.com`, password: `admin123`)

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
edagen/
├── public/
│   ├── logo.png          # Logo file
│   └── images/           # Static images
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── api/          # API routes
│   │   ├── colleges/     # College pages
│   │   ├── courses/      # Course pages
│   │   ├── blog/         # Blog pages
│   │   ├── auth/         # Authentication pages
│   │   ├── dashboard/    # User dashboard
│   │   ├── admin/        # Admin panel
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Home page
│   │   ├── sitemap.ts    # Sitemap generator
│   │   └── robots.ts     # Robots.txt
│   ├── components/       # React components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── CollegeCard.tsx
│   │   ├── CourseCard.tsx
│   │   ├── CollegeTabs.tsx
│   │   ├── CompareTable.tsx
│   │   └── ...
│   ├── lib/              # Utilities and configs
│   │   ├── mongodb.ts    # MongoDB connection
│   │   └── auth.ts       # NextAuth configuration
│   ├── models/           # Mongoose models
│   │   ├── College.ts
│   │   ├── Course.ts
│   │   ├── Blog.ts
│   │   ├── User.ts
│   │   ├── Application.ts
│   │   └── Review.ts
│   ├── utils/            # Helper functions
│   │   ├── slugify.ts
│   │   └── jsonld.ts
│   └── styles/           # Global styles
├── scripts/
│   └── seed.ts           # Database seed script
├── package.json
├── next.config.js
├── tailwind.config.js
└── tsconfig.json
```

## 🔑 Default Credentials

After running the seed script:

**Admin Account:**
- Email: `admin@edagen.com`
- Password: `admin123`

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run seed` - Seed the database with sample data

## 🎨 Customization

### Logo
Replace `/public/logo.png` with your logo. The logo is used in:
- Header
- Footer
- Auth pages
- OG images

### Colors
Edit `tailwind.config.js` to customize the color scheme:
- Primary colors (green)
- Secondary colors (blue)

### Branding
Update metadata in `src/app/layout.tsx`:
- Site title
- Description
- Keywords
- OG images

## 🔒 Authentication

The app supports two authentication methods:

1. **Email/Password** - Traditional registration and login
2. **Google OAuth** - Sign in with Google account

To enable Google OAuth:
1. Create a project in [Google Cloud Console](https://console.cloud.google.com/)
2. Enable Google+ API
3. Create OAuth 2.0 credentials
4. Add credentials to `.env.local`

## 📊 API Routes

### Public Routes
- `GET /api/colleges` - Get colleges with filters
- `GET /api/courses` - Get courses with filters
- `GET /api/blog` - Get blog articles
- `GET /api/search` - Search across colleges, courses, blogs
- `POST /api/enquiry` - Submit college enquiry
- `POST /api/auth/register` - Register new user

### Protected Routes (User)
- `GET /api/user/saved-colleges` - Get saved colleges
- `POST /api/user/saved-colleges` - Save a college
- `DELETE /api/user/saved-colleges` - Remove saved college
- `GET /api/user/applications` - Get user applications

### Admin Routes
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/colleges` - Get all colleges (admin)
- `POST /api/admin/colleges` - Create new college
- `PUT /api/admin/colleges/[id]` - Update college
- `DELETE /api/admin/colleges/[id]` - Delete college

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy!

### Other Platforms

The app can be deployed to any platform supporting Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

**Important:** Set `NEXT_PUBLIC_BASE_URL` to your production domain.

## 🔍 SEO Features

### Meta Tags
- Dynamic title and description for each page
- Open Graph tags for social sharing
- Twitter Card support

### Structured Data
- JSON-LD schemas for:
  - Colleges (CollegeOrUniversity)
  - Courses (Course)
  - Articles (Article)

### Sitemap
- Auto-generated at `/sitemap.xml`
- Includes all colleges, courses, and blog posts
- Updates automatically

### Robots.txt
- Configured at `/robots.txt`
- Blocks admin and API routes from crawlers

## 🐛 Troubleshooting

### Database Connection Issues
- Ensure MongoDB is running (if local)
- Check `MONGODB_URI` in `.env.local`
- Verify network access for MongoDB Atlas

### Authentication Issues
- Verify `NEXTAUTH_SECRET` is set
- Check `NEXTAUTH_URL` matches your domain
- For Google OAuth, verify credentials

### Build Errors
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Check TypeScript errors: `npm run lint`

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues and questions:
- Open an issue on GitHub
- Check the documentation
- Contact the development team

## 🎯 Roadmap

- [ ] Email notifications
- [ ] Advanced filtering options
- [ ] College recommendation engine
- [ ] Mobile app (React Native)
- [ ] Payment integration for applications
- [ ] Video tours and virtual campus visits
- [ ] Chat support
- [ ] Multi-language support

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons by [Lucide](https://lucide.dev/)
- Inspired by CollegeDekho

---

**Made with ❤️ for students seeking their perfect college**

#   c o l l e g e - w e s b i t e  
 