// src/Navbar.js
import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [showJoke, setShowJoke] = useState(false);
  const [joke, setJoke] = useState('');

  const jokes = [
    "Why do programmers prefer dark mode? Because light attracts bugs!",
    "Debugging: Being the detective in a crime movie where you are also the murderer.",
    "Why did the developer go broke? Because he used up all his cache!",
    "I told my computer I needed a break — it said 'No problem, I’ll go to sleep.'",
    "There are only 10 kinds of people in the world — those who understand binary and those who don’t."
  ];

  const handleLoginClick = () => {
    const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
    setJoke(randomJoke);
    setShowJoke(true);

    // Hide popup after 5 seconds
    setTimeout(() => {
      setShowJoke(false);
    }, 5000);
  };

  return (
    <div className="navbar">
      <div className="navbar-left">
        <div className="logo">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/368px-Google_2015_logo.svg.png"
            alt="Logo"
            className="logo-image"
          />
        </div>
        <h3> Blockly Assignment (Vehicle Movement on a Map)</h3>
      </div>
      <div className="navbar-right">
        <div className="login">
          <button className="login-button" onClick={handleLoginClick}>
            Login
          </button>
        </div>
      </div>

      {/* Popup Modal */}
      {showJoke && (
        <div className="popup-overlay">
          <div className="popup-content">
            <h3>😂 Joke Time!</h3>
            <p>{joke}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
