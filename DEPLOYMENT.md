# Handymen Construction Website - Deployment Instructions

## GitHub Repository Setup

The project has been initialized with git and is ready to push to GitHub.

### To push to Onen-Creative GitHub account:

1. **Create the repository on GitHub:**
   - Go to https://github.com/Onen-Creative
   - Create a new repository named `handymen-construction-website`
   - Make it public or private as needed

2. **Push the code:**
   ```bash
   cd /home/od/workspace/programming/Handymen/Handymen-frontend
   
   # If you need to authenticate with GitHub
   git remote set-url origin https://github.com/Onen-Creative/handymen-construction-website.git
   
   # Push to GitHub (you'll be prompted for credentials)
   git push -u origin main
   ```

3. **Alternative: Use SSH (if SSH key is set up):**
   ```bash
   git remote set-url origin git@github.com:Onen-Creative/handymen-construction-website.git
   git push -u origin main
   ```

## Project Structure

- **Framework:** Vue.js 3 with TypeScript
- **Styling:** Tailwind CSS
- **Build Tool:** Vite
- **Routing:** Vue Router

## Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Features Implemented

- ✅ Responsive design with modern UI
- ✅ Home page with hero section and services overview
- ✅ About page with company information
- ✅ Services page with detailed service descriptions
- ✅ Media page with project gallery
- ✅ Contact page with modern working hours and social media
- ✅ Contact form component
- ✅ Social media integration (WhatsApp, X, LinkedIn, Facebook)
- ✅ Service linking from home page to services page sections
- ✅ Mobile-responsive navigation
- ✅ Professional footer with company information

## Recent Updates

- Removed "Get Involved" page and navigation
- Updated social media links with proper handles
- Modern working hours formatting
- Service cards now link to specific sections on services page
- Fixed social media icons display
- Removed coffee processing from agriculture services
- Removed leadership section from about page
- Removed resources section from media page