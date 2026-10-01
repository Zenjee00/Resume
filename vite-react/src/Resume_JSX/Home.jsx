import '../Resume_CSS/Home.css';

import React, {
  useEffect,
  useState,
} from 'react';

import sparklee from '../assets/sparklee.png';

const Home = () => {
  const fullText = 'My name is Zenjee';
  const [typedText, setTypedText] = useState('');

  useEffect(() => {
    let typingTimer;

    const runTyping = () => {
      let index = 0;
      clearInterval(typingTimer);
      setTypedText('');

      typingTimer = setInterval(() => {
        index += 1;
        setTypedText(fullText.slice(0, index));

        if (index >= fullText.length) {
          clearInterval(typingTimer);
        }
      }, 90);
    };

    runTyping();
    const loopTimer = setInterval(runTyping, 5000);

    return () => {
      clearInterval(loopTimer);
      clearInterval(typingTimer);
    };
  }, []);

  return (
    <section className="page-panel home-panel">
      <div className="home-content">
        <h1 className="home-title">
          <img
            src={sparklee}
            alt="Sparkle decoration"
            className="title-sparkle-icon"
          />

          <span className="title-typing-container">
            <span className="title-placeholder" aria-hidden="true">
              {fullText}
              <span className="typing-cursor" style={{ visibility: 'hidden' }}>|</span>
            </span>
            <span className="title-text-wrap">
              {typedText}
              <span className="typing-cursor">|</span>
            </span>
          </span>
        </h1>

        <p className="home-subtitle">
          Front-end Developer • UI/UX • Mobile & Web Applications
        </p>
      </div>
    </section>
  );
};

export default Home;