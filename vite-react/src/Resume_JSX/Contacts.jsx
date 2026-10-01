import '../Resume_CSS/Contacts.css';

import React from 'react';

import scroll3 from '../assets/scroll3.png';
import scroll4 from '../assets/scroll4.png';

const contactItems = [
  {
    label: 'Email',
    value: 'zenjeeborjal@gmail.com',
    href: 'mailto:zenjeeborjal@gmail.com',
  },
  {
    label: 'GitHub',
    value: 'github.com/Zenjee00',
    href: 'https://github.com/Zenjee00',
  },
  {
    label: 'Status',
    value: 'Open to opportunities',
    href: 'mailto:zenjeeborjal@gmail.com?subject=Project%20Opportunity',
  },
];

const Contacts = () => {
  return (
    <section
      className="page-panel contacts-panel"
      style={{ "--title-scroll": `url(${scroll3})` }}
    >
      <h1 className="contacts-title">My Contacts</h1>
      <div className="contacts-grid">
        {contactItems.map((item) => (
          <div className="contact-card" key={item.label}>
            <img className="contact-scroll-image" src={scroll4} alt="" aria-hidden="true" />
            <p className="contacts-text">
              <strong>{item.label}</strong>
              <a className="pixel-link" href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noreferrer' : undefined}>
                {item.value}
              </a>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Contacts;
