import React from 'react';

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-content">
        <div>
          © {new Date().getFullYear()} DMS Admin Panel. All rights reserved.
        </div>
        <div>
          <span style={{ margin: '0 10px' }}>Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;