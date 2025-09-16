import React from 'react';
import './collaboration.css';

const CollaborationSection: React.FC = () => {
  return (
    <section className="collaboration-section" aria-label="Collaboration section">
      <div className="collaboration-heading-wrapper">
        <h2 className="collaboration-heading">Collaborators</h2>
        <div className="collaboration-underline"></div>
      </div>
      <div className="image-container"></div>
        <div className="collaboration-button-container">
        <button className="collaborate-btn">Collaborate with us</button>
      </div>
    </section>
  );
};

export default CollaborationSection;
