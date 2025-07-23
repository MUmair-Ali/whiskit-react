/* eslint-disable no-unused-vars */

import { memo, useContext } from 'react';
import './styles/Navbar.css'
import { GiHamburgerMenu } from "react-icons/gi";
import { motion } from 'framer-motion';
import pages from '../../api/header.json'
import { NavLink, useLocation } from "react-router-dom";
import { RecipeContext } from '../../services/RecipeContext';

const MotionNavLink = motion.create(NavLink);

const Navbar = memo(() => {

    const {state, handleButtonToggle} = useContext(RecipeContext);
    const { show } = state;
    const location = useLocation();


    const linkVariants = {
    hidden: { opacity: 0, y: -5 },
    visible: { opacity: 1, y: 0 },
    };

    return (
        <header>
            <div className='container'>
                <div className='grid navbar-grid'>
                   <NavLink to="/"
                        className="logo-container"
                        initial={{ scale: 0, opacity: 0, rotate: -20 }}
                        animate={{ scale: 1, opacity: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 100, delay: 0.3 }}>
                    <img className='logo' src='./cooking.png' alt='logo' />
                    <motion.span
                        className="logo-title"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                    >
                        WhiskIt!
                    </motion.span>
                   </NavLink>

                <nav className='nav-container'>
                            {/* Desktop navigation */}
                        <div
                            className={show ? "nav-links-mob" : "nav-links"}
                        >
                            {pages.map((currPage) => {
                                const isActive = location.pathname === currPage.link;

                                return (
                                <MotionNavLink className={({ isActive }) => `links ${isActive ? 'active' : ''}`}
                                            to={currPage.link}
                                            key={currPage.page}
                                            variants={linkVariants}
                                            animate={{
                                                y: isActive ? -5 : 0,
                                                rotate: 0,
                                                color: isActive ? 'var(--accent-color)' : 'var(--primary-dark)',
                                                fontWeight: isActive ? 800 : 400
                                            }}
                                            whileHover={{ y: -5, scale: 1.1, rotate: [0, -1, 1, -1, 0], fontWeight: 800, color: "var(--accent-color)" }}
                                            transition={{ duration: 0.4, ease: "easeInOut" }}>
                                {currPage.page}
                                </MotionNavLink>
                                )
                            })}
                        </div>
                        {/* <AnimatePresence>
                        {show && (
                            <motion.div
                            className='nav-links-mob'
                            variants={navVariants}
                            initial="hidden"
                            animate="visible"
                            exit="hidden"
                            >
                            {pages.map((currPage) => (
                                <MotionNavLink className={({ isActive }) => `links ${isActive ? 'active' : ''}`}
                                            to={currPage.link}
                                            key={currPage.page}
                                            variants={linkVariants}
                                            whileHover={{ y: -5, scale: 1.1, rotate: [0, -1, 1, -1, 0], fontWeight: 800, color: "var(--accent-dark)" }}
                                            transition={{ duration: 0.4, ease: "easeInOut" }}>
                                {currPage.page}
                                </MotionNavLink>
                            ))}
                            </motion.div>
                        )}
                        </AnimatePresence> */}

                    <motion.div
                        className="hamburger-menu"
                        onClick={handleButtonToggle}
                        whileTap={{ rotate: 90 }}
                        >
                        <GiHamburgerMenu />
                        </motion.div>
                </nav>
                </div>
            </div>
        </header>
    )
})

export default Navbar;