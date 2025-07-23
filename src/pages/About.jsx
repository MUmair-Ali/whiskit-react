import './styles/About.css'
import Lottie from 'lottie-react';
import animationAbout from '../api/aboutAnimate.json';
import factsData from '../api/facts.json';
import highlightsData from '../api/highlights.json';
import animationData from '../api/backdrop.json';
import { memo } from 'react';

const About = memo(() => {
    return(
        <>
        <section className="about-us-section">
            <div className="container grid grid-two-cols">
                <div className="hero-image">
                    <Lottie 
                             animationData={animationAbout}
                            loop
                            autoplay
                            className="banner-image lottie-animation"
                            />
                </div>
                <div className="banner-content">
                    <h1 className="banner-heading">
                        About <span className="brand-name">WhiskIt</span>
                    </h1>
                    <p className="banner-text">
                        Welcome to WhiskIt!, your ultimate destination for culinary inspiration and delightful recipes! We believe that food is more than just sustenance; it's an art, a culture, and a way to connect with the world.
                    </p>
                    <p className="banner-text">
                        Our mission is to bring the joy of cooking to every home, offering a diverse collection of recipes, fascinating food facts, and culinary highlights from around the globe. Join us on a delicious journey!
                    </p>
                    <p className="banner-text">
                        Whether you're a seasoned chef or just starting your kitchen adventure, WhiskIt! is here to guide and inspire you every step of the way. From quick weekday meals to indulgent weekend treats, our carefully curated recipes cater to every skill level and craving. Dive into our vibrant food community, share your creations, and discover the endless joy that comes from cooking with passion and creativity.
                    </p>
                </div>
            </div>
        </section>
        <section className="about-section">
             <div className="lottie-bg-wrapper">
                    <Lottie 
                    animationData={animationData}
                    loop
                    autoplay
                    className="lottie-animation-about"
                    style={{ width: '100%', height: '100%', opacity: 0.2, objectFit: 'cover' }}
                    />
            </div>
            <div className="container">
                <h2>Our Passion for Food</h2>
                <p>
                    At WhiskIt!, we are passionate about exploring the rich tapestry of global cuisines. From the bustling street food stalls of Asia to the quaint cafes of Europe, we strive to capture the essence of each dish and share its unique story. Our team of food enthusiasts and culinary experts meticulously curates content to ensure you have access to the best recipes and most intriguing food facts.
                </p>
                <p>
                    We aim to inspire both novice cooks and seasoned chefs to experiment, create, and savor every meal. Whether you're looking for a quick weeknight dinner or an elaborate feast for a special occasion, FlavorVerse is here to guide you.
                </p>
            </div>
        </section>
         <section className="facts-section">
            <div className="container">
                <h2>Did You Know? Fascinating Food Facts</h2>
                <div className="grid grid-three-cols" id="facts-grid">
                    {
                        factsData.map(currFact => (
                            <div className="fact-card" key={currFact.id}>
                                <div className="notiglow"></div>
                                <div className="notiborderglow"></div>
                                <div className="notititle">Fact # {currFact.id}</div>
                                <div className="notibody">{currFact.fact}</div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </section>

        <section className="dishes-section">
            <div className="container">
                <h2>Global Culinary Highlights</h2>
                <div className="grid grid-three-cols">
                    {
                        highlightsData.map(currHighlight => (
                            <div className="glow-wrapper" key={currHighlight.name}>
                                <div className="glow-card">
                                    <div className="glow-image">
                                    <img src={currHighlight.image} alt={currHighlight.name} />
                                    </div>
                                    <div className="glow-content">
                                    <h3>{currHighlight.name}</h3>
                                    <p><strong>Origin: </strong> {currHighlight.origin}</p>
                                    <p><strong>Category: </strong> {currHighlight.category}</p>
                                    <p>{currHighlight.highlight}</p>
                                    </div>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </section>
        </>
    )
})

export default About;