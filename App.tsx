
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProducts from './components/FeaturedProducts';
import Categories from './components/Categories';
import FlashSale from './components/FlashSale';
import WhyChooseUs from './components/WhyChooseUs';
import Reviews from './components/Reviews';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import Skeleton from './components/Skeleton';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    // Simulate initial loading for "Skeleton Screens" requirement
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0d061a] text-white">
        <Navbar cartCount={0} />
        <div className="pt-24 px-6 md:px-12 max-w-7xl mx-auto space-y-12">
          <Skeleton type="hero" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(i => <Skeleton key={i} type="card" />)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0d061a] text-white overflow-x-hidden selection:bg-[#FF2E9A] selection:text-white">
      <Navbar cartCount={cartCount} />
      
      <main className="relative pt-20">
        {/* Ambient Glows - Enhanced for the new mixture background */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#6C3BFF]/30 rounded-full blur-[180px] -z-10 animate-pulse"></div>
        <div className="absolute top-[1200px] left-0 w-[700px] h-[700px] bg-[#FF2E9A]/15 rounded-full blur-[180px] -z-10"></div>
        <div className="absolute bottom-[200px] right-0 w-[600px] h-[600px] bg-[#6C3BFF]/10 rounded-full blur-[150px] -z-10"></div>

        <section id="home">
          <Hero />
        </section>

        <section id="categories" className="py-20">
          <Categories />
        </section>

        <section id="deals">
          <FlashSale />
        </section>

        <section id="shop" className="py-20">
          <FeaturedProducts onAddToCart={handleAddToCart} />
        </section>

        <section id="benefits" className="py-20 bg-white/5 backdrop-blur-sm">
          <WhyChooseUs />
        </section>

        <section id="reviews" className="py-20">
          <Reviews />
        </section>

        <section id="contact">
          <Newsletter />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
