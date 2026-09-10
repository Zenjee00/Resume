import '../Resume_CSS/Contacts.css';

import React from 'react';

import scroll3 from '../assets/scroll3.png';
import scroll4 from '../assets/scroll4.png';

const Contacts = () => {
  return (
    <section
      className="page-panel contacts-panel"
      style={{ "--title-scroll": `url(${scroll3})` }}
    >
      <h1 className="contacts-title">My Contacts</h1>
      <div className="contacts-grid">
        <div className="contact-card">
          <img className="contact-scroll-image" src={scroll4} alt="" aria-hidden="true" />
        </div>
        <div className="contact-card">
          <img className="contact-scroll-image" src={scroll4} alt="" aria-hidden="true" />
          <p className="contacts-text">
            Email:{" "}
            <a className="pixel-link" href="mailto:zenjeeborjal@gmail.com">
              zenjeeborjal@gmail.com
            </a>
          </p>
        </div>
        <div className="contact-card">
          <img className="contact-scroll-image" src={scroll4} alt="" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};

export default Contacts;
