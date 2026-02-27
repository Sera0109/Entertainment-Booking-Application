# 🎬 Entertainment Booking App - Project Requirements

A modern React-based movie ticket booking application with a sleek black glossy UI and glass-morphic design.

---

## 📋 Functional Requirements

### 1. Movie Display
- ✅ Display list of available movies in a responsive grid layout
- ✅ Show movie poster image (280px × 350px) for each movie
- ✅ Display movie title and price per ticket
- ✅ Load 4 sample movies: Avengers, Batman, Jawan, Inception

### 2. Booking System
- ✅ Users can book movie tickets by clicking "Book Now" button
- ✅ Each movie has a unique ID and price
- ✅ Booking cart updates in real-time when new tickets are booked
- ✅ Multiple bookings of the same movie is allowed

### 3. Cart Management
- ✅ Display all booked tickets with movie name and price
- ✅ Calculate and automatically display total booking amount
- ✅ Show "No tickets booked yet" message when cart is empty
- ✅ Cart persists during the session

### 4. Header Information
- ✅ Display app title "Entertainment Booking App"
- ✅ Show total number of booked tickets in real-time
- ✅ Update counter when new bookings are made

---

## 🎨 UI/UX Requirements

### Visual Design
| Property | Value |
|----------|-------|
| **Background** | Gradient: #1a1a2e to #0f0f1e |
| **Primary Accent** | Cyan: #00d4ff |
| **Secondary Accent** | Hot Pink: #ff006e |
| **Tertiary Button** | Linear gradient: #ff006e to #ff4d6d |
| **Text Primary** | White: #ffffff |
| **Text Secondary** | Light Gray: #b0b0b0 |
| **Card Background** | Semi-transparent dark with backdrop blur |

### Layout & Structure
- **Grid Layout**: 4 columns on desktop, responsive on tablets/mobile
- **Spacing**: 25-40px gaps between elements  
- **Booking Cart**: Sticky position on right side (width: 320px)
- **Header**: Full width with gradient and gradient border
- **Total Width**: Max 1400px with centered container

### Movie Card Design
- **Dimensions**: 280px × 350px poster + info section
- **Poster Area**: 350px height with image object-fit: cover
- **Border**: 2px solid rgba(0, 212, 255, 0.3)
- **Hover Effect**: 
  - Translate up -10px
  - Border glows to #ff006e
  - Box shadow intensity increases
  - Shadow includes pink glow

### Booking Cart Design
- **Background**: Semi-transparent gradient with backdrop blur
- **Border**: 2px solid rgba(0, 212, 255, 0.4)
- **Sticky**: Top position at 40px on large screens
- **Cart Items**: Dark background with left cyan border (3px)
- **Total Display**: Bold pink text on separate section

---

## 🛠️ Technical Requirements

### Technology Stack
```
Frontend Framework: React 18+
Build Tool: Vite
Styling: CSS3 (Grid, Flexbox, Gradients)
State Management: React Hooks (useState)
JavaScript: ES6+
```

### Component Architecture
```
App.jsx (Root)
├── Header.jsx (App Title & Ticket Counter)
├── MovieList.jsx (Grid Container)
│   └── MovieCard.jsx × 4 (Individual Movie Cards)
└── BookingCart.jsx (Booking Summary)
```

### Component Responsibilities

**App.jsx**
- Manage bookings state with useState
- Pass movies array to MovieList
- Pass addBooking function to MovieList
- Pass bookings array to BookingCart

**Header.jsx**
- Display app title
- Display total tickets booked (prop: totalTickets)
- Apply glossy header styling

**MovieList.jsx**
- Render movies-section wrapper
- Create grid layout with movies-grid class
- Map through movies array
- Pass each movie to MovieCard

**MovieCard.jsx**
- Display movie poster image
- Display movie title and price
- Handle "Book Now" click event
- Call addBooking prop with movie data

**BookingCart.jsx**
- Display all booked tickets
- Calculate total amount using reduce()
- Show empty cart message
- Display bold total with styling

---

## 📊 Movies Database

```javascript
const movies = [
  { id: 1, title: "Avengers", price: 300 },
  { id: 2, title: "Batman", price: 250 },
  { id: 3, title: "Jawan", price: 200 },
  { id: 4, title: "Inception", price: 280 }
];
```

---

## 🎯 Features

### Core Features
- ✅ Real-time cart updates
- ✅ Dynamic total calculation
- ✅ Smooth CSS transitions and animations
- ✅ Glass-morphic design with blur effects
- ✅ Responsive grid layout
- ✅ Movie images from external sources (Unsplash)

### Animations & Interactions
- ✅ Movie card hover raise effect (-10px translate)
- ✅ Button scale on hover (1.05x)
- ✅ Button scale on active (0.98x)
- ✅ Smooth 0.3s transitions on all interactive elements
- ✅ Border glow on card hover

### Responsive Design
- **Desktop (>768px)**: 4-column grid, 320px sticky cart
- **Tablet/Mobile (<768px)**: 2-column grid, full-width cart below movies
- **Media Query**: max-width: 768px

---

## 🚀 Installation & Running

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

---

## 📝 How to Use the App

1. **View Movies**: Open the app to see all available movies in grid layout
2. **Select Movie**: Click "Book Now" button on any movie card
3. **Check Cart**: See your bookings update in real-time on the right side
4. **Total Amount**: Cart automatically calculates and displays total
5. **Track Bookings**: Header shows the count of total tickets booked

---

## 🔮 Future Enhancement Ideas

- [ ] Remove/cancel tickets from cart
- [ ] Quantity selector for bulk bookings
- [ ] Local storage persistence
- [ ] Payment gateway integration
- [ ] User login/authentication
- [ ] Booking history & confirmation
- [ ] Search and filter by movie
- [ ] Genre-based categorization
- [ ] Rating and reviews system
- [ ] Date and time selection for shows

---

## 📱 Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers

---

## 🐛 Known Issues & Notes

- Movie images load from external source (Unsplash) - requires internet
- No real payment processing (demo only)
- Bookings are session-based (cleared on page refresh)

---

**Last Updated**: February 2026  
**Status**: ✅ Complete with glossy black background redesign