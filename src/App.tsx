import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen max-w-6xl mx-auto flex flex-col bg-[var(--color-cream)] text-[var(--color-ink)] font-[family-name:var(--font-dm)]">
      <Navbar />
      <Hero />
      <Marquee />
      <Footer />
    </div>
  );
}
