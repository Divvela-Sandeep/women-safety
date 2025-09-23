import React, { useState } from 'react';
import slide1 from '../images/heroo.png';
import slide2 from '../images/rotate.png';
import slide3 from '../images/secure.png';
import '../styles/herocaro.css';

const HeroCaro = () => {
  const slides = [slide1, slide2, slide3];
  const [current, setCurrent] = useState(0);

  const nextSlide = () => setCurrent(current === slides.length - 1 ? 0 : current + 1);
  const prevSlide = () => setCurrent(current === 0 ? slides.length - 1 : current - 1);

  return (
    <div className="hero-carousel">
      <button className="prev" onClick={prevSlide}>❮</button>
      <img src={slides[current]} alt="Hero Slide" />
      <button className="next" onClick={nextSlide}>❯</button>
    </div>
  );
};

export default HeroCaro;
