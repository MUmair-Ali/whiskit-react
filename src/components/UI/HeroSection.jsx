/* eslint-disable no-unused-vars */
import './styles/HeroSection.css';
import { motion } from 'framer-motion';
import Lottie from 'lottie-react';
import animationData from '../../api/Main Scene.json';
import { NavLink } from 'react-router-dom';
import { memo } from 'react';

const HeroSection = memo(() => {

    return (
        <main className="hero-section main">
            <div className="container grid grid-two-cols">
                <div className="banner-content">
                    <span className="banner-heading">Every Dish,
  Starts with <span className="brand-name">WhiskIt!</span></span>
                    <p className="banner-text">World-class recipes at your fingertips.
                        Fast. Flavorful. Foolproof.
                        Turn every meal into a masterpiece.</p>
                    <NavLink to='/recipes'>
                    <button className='explore-btn'>Find a Recipe</button>
                    </NavLink>
                </div>
                    <div className="hero-image">
                            <Lottie 
                             animationData={animationData}
                            loop
                            autoplay
                            className="banner-image lottie-animation"
                            />
                        {/* <img
                            className="banner-image"
                            src="https://png.pngtree.com/png-clipart/20241110/original/pngtree-close-up-of-food-in-plate-png-image_16843356.png"
                            alt="Banner"
                        /> */}
                    </div>
            </div>
        </main>
    );
})

export default HeroSection;