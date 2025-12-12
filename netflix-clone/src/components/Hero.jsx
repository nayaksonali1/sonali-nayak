import React from 'react';
import '../styles/Hero.css';

function Hero({ featuredMovie }) {
    if (!featuredMovie) return null;

    return (
        <div
            className="hero"
            style={{
                backgroundImage: `url("${featuredMovie.image}")`,
            }}
        >
            <div className="hero__overlay"></div>
            <div className="hero__content">
                <h1 className="hero__title">{featuredMovie.title}</h1>
                <p className="hero__description">{featuredMovie.description}</p>
                <div className="hero__buttons">
                    <button className="hero__button hero__button--play">
                        ▶ Play
                    </button>
                    <button className="hero__button hero__button--info">
                        ⓘ More Info
                    </button>
                </div>
            </div>
            <div className="hero__fadeBottom"></div>
        </div>
    );
}

export default Hero;
