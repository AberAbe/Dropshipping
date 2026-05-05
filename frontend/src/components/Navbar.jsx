import { useState } from 'react';

const Navbar = ({ currentPage, setCurrentPage, cartCount }) => {
  const pages = [
    { id: 'cheap', label: 'Cheap' },
    { id: 'normal', label: 'Normal' },
    { id: 'expensive', label: 'Expensive' },
    { id: 'comparison', label: 'Comparison' }
  ];

  const styles = {
    navbar: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '16px 24px',
      backgroundColor: '#ffffff',
      borderBottom: '1px solid #e5e7eb',
      position: 'sticky',
      top: 0,
      zIndex: 10
    },
    logo: {
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#000'
    },
    nav: {
      display: 'flex',
      gap: '16px'
    },
    button: (isActive) => ({
      padding: '8px 16px',
      border: 'none',
      backgroundColor: isActive ? '#333' : 'transparent',
      color: isActive ? '#fff' : '#666',
      cursor: 'pointer',
      borderRadius: '4px',
      fontSize: '14px',
      fontWeight: isActive ? '600' : '500',
      transition: 'all 0.2s'
    }),
    cartIcon: {
      position: 'relative',
      fontSize: '20px',
      cursor: 'pointer'
    },
    badge: {
      position: 'absolute',
      top: '-8px',
      right: '-8px',
      backgroundColor: '#ec4899',
      color: '#fff',
      borderRadius: '50%',
      width: '20px',
      height: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '12px'
    }
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.logo}>Dropshop</div>
      <div style={styles.nav}>
        {pages.map(page => (
          <button
            key={page.id}
            onClick={() => setCurrentPage(page.id)}
            style={styles.button(currentPage === page.id)}
          >
            {page.label}
          </button>
        ))}
      </div>
      <div style={styles.cartIcon}>
        🛒
        {cartCount > 0 && <span style={styles.badge}>{cartCount}</span>}
      </div>
    </nav>
  );
};

export default Navbar;
