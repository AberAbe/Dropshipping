import { useState } from 'react';

const ProductDetail = ({ product, onAddToCart, onClose }) => {
  const [quantities, setQuantities] = useState({});

  const addToCartHandler = (tierId, tierName, price) => {
    const qty = quantities[tierId] || 1;
    onAddToCart(tierId, tierName, product.name, price, qty);
    setQuantities(prev => ({ ...prev, [tierId]: 1 }));
  };

  const avgRating = product.reviews.length > 0
    ? (product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length).toFixed(1)
    : 0;

  const styles = {
    overlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 50
    },
    modal: {
      backgroundColor: '#fff',
      borderRadius: '8px',
      maxWidth: '1000px',
      maxHeight: '90vh',
      overflow: 'auto',
      position: 'relative'
    },
    closeBtn: {
      position: 'absolute',
      top: '12px',
      right: '12px',
      background: 'none',
      border: 'none',
      fontSize: '24px',
      cursor: 'pointer',
      zIndex: 51
    },
    container: {
      padding: '24px'
    },
    header: {
      marginBottom: '24px'
    },
    title: {
      fontSize: '28px',
      fontWeight: 'bold',
      marginBottom: '8px'
    },
    rating: {
      fontSize: '14px',
      color: '#666'
    },
    tiersContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '24px',
      marginBottom: '32px'
    },
    tierCard: (bgColor) => ({
      border: '2px solid #e5e7eb',
      borderRadius: '8px',
      padding: '20px',
      backgroundColor: bgColor || '#f9f9f9'
    }),
    tierTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '12px'
    },
    price: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#000',
      marginBottom: '12px'
    },
    description: {
      fontSize: '13px',
      color: '#666',
      marginBottom: '12px',
      lineHeight: '1.5'
    },
    stock: {
      fontSize: '12px',
      color: '#666',
      marginBottom: '12px'
    },
    optionGroup: {
      marginBottom: '12px'
    },
    optionLabel: {
      fontSize: '12px',
      fontWeight: '600',
      marginBottom: '4px',
      display: 'block'
    },
    optionSelect: {
      width: '100%',
      padding: '6px 8px',
      border: '1px solid #d1d5db',
      borderRadius: '4px',
      fontSize: '12px'
    },
    quantityControl: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      marginBottom: '12px'
    },
    quantityBtn: {
      width: '28px',
      height: '28px',
      border: '1px solid #d1d5db',
      backgroundColor: '#f3f4f6',
      borderRadius: '4px',
      cursor: 'pointer'
    },
    quantityInput: {
      width: '50px',
      padding: '4px',
      border: '1px solid #d1d5db',
      borderRadius: '4px',
      textAlign: 'center'
    },
    addBtn: {
      width: '100%',
      padding: '10px',
      backgroundColor: '#333',
      color: '#fff',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontWeight: '600'
    },
    reviewsSection: {
      marginTop: '32px',
      paddingTop: '24px',
      borderTop: '1px solid #e5e7eb'
    },
    reviewsTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '16px'
    },
    reviewItem: {
      marginBottom: '16px',
      padding: '12px',
      backgroundColor: '#f9f9f9',
      borderRadius: '4px'
    },
    reviewAuthor: {
      fontWeight: '600',
      fontSize: '13px'
    },
    reviewRating: {
      fontSize: '12px',
      color: '#666',
      marginBottom: '4px'
    },
    reviewText: {
      fontSize: '12px',
      color: '#333'
    }
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div
        style={styles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        <button style={styles.closeBtn} onClick={onClose}>×</button>

        <div style={styles.container}>
          <div style={styles.header}>
            <div style={styles.title}>{product.name}</div>
            <div style={styles.rating}>⭐ {avgRating} ({product.reviews.length} reviews)</div>
          </div>

          <div style={styles.tiersContainer}>
            {product.tiers.map((tier) => (
              <div key={tier.id} style={styles.tierCard(tier.bgColor)}>
                <div style={styles.tierTitle}>{tier.tier} Tier</div>
                <div style={styles.price}>{tier.price} SEK</div>
                <div style={styles.description}>{tier.description}</div>
                <div style={styles.stock}>Stock: {tier.stock}</div>

                <div style={styles.optionGroup}>
                  <label style={styles.optionLabel}>Color</label>
                  <select style={styles.optionSelect}>
                    {tier.colors.map(color => (
                      <option key={color}>{color}</option>
                    ))}
                  </select>
                </div>

                <div style={styles.optionGroup}>
                  <label style={styles.optionLabel}>Size</label>
                  <select style={styles.optionSelect}>
                    {tier.sizes.map(size => (
                      <option key={size}>{size}</option>
                    ))}
                  </select>
                </div>

                <div style={styles.quantityControl}>
                  <button
                    style={styles.quantityBtn}
                    onClick={() => setQuantities(prev => ({
                      ...prev,
                      [tier.id]: Math.max(1, (prev[tier.id] || 1) - 1)
                    }))}
                  >
                    −
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={quantities[tier.id] || 1}
                    onChange={(e) => setQuantities(prev => ({
                      ...prev,
                      [tier.id]: Math.max(1, parseInt(e.target.value) || 1)
                    }))}
                    style={styles.quantityInput}
                  />
                  <button
                    style={styles.quantityBtn}
                    onClick={() => setQuantities(prev => ({
                      ...prev,
                      [tier.id]: (prev[tier.id] || 1) + 1
                    }))}
                  >
                    +
                  </button>
                </div>

                <button
                  style={styles.addBtn}
                  onClick={() => addToCartHandler(tier.id, tier.tier, tier.price)}
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>

          <div style={styles.reviewsSection}>
            <div style={styles.reviewsTitle}>Customer Reviews</div>
            {product.reviews.slice(0, 5).map(review => (
              <div key={review.id} style={styles.reviewItem}>
                <div style={styles.reviewAuthor}>{review.author}</div>
                <div style={styles.reviewRating}>⭐ {review.rating}/5 - {review.date}</div>
                <div style={styles.reviewText}>{review.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
