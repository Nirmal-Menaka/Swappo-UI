import React, { useEffect, useState } from 'react';
import './WelcomeScreen.css';
import Footer from './Footer';

const WelcomeScreen = ({ onExploreClick, onLoginClick  }) => {
  const [videoOpacity, setVideoOpacity] = useState(1);
  const [fadeInClass, setFadeInClass] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const maxOpacityScroll = 500; // Distance where opacity reaches minimum
      const newOpacity = Math.max(1 - scrollPosition / maxOpacityScroll, 0.5); // Minimum 0.5 opacity
      setVideoOpacity(newOpacity);

      // Trigger fade-in when scroll position reaches 100px
      if (scrollPosition > 100) {
        setFadeInClass(true);
      } else {
        setFadeInClass(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="welcome-screen">
      <video
        autoPlay
        muted
        preload="auto"
        className="background-video"
        style={{ opacity: videoOpacity }} // Dynamically update opacity
      >
        <source src="icons/1.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <p className="tagline">Your Trusted Exchange Platform</p>

      <button className="explore-button" onClick={onExploreClick}>
        Explore Items
      </button>

       <button className="Login-button" onClick={onLoginClick} >
        Log In
      </button>

      <button className="profile-button">
        Profile
        <img src="icons/user.png" alt="Profile" className="profile-icon" />
        
      </button>


      <div className="infocontainer">
        <div className={`info ${fadeInClass ? 'fade-in' : ''}`}>
          <h1>What is Swappo?</h1>
          <hr className="hrwelcm" />
          <p>This website is an online platform designed
            for users to exchange items with each other.
            Whether you have an item you no longer need or
            you are looking for something new, Swappo is the
            perfect place to find what you are looking for.
          </p>
        </div>

        <div className={`info ${fadeInClass ? 'fade-in' : ''}`}>
          <h1>How does Swappo Work?</h1>
          <hr className="hrwelcm" />
          <p>Swappo simplifies the process of item exchange
            by enabling users to list items they want to trade 
            and browse items they are interested in. The platform
            facilitates direct communication between users, making 
            it easy to negotiate and finalize the exchange.
          </p>
        </div>

        <div className={`info ${fadeInClass ? 'fade-in' : ''}`}>
          <h1>Why choose Swappo?</h1>
          <hr className="hrwelcm" />
          <p>Swappo promotes sustainability and community by encouraging
             the reuse and recycling of items. It's a cost-effective way 
             to find new treasures while decluttering your space. With a 
             focus on user experience, Swappo ensures a safe and enjoyable 
             swapping environment for everyone.</p>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default WelcomeScreen;
