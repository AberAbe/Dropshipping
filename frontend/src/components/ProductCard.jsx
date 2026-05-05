import { useState } from 'react';

const ProductCard = ({ product, tier, onProductClick, onAddToCart }) => {
  const tierData = product.tiers.find(t => t.tier === tier.label);
  const avgRating = product.reviews.length > 0
    ? (product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length).toFixed(1)
    : 0;

  const styles = {
    card: {
      border: '1px solid #e5e7eb',
      borderRadius: '8px',
      padding: '16px',
      cursor: 'pointer',
      transition: 'all 0.3s',
      backgroundColor: '#fff',
      minHeight: '380px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    },
    cardHover: {
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      transform: 'translateY(-4px)'
    },
    image: {
      width: '100%',
      height: '180px',
      backgroundColor: tier.bgColor || '#f3f4f6',
      borderRadius: '4px',
      marginBottom: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '12px',
      color: '#999'
    },
    tierBadge: {
      display: 'inline-block',
      padding: '4px 8px',
      backgroundColor: tier.bgColor || '#f3f4f6',
      color: tier.textColor || '#333',
      borderRadius: '4px',
      fontSize: '12px',
      fontWeight: '600',
      marginBottom: '8px'
    },
    name: {
      fontSize: '16px',
      fontWeight: '600',
      marginBottom: '4px',
      color: '#000'
    },
    category: {
      fontSize: '12px',
      color: '#666',
      marginBottom: '8px',
      textTransform: 'capitalize'
    },
    rating: {
      fontSize: '13px',
      color: '#666',
      marginBottom: '8px'
    },
    price: {
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#000',
      marginBottom: '12px'
    },
    buttonGroup: {
      display: 'flex',
      gap: '8px',
      marginTop: 'auto'
    },
    detailBtn: {
      flex: 1,
      padding: '8px 12px',
      backgroundColor: '#f3f4f6',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '13px',
      fontWeight: '500'
    },
    cartBtn: {
      flex: 1,
      padding: '8px 12px',
      backgroundColor: '#333',
      color: '#fff',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '13px',
      fontWeight: '500'
    }
  };

  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      style={{
        ...styles.card,
        ...(isHovered ? styles.cardHover : {})
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div>
        <div style={styles.tierBadge}>{tierData.tier} Tier</div>
        <div style={styles.image}>{tierData.image}</div>
        <div style={styles.name}>{product.name}</div>
        <div style={styles.category}>{product.category}</div>
        <div style={styles.rating}>⭐ {avgRating} ({product.reviews.length})</div>
        <div style={styles.price}>{tierData.price} SEK</div>
      </div>
      <div style={styles.buttonGroup}>
        <button
          style={styles.detailBtn}
          onClick={() => onProductClick(product.id, tierData.tier)}
        >
          Details
        </button>
        <button
          style={styles.cartBtn}
          onClick={() => onAddToCart(
            tierData.id,
            tierData.tier,
            product.name,
            tierData.price
          )}
        >
          + Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
