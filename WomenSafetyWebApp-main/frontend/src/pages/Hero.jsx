import React from 'react';
import hero from '../images/heroo.png';
import '../styles/hero.css';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className='banner_wrapper'>
      <div className='container'>
        <div className='row align-items-center'>
          <div className='col-md-6 header-img-section'>
            <img src={hero} alt='Women Safety Hero' className='img-fluid' />
          </div>
          <div className='col-md-6 my-5 my-md-0 text-center text-md-start'>
            <p className='banner-subtitle'>Your Safety Our Priority</p>
            <h1 className='banner-title'>
              Help us bring <span>Women Safety</span> to Reality with us
            </h1>
            <div className='learn-more-btn-section'>
              <Link to='/emergency' className='learn-more-btn btn-header emergency-btn'>
                Emergency
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className='custom-shape-divider-bottom'>
        <svg
          data-name='Layer 1'
          xmlns='http://www.w3.org/2000/svg'
          viewBox='0 0 1200 120'
          preserveAspectRatio='none'
        >
          <path
            d='M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z'
            className='shape-fill'
          ></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
