import React from "react";
import "../Resume_CSS/Contacts.css";

const Contacts = () => {
  return (
    <section className="page-panel">
      <h1 className="contacts-title">Contacts</h1>
      <p className="contacts-text">
        Email:{" "}
        <a className="pixel-link" href="mailto:zenjeeborjal@gmail.com">
          zenjeeborjal@gmail.com
        </a>
      </p>
    </section>
  );
};

export default Contacts;
