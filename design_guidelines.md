# Design Guidelines: AI-Driven Delivery Scheduling Platform

## Design Approach

**Reference-Based Strategy**: Draw inspiration from modern logistics and delivery platforms (Uber, DoorDash, Instacart, Amazon Logistics) combined with productivity tools (Linear, Notion) for the dashboard interfaces. The design should convey trust, reliability, and intelligence while maintaining approachability through the AI chatbot interface.

**Core Design Principles**:
- **Trust & Reliability**: Clean, professional aesthetics that inspire confidence in the AI system
- **Information Clarity**: Clear visual hierarchy for complex delivery data and time slots
- **Intelligent Simplicity**: Sophisticated AI features presented through intuitive interfaces
- **Real-time Feedback**: Prominent status indicators and live updates

---

## Typography System

**Font Families**:
- Primary: Inter (via Google Fonts) - all UI elements, body text, forms
- Accent: Space Grotesk (via Google Fonts) - hero headlines, section titles

**Type Scale**:
- Hero Headline: text-5xl md:text-6xl lg:text-7xl, font-bold
- Section Headers: text-3xl md:text-4xl, font-bold
- Card Titles: text-xl md:text-2xl, font-semibold
- Body Text: text-base md:text-lg, font-normal
- Labels/Captions: text-sm, font-medium
- Micro Copy: text-xs, font-normal

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Component padding: p-4 to p-8
- Section spacing: py-16 md:py-24
- Card gaps: gap-4 to gap-6
- Grid columns: grid-cols-1 md:grid-cols-2 lg:grid-cols-3

**Container Strategy**:
- Full-width sections: w-full with inner max-w-7xl mx-auto px-4
- Content sections: max-w-6xl
- Forms: max-w-2xl
- Dashboard layouts: Full-width with side navigation

---

## Component Library

### Navigation
**Top Navigation Bar**:
- Fixed header with logo left, navigation center, user actions right
- Height: h-16 with backdrop blur effect
- Include: Logo, Main nav links, Notifications bell icon, User avatar dropdown
- Mobile: Hamburger menu with slide-in drawer

**Side Navigation (Dashboard)**:
- Fixed left sidebar, width w-64
- Collapsible on tablet/mobile
- Sections: Overview, Deliveries, Preferences, Agent Tools (if agent), Admin (if admin)
- Active state with subtle border indicator

### Landing Page Components

**Hero Section** (80vh):
- Left column (60%): Headline, 2-3 sentence value proposition, CTA buttons (primary + secondary)
- Right column (40%): Large hero image showing delivery tracking interface mockup or person receiving package
- Include trust indicator below CTAs: "Trusted by 10,000+ users • 30% fewer missed deliveries"

**Features Grid** (py-24):
- 3-column grid on desktop, 1 column mobile
- Each card: Icon (from Lucide React), bold title, 2-3 line description
- Features: AI-Powered Scheduling, Real-Time Tracking, Smart Route Optimization, Eco-Friendly Clustering, 24/7 AI Assistant, Flexible Time Windows
- Cards with subtle border, rounded-2xl, p-6

**How It Works** (py-24):
- 4-step process with numbered indicators
- Alternating left-right layout for steps
- Each step: Large number, title, description, supporting illustration
- Steps: 1) Share Your Preferences, 2) AI Predicts Best Slots, 3) Confirm & Track, 4) Receive On Time

**Statistics Bar** (py-16):
- 4-column grid showing key metrics
- Large numbers (text-4xl font-bold) with labels below
- Stats: "30% Fewer Missed Deliveries", "95% On-Time Rate", "50K+ Deliveries", "Carbon Neutral Routes"

**Testimonials** (py-24):
- 2-3 column grid of customer quotes
- Each card: Quote text, customer name, role, star rating
- Include small avatar placeholder

**CTA Section** (py-20):
- Centered layout with gradient background treatment
- Headline, supporting text, primary CTA button
- Include email signup field for early access

### Dashboard Interfaces

**Customer Dashboard**:
- Grid layout: Upcoming deliveries (main column, 2/3 width), Quick actions sidebar (1/3 width)
- Delivery cards show: Package icon, destination, scheduled slot, status badge, tracking button
- Status badges: "Confirmed" (success), "In Transit" (info), "Delivered" (neutral), "Pending" (warning)
- Quick actions: Schedule New Delivery, Update Preferences, View History, Chat with AI

**Delivery Request Form**:
- Multi-step form with progress indicator (4 steps: Package Details, Locations, Preferences, Confirm)
- Each step in card container with clear section headers
- Map integration: Full-width interactive map (Leaflet) with click-to-select pins
- Address autocomplete with dropdown suggestions
- Package details: Weight slider, dimension inputs (grid), urgency radio buttons
- Preference toggles: Preferred days (checkbox grid), time windows (visual timeline selector)

**Time Slot Selection**:
- Display 3 AI-recommended slots prominently in large cards
- Each slot card: Time range (large text), confidence indicator (95% match), reason badge ("Low traffic", "Matches your pattern"), select button
- Additional slots in compact list below
- Each slot shows: Agent capacity indicator, nearby deliveries count for eco-badge

**Delivery Agent Dashboard**:
- Map view (main area): Route visualization with delivery pins, current location marker
- Side panel: Today's deliveries list with time slots, addresses, optimized route order
- Route details card: Total distance, estimated time, number of stops, fuel savings
- Real-time status updates with progress indicators

### Chatbot Interface

**Floating Chat Widget**:
- Fixed bottom-right position with pulsing notification dot
- Expandable chat window: w-96 h-[600px] on desktop, full-screen on mobile
- Header: AI assistant avatar, "DeliveryBot" name, status indicator
- Message area: Scrollable with date separators
- Bot messages: Left-aligned bubbles with avatar
- User messages: Right-aligned bubbles
- Input field: Text input with send button, typing indicator
- Quick reply buttons for common responses (Yes/No, time selections)

### Form Elements

**Input Fields**:
- Consistent height h-12, rounded-lg borders
- Floating labels that animate on focus
- Clear validation states with icon indicators
- Helper text below inputs (text-sm)

**Buttons**:
- Primary: Large (h-12 px-8), rounded-lg, font-semibold
- Secondary: Same size, different treatment
- Icon buttons: Square (h-10 w-10), rounded-lg
- All buttons have hover states with subtle scale transform

**Date/Time Pickers**:
- Custom calendar component with visual timeline for time selection
- Highlight available slots, disable unavailable times
- Mobile-friendly touch targets (min h-12)

### Data Visualization

**Delivery Map**:
- Full-width/height container with Leaflet.js integration
- Custom markers for delivery locations, agent position
- Route polylines connecting deliveries
- Info popup on marker click showing delivery details
- Zoom controls, layer toggles (traffic, clusters)

**Status Timeline**:
- Horizontal timeline showing delivery journey
- Nodes: Order Placed → Confirmed → In Transit → Out for Delivery → Delivered
- Active state with pulsing indicator, completed states checked

**Analytics Dashboard (Admin)**:
- Grid of stat cards (2x2 grid on desktop)
- Line charts for delivery trends over time
- Bar charts for time slot popularity
- Pie chart for delivery success rates
- Use chart.js or recharts library

### Cards & Containers

**Delivery Cards**:
- Rounded-2xl borders, p-6 spacing
- Header with package icon and status badge
- Content grid: Destination address, scheduled time, recipient name
- Footer with action buttons (Track, Reschedule, Contact)

**Preference Cards**:
- Settings organized in collapsible sections
- Toggle switches for binary options
- Checkbox groups for multi-select preferences
- Visual time range sliders

---

## Images

**Required Images**:

1. **Hero Image**: Modern delivery person handing package to smiling customer, or smartphone showing delivery tracking map interface - placed right side of hero, ~600x700px
2. **How It Works Step Images**: 4 illustrations showing: preference form on phone, AI brain with clock, tracking map, successful delivery
3. **Testimonial Avatars**: 6-9 professional headshot placeholders
4. **Feature Icons**: Use Lucide React icons - Package, MapPin, Zap, Leaf, MessageCircle, Clock
5. **Empty States**: Illustration for "No deliveries scheduled" state in dashboard

**Hero Section**: Yes, includes large hero image on the right side of split layout

---

## Animation Guidelines

**Minimal Animation Strategy**:
- Chatbot: Typing indicator (3 dots pulsing), message slide-in
- Map: Smooth pan/zoom, marker drop animation on load
- Status changes: Badge color transition, subtle scale pulse
- Forms: Validation feedback shake on error
- Avoid scroll-triggered animations to maintain performance with real-time data

---

## Accessibility Standards

- Minimum touch target 44x44px for all interactive elements
- ARIA labels for icon-only buttons
- Keyboard navigation for all forms and chat interface
- Focus indicators with visible outlines
- Color-blind friendly status indicators (use icons + colors)
- Screen reader announcements for real-time delivery updates