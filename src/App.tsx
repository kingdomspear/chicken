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
    <div
      id="root-app-container"
      className="min-h-screen overflow-x-hidden bg-[var(--color-cream)] text-[var(--color-ink)] antialiased selection:bg-[var(--color-accent)]/15 selection:text-[var(--color-accent)]"
    >
      <Header />
      <main id="main-content-flow" className="relative">
        <Hero />
        <WhyUs />
        <MenuPreview />
        <CustomerReviews />
        <ReservationForm />
        <LocationAndInfo />
      </main>
      <Footer />
    </div>
  );
}
