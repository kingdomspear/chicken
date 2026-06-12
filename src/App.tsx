import Header from './components/Header';
import Hero from './components/Hero';
import WhyUs from './components/WhyUs';
import MenuPreview from './components/MenuPreview';
import CustomerReviews from './components/CustomerReviews';
import ReservationForm from './components/ReservationForm';
import LocationAndInfo from './components/LocationAndInfo';
import Footer from './components/Footer';

export default function App() {
  return (
    <div id="root-app-container" className="bg-[#FDFBF7] min-h-screen text-[#333333] font-sans antialiased overflow-x-hidden selection:bg-[#C41E3A]/10 selection:text-[#C41E3A]">
      {/* Scroll-responsive Sticky Glassmorphism Navigation Bar */}
      <Header />

      {/* Main Container */}
      <main id="main-content-flow">
        {/* Dynamic High-Appetite Hero Banner Display */}
        <Hero />

        {/* Feature Highlights Bento Grid */}
        <WhyUs />

        {/* Appetizer Menu Preview Cards & Expandable Full List Overlay */}
        <MenuPreview />

        {/* Local Testimonials & Proof indicators */}
        <CustomerReviews />

        {/* Clean, Quick Reservation Wizard & Ticket Display */}
        <ReservationForm />

        {/* Map Directions & Branch Logistics Information */}
        <LocationAndInfo />
      </main>

      {/* Brand Detailed Footer */}
      <Footer />
    </div>
  );
}
