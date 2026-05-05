import { useState } from 'react';

const Cart = ({ cart, total, onRemove, onUpdateQuantity, onCheckout }) => {
  const [isOpen, setIsOpen] = useState(false);

  const styles = {
    cartContainer: {
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      zIndex: 40,
      fontFamily: 'system-ui, -apple-system, sans-serif'
    },
    cartButton: {
      width: '50px',
      height: '50px',
      borderRadius: '50%',
      backgroundColor: '#333',
      color: '#fff',
      border: 'none',
      cursor: 'pointer',
      fontSize: '24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
      position: 'relative'
    },
    badge: {
      position: 'absolute',
      top: '-8px',
      right: '-8px',
      backgroundColor: '#ec4899',
      color: '#fff',
      borderRadius: '50%',
      width: '24px',
      height: '24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '12px',
      fontWeight: 'bold'
    },
    modal: {
      position: 'absolute',
      bottom: '70px',
      right: '0',
      backgroundColor: '#fff',
      borderRadius: '8px',
      boxShadow: '0 -2px 12px rgba(0,0,0,0.15)',
      width: '320px',
      maxHeight: '500px',
      overflowY: 'auto',
      padding: '16px',
      display: isOpen ? 'block' : 'none'
    },
    header: {
      fontSize: '16px',
      fontWeight: 'bold',
      marginBottom: '12px',
      borderBottom: '1px solid #e5e7eb',
      paddingBottom: '12px'
    },
    itemsList: {
      marginBottom: '12px'
    },
    cartItem: {
      padding: '12px',
      backgroundColor: '#f9f9f9',
      borderRadius: '4px',
      marginBottom: '8px',
      fontSize: '13px'
    },
    itemName: {
      fontWeight: '600',
      marginBottom: '4px'
    },
    itemDetails: {
      color: '#666',
      fontSize: '12px',
      marginBottom: '4px'
    },
    itemControls: {
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      marginTop: '8px'
    },
    quantityBtn: {
      width: '20px',
      height: '20px',
      border: '1px solid #d1d5db',
      backgroundColor: '#fff',
      borderRadius: '2px',
      cursor: 'pointer',
      fontSize: '11px',
      padding: 0
    },
    quantityInput: {
      width: '30px',
      height: '20px',
      border: '1px solid #d1d5db',
      borderRadius: '2px',
      textAlign: 'center',
      fontSize: '11px',
      padding: 0
    },
    removeBtn: {
      marginLeft: 'auto',
      background: 'none',
      border: 'none',
      color: '#e53e3e',
      cursor: 'pointer',
      fontSize: '12px',
      fontWeight: '600'
    },
    empty: {
      textAlign: 'center',
      color: '#999',
      padding: '24px 12px',
      fontSize: '13px'
    },
    footer: {
      borderTop: '1px solid #e5e7eb',
      paddingTop: '12px',
      marginTop: '12px'
    },
    total: {
      fontSize: '14px',
      fontWeight: 'bold',
      marginBottom: '12px',
      display: 'flex',
      justifyContent: 'space-between'
    },
    checkoutBtn: {
      width: '100%',
      padding: '8px',
      backgroundColor: '#333',
      color: '#fff',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      fontWeight: '600',
      fontSize: '13px'
    }
  };

  return (
    <div style={styles.cartContainer}>
      <button
        style={styles.cartButton}
        onClick={() => setIsOpen(!isOpen)}
      >
        🛒
        {cart.length > 0 && <span style={styles.badge}>{cart.length}</span>}
      </button>

      <div style={styles.modal}>
        <div style={styles.header}>Cart ({cart.length})</div>

        <div style={styles.itemsList}>
          {cart.length === 0 ? (
            <div style={styles.empty}>Cart is empty</div>
          ) : (
            cart.map(item => (
              <div key={item.tierId} style={styles.cartItem}>
                <div style={styles.itemName}>{item.productName}</div>
                <div style={styles.itemDetails}>
                  {item.tierName} • {item.price} SEK each
                </div>
                <div style={styles.itemControls}>
                  <button
                    style={styles.quantityBtn}
                    onClick={() => onUpdateQuantity(item.tierId, item.quantity - 1)}
                  >
                    −
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => onUpdateQuantity(item.tierId, Math.max(1, parseInt(e.target.value) || 1))}
                    style={styles.quantityInput}
                  />
                  <button
                    style={styles.quantityBtn}
                    onClick={() => onUpdateQuantity(item.tierId, item.quantity + 1)}
                  >
                    +
                  </button>
                  <button
                    style={styles.removeBtn}
                    onClick={() => onRemove(item.tierId)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div style={styles.footer}>
            <div style={styles.total}>
              <span>Total:</span>
              <span>{total} SEK</span>
            </div>
            <button
              style={styles.checkoutBtn}
              onClick={() => {
                onCheckout();
                setIsOpen(false);
              }}
            >
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
