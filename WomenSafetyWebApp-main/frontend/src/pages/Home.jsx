import React, { useEffect, Suspense } from 'react';
import Navbar from '../Components/Navbar/Navbar';
import Footer from '../Components/Footer/Footer';
import Hero from '../pages/Hero';

// Lazy load heavy sections
const Features = React.lazy(() => import('./Features'));
const Parallelx = React.lazy(() => import('../Components/Parallelx'));
const About = React.lazy(() => import('./About'));

const HomeMain = () => {
  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <section id="hero">
          <Hero />
        </section>

        <Suspense fallback={<p>Loading Features...</p>}>
          <section id="features">
            <Features />
          </section>
        </Suspense>

        <Suspense fallback={<p>Loading Parallel Section...</p>}>
          <section id="parallelx">
            <Parallelx />
          </section>
        </Suspense>

        <Suspense fallback={<p>Loading About Us...</p>}>
          <section id="about">
            <About />
          </section>
        </Suspense>
      </main>
      <Footer />
    </>
  );
};

export default HomeMain;
