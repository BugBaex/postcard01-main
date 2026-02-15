import React from 'react';
import { FiHeart, FiMail, FiInstagram, FiTwitter, FiFacebook } from 'react-icons/fi';
import './Footer.css';

function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.decorativeBorder}></div>
      <div style={styles.content}>
        <div style={styles.mainSection}>
          <div style={styles.brandSection}>
            <FiMail style={styles.brandIcon} />
            <div>
              <p style={styles.brandName}>Vintage Postcard Studio</p>
              <p style={styles.brandTagline}>Preserving Memories Since 2026</p>
            </div>
          </div>
        </div>
        
        <div style={styles.divider}></div>
        
        <div style={styles.section}>
          <p style={styles.text}>Made with <FiHeart style={{...styles.icon, color: '#e74c3c'}} /> for your memories</p>
        </div>
        
        <div style={styles.divider}></div>
        
        <div style={styles.socialSection}>
          <FiInstagram style={styles.socialIcon} className="footer-social-icon" />
          <FiTwitter style={styles.socialIcon} className="footer-social-icon" />
          <FiFacebook style={styles.socialIcon} className="footer-social-icon" />
        </div>
      </div>
      
      <div style={styles.copyright}>
        <p style={styles.copyrightText}>© 2026 Vintage Postcard Studio. All rights reserved.</p>
      </div>
      
      <div style={styles.bottomStrip}>
        <span style={styles.stripText}>✉ HANDCRAFTED WITH LOVE ✉</span>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: 'rgba(101, 67, 33, 0.95)',
    color: '#f4e8d8',
    textAlign: 'center',
    paddingTop: '30px',
    marginTop: '0',
    borderTop: '4px double #8B6F47',
    boxShadow: '0 -6px 25px rgba(0, 0, 0, 0.3)',
    fontFamily: '"Courier New", Courier, monospace',
    position: 'relative',
  },
  decorativeBorder: {
    height: '3px',
    background: 'repeating-linear-gradient(90deg, #8B6F47 0px, #8B6F47 10px, transparent 10px, transparent 20px)',
    marginBottom: '25px',
  },
  content: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '30px',
    flexWrap: 'wrap',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px 25px',
  },
  mainSection: {
    flex: '1',
    minWidth: '200px',
  },
  brandSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    justifyContent: 'center',
  },
  brandIcon: {
    fontSize: '32px',
    color: '#f4e8d8',
    filter: 'drop-shadow(2px 2px 4px rgba(0, 0, 0, 0.3))',
  },
  brandName: {
    margin: '0',
    fontSize: '18px',
    fontWeight: 'bold',
    fontFamily: 'Georgia, serif',
    letterSpacing: '0.5px',
    textShadow: '1px 1px 2px rgba(0, 0, 0, 0.3)',
  },
  brandTagline: {
    margin: '2px 0 0 0',
    fontSize: '11px',
    fontStyle: 'italic',
    color: '#d4c4b4',
    letterSpacing: '0.3px',
  },
  section: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  socialSection: {
    display: 'flex',
    gap: '20px',
    alignItems: 'center',
  },
  socialIcon: {
    fontSize: '22px',
    color: '#f4e8d8',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    filter: 'drop-shadow(1px 1px 2px rgba(0, 0, 0, 0.3))',
  },
  text: {
    margin: '0',
    fontSize: '14px',
    fontWeight: '500',
    letterSpacing: '0.5px',
  },
  icon: {
    fontSize: '16px',
    display: 'inline-block',
    verticalAlign: 'middle',
  },
  divider: {
    width: '1px',
    height: '40px',
    background: 'linear-gradient(to bottom, transparent, #8B6F47, transparent)',
    opacity: '0.6',
  },
  copyright: {
    borderTop: '1px solid rgba(139, 111, 71, 0.4)',
    padding: '15px 20px',
    background: 'rgba(61, 40, 23, 0.5)',
  },
  copyrightText: {
    margin: '0',
    fontSize: '12px',
    opacity: '0.9',
    fontStyle: 'italic',
    letterSpacing: '0.5px',
  },
  bottomStrip: {
    background: 'linear-gradient(to right, #3d2817 0%, #654321 50%, #3d2817 100%)',
    padding: '8px 20px',
    borderTop: '2px dotted #8B6F47',
  },
  stripText: {
    fontSize: '10px',
    fontWeight: '600',
    letterSpacing: '2px',
    color: '#d4c4b4',
    textShadow: '1px 1px 2px rgba(0, 0, 0, 0.4)',
  },
};

export default Footer;
