# Sui Generis Academy Website

A professional, interactive website for Sui Generis Academy - a private nursery and primary school in Accra, Ghana.

## 📋 Features

- **Responsive Design** - Works perfectly on all devices (desktop, tablet, mobile)
- **9 Complete Pages**:
  - Home - Landing page with quick info
  - About - School mission, vision, and values
  - Academics - Curriculum and class information
  - Admissions - Enrollment process and requirements
  - Student Life - Clubs, activities, and events
  - Blog - School news and updates
  - Downloads - Forms, newsletters, and resources
  - Parent Portal - Secure parent login and access
  - Contact - Contact information and forms

- **Interactive Features**:
  - Mobile hamburger menu
  - Working forms with validation
  - FAQ accordion sections
  - Blog post filtering
  - Parent portal login
  - Download notifications
  - Email subscription
  - Smooth animations and transitions

## 🎨 Design

- Modern, professional gradient design
- Blue/cyan primary colors with gold accents
- Fully accessible navigation
- Mobile-first responsive approach
- Smooth scrolling and fade-in animations

## 📁 Project Structure

```
schhool/
├── index.html              # Home page
├── about.html              # About the school
├── academics.html          # Academic programs
├── admissions.html         # Admissions information
├── student-life.html       # Student activities
├── blog.html               # School blog
├── downloads.html          # Downloadable resources
├── parent-portal.html      # Parent login portal
├── contact.html            # Contact page
├── styles.css              # Main stylesheet
├── script.js               # JavaScript functionality
├── .gitignore              # Git ignore file
└── README.md               # This file
```

## 🚀 Getting Started

1. Clone the repository or download the files
2. Open `index.html` in your web browser
3. Navigate through the different pages using the menu
4. All features work without any server setup needed

## 🔧 Customization

### Replace Logo
In the navigation bar, replace the emoji placeholder:
```html
<!-- Find this: -->
<div class="logo-placeholder">🎓</div>

<!-- Replace with: -->
<img src="your-logo.png" alt="School Logo" style="height: 60px; border-radius: 50%;">
```

### Update Contact Information
Replace the following in all pages:
- Phone number: `+233 [Your Number]`
- Email: `info@suigenerisacademy.com`
- Website: `www.suigenerisacademy.com`
- Location: `Dome Conca Estate, Accra`

### Customize Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #2563eb;        /* Blue */
    --secondary-color: #0891b2;      /* Cyan */
    --accent-color: #f59e0b;         /* Gold */
    /* ... other colors ... */
}
```

## 📱 Responsive Breakpoints

- Desktop: 1200px and above
- Tablet: 768px to 1199px
- Mobile: Below 768px

## 🌐 Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📧 Contact & Support

For any questions about the website:
- Email: info@suigenerisacademy.com
- Phone: +233 [Your Number]
- Location: Dome Conca Estate, Accra

## 📄 License

All rights reserved © 2026 Sui Generis Academy

## 🚀 Deployment

### Netlify Deployment Steps:

1. **Create a GitHub Repository**:
   - Go to https://github.com/new
   - Create a new repository named `sui-generis-academy`
   - Don't initialize with README (we have one)

2. **Push to GitHub**:
   ```bash
   git remote add origin https://github.com/your-username/sui-generis-academy.git
   git branch -M main
   git push -u origin main
   ```

3. **Deploy to Netlify**:
   - Go to https://netlify.com
   - Click "New site from Git"
   - Connect your GitHub account
   - Select the `sui-generis-academy` repository
   - Build settings:
     - Base directory: (leave empty)
     - Build command: (leave empty)
     - Publish directory: (leave empty or `.`)
   - Click "Deploy site"

4. **Domain Setup**:
   - Go to Domain settings in Netlify
   - Add your custom domain
   - Point your domain's DNS records to Netlify

## ✨ Future Enhancements

- Student portal with grade tracking
- Real database integration for forms
- Payment processing for admissions
- Email notifications
- Multi-language support
- Advanced analytics

---

Built with ❤️ for Sui Generis Academy
