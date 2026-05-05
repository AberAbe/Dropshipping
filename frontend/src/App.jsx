import { useState } from 'react';
import { products } from './data/products';
import { useCart } from './hooks/useCart';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';

const App = () => {
  const [currentPage, setCurrentPage] = useState('comparison');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { cart, addToCart, removeFromCart, updateQuantity, total } = useCart();

  const getTierConfig = () => {
    const configs = {
      cheap: {
        label: 'Budget',
        bgColor: '#fff3e0',
        textColor: '#e65100'
      },
      normal: {
        label: 'Normal',
        bgColor: '#f5f5f5',
        textColor: '#333'
      },
      expensive: {
        label: 'Premium',
        bgColor: '#2d2d2d',
        textColor: '#d4af37'
      },
      comparison: {
        label: 'All Tiers',
        bgColor: '#ffffff',
        textColor: '#000'
      }
    };
    return configs[currentPage];
  };

  const getPageStyles = () => {
    const pageStyles = {
      cheap: {
        bgColor: '#fff9f5',
        textColor: '#333'
      },
      normal: {
        bgColor: '#ffffff',
        textColor: '#333'
      },
      expensive: {
        bgColor: '#1a1a1a',
        textColor: '#ffffff'
      },
      comparison: {
        bgColor: '#fafafa',
        textColor: '#333'
      }
    };
    return pageStyles[currentPage];
  };

  const pageStyles = getPageStyles();
  const tierConfig = getTierConfig();

  const renderPageContent = () => {
    if (currentPage === 'comparison') {
      return (
        <div style={{ padding: '24px' }}>
          {products.map(product => (
            <div
              key={product.id}
              style={{
                marginBottom: '48px',
                paddingBottom: '48px',
                borderBottom: '1px solid #e5e7eb'
              }}
            >
              <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '24px', color: pageStyles.textColor }}>
                {product.name}
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '24px'
              }}>
                {product.tiers.map((tier, idx) => {
                  const tierColors = [
                    { bgColor: '#fff3e0', textColor: '#e65100' },
                    { bgColor: '#f5f5f5', textColor: '#333' },
                    { bgColor: '#2d2d2d', textColor: '#d4af37' }
                  ];
                  const tierColor = tierColors[idx];

                  return (
                    <div
                      key={tier.id}
                      style={{
                        padding: '24px',
                        backgroundColor: tierColor.bgColor,
                        borderRadius: '8px',
                        border: '1px solid #e5e7eb',
                        color: tierColor.textColor
                      }}
                    >
                      <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '12px' }}>
                        {tier.tier} TIER
                      </div>

                      <div style={{ height: '180px', backgroundColor: '#ddd', borderRadius: '4px', marginBottom: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#666', fontSize: '12px' }}>
                        {tier.tier} Image
                      </div>

                      <div style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '12px' }}>
                        {tier.price} SEK
                      </div>

                      <div style={{ fontSize: '12px', lineHeight: '1.6', marginBottom: '16px' }}>
                        {tier.description}
                      </div>

                      <div style={{ fontSize: '12px', marginBottom: '16px', opacity: 0.7 }}>
                        Stock: {tier.stock}
                      </div>

                      <select style={{ width: '100%', padding: '6px', marginBottom: '8px', borderRadius: '4px', border: '1px solid #ccc', backgroundColor: '#fff', color: '#333' }}>
                        {tier.colors.map(c => <option key={c}>{c}</option>)}
                      </select>

                      <select style={{ width: '100%', padding: '6px', marginBottom: '12px', borderRadius: '4px', border: '1px solid #ccc', backgroundColor: '#fff', color: '#333' }}>
                        {tier.sizes.map(s => <option key={s}>{s}</option>)}
                      </select>

                      <button
                        onClick={() => addToCart(tier.id, tier.tier, product.name, tier.price)}
                        style={{
                          width: '100%',
                          padding: '8px',
                          backgroundColor: '#333',
                          color: '#fff',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontWeight: '600'
                        }}
                      >
                        + Add to Cart
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      );
    }

    return (
      <ProductList
        products={products}
        tier={tierConfig}
        onProductClick={(productId) => {
          const product = products.find(p => p.id === productId);
          setSelectedProduct(product);
        }}
        onAddToCart={addToCart}
      />
    );
  };

  const styles = {
    app: {
      backgroundColor: pageStyles.bgColor,
      color: pageStyles.textColor,
      minHeight: '100vh',
      transition: 'background-color 0.3s, color 0.3s'
    }
  };

  return (
    <div style={styles.app}>
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} cartCount={cart.length} />
      {renderPageContent()}
      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onAddToCart={addToCart}
          onClose={() => setSelectedProduct(null)}
        />
      )}
      <Cart
        cart={cart}
        total={total}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
        onCheckout={() => alert(`Order placed! Total: ${total} SEK`)}
      />
    </div>
  );
};

export default App;
