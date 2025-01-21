import React from 'react';
import HeroSlider from '../components/header/Heroslider';
import GenreGrid from '../components/movieDetails/Genre';
import AboutUs from '../components/About/aboutUs';
import Footer from '../components/footer/footer';
import { slides } from '../components/data/slider';

const HomePage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-gray-900 to-gray-950">
      <main>
        <HeroSlider slides={slides} />
        <GenreGrid />
        <AboutUs />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;