# AgriRent - Agriculture Equipment Rental Platform

A modern, responsive web platform for agriculture equipment rental and farm services, built with HTML, CSS, Bootstrap 5, JavaScript, PHP, and MySQL.

## 🌾 Features

### User Side

- **Modern Landing Page** with login options for User/Admin
- **User Dashboard** with sidebar navigation
- **Equipment Rental** with multi-step booking flow
- **Location-based Service** (State, District, Village selection)
- **Nearby Agriculture Stores** for seeds, fertilizers, pesticides
- **Farm Product Ordering** system
- **Multi-language Support** (English, Hindi, Tamil)
- **Booking Status Tracking**

### Admin Side

- **Admin Dashboard** with analytics and charts
- **Equipment Management**
- **User Management**
- **Booking Requests Management**
- **Store Products Management**
- **Orders Management**
- **Reports & Analytics**

## 🏗️ Project Structure

```
/pages
├── index.html              # Landing page with login options
├── login.html              # Login page (User/Admin)
├── register.html           # User registration
├── user-dashboard.html     # User dashboard with sidebar
├── admin-dashboard.html    # Admin dashboard with analytics
├── equipment.html          # Equipment listing and rental
├── nearby-store.html       # Nearby agriculture stores
└── booking.html            # Multi-step booking flow

/css
└── style.css               # Custom styles and animations

/js
├── script.js               # Main JavaScript functionality
└── language.js             # Multi-language support

/languages
├── en.json                 # English translations
├── hi.json                 # Hindi translations
└── ta.json                 # Tamil translations

/images                     # Images and media files
```

## 🚀 Getting Started

### Prerequisites

- Web server (Apache/Nginx) with PHP support
- MySQL database
- Modern web browser

### Installation

1. **Clone or Download** the project files
2. **Set up the web server** and point document root to the project folder
3. **Database Setup** (PHP/MySQL backend not implemented in this demo)
4. **Open `pages/index.html`** in your browser

### File Structure Notes

- All HTML pages are in the `/pages` directory
- CSS and JS files are in their respective directories
- Language files contain JSON translations
- Images should be placed in the `/images` directory

## 🎨 UI/UX Features

### Design Elements

- **Modern Card-based Layout**
- **Green Agriculture Theme**
- **Responsive Bootstrap Grid**
- **Font Awesome Icons**
- **Smooth Hover Animations**
- **Progress Steps for Booking**
- **Sidebar Navigation**

### Multi-Language Support

- Dynamic language switching
- JSON-based translation system
- Support for regional languages
- Persistent language preference

### Interactive Features

- **4-Step Booking Process**
  1. Equipment Selection
  2. Location Selection
  3. Date & Time Selection
  4. Booking Confirmation

- **Location Availability Check**
- **Real-time Booking Summary**
- **Status Tracking System**

## 📱 Responsive Design

The platform is fully responsive and works on:

- Desktop computers
- Tablets
- Mobile phones
- All modern browsers

## 🔧 Technical Implementation

### Frontend Technologies

- **HTML5** for structure
- **CSS3** with custom animations
- **Bootstrap 5** for responsive design
- **JavaScript (ES6+)** for interactivity
- **Font Awesome** for icons
- **Chart.js** for admin analytics

### Key JavaScript Features

- **Language Management System**
- **Booking Flow Controller**
- **Form Validation**
- **Dynamic Content Loading**
- **Toast Notifications**
- **Sidebar Toggle for Mobile**

### CSS Features

- **Custom Animations**
- **Hover Effects**
- **Progress Indicators**
- **Responsive Breakpoints**
- **Modern Color Palette**

## 🌍 Multi-Language Support

Currently supports:

- **English (en)**
- **Hindi (hi)**
- **Tamil (ta)**

### Adding New Languages

1. Create `languages/[lang-code].json`
2. Add translations for all keys
3. Update language switcher in HTML

## 📊 Admin Dashboard Features

- **Analytics Cards**: Total Equipment, Users, Bookings, Orders
- **Revenue Tracking**
- **Interactive Charts** (Bookings, Equipment Usage)
- **Recent Activities Timeline**
- **Management Modules** for all platform aspects

## 🛒 Store Features

- **Nearby Store Locator**
- **Product Categories**: Seeds, Fertilizers, Pesticides, Tools
- **Rating System**
- **Distance-based Sorting**
- **Order Placement System**

## 🔒 Security Notes

This is a frontend-only demo. For production:

- Implement server-side authentication
- Add input validation and sanitization
- Use HTTPS
- Implement CSRF protection
- Add rate limiting

## 📝 Development Notes

### Code Comments

All code includes detailed comments explaining:

- Component purposes
- Function logic
- CSS styling rationale
- JavaScript functionality

### Browser Compatibility

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Add your improvements
4. Test thoroughly
5. Submit pull request

## 📄 License

This project is for educational purposes. Feel free to use and modify.

## 📞 Support

For questions or issues, please check the code comments or create an issue in the repository.

---

**Built with ❤️ for farmers and agriculture professionals**
