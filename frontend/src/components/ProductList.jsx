import { useState, useMemo } from 'react';
import ProductCard from './ProductCard';

const ProductList = ({ products, tier, onProductClick, onAddToCart }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');

  const categories = ['pets', 'accessory', 'fashion', 'home'];

  const toggleCategory = (category) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const filteredProducts = useMemo(() => {
    let filtered = products;

    if (selectedCategories.length > 0) {
      filtered = filtered.filter(p => selectedCategories.includes(p.category));
    }

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(term) ||
        p.tiers.some(t => t.description.toLowerCase().includes(term))
      );
    }

    // Sort
    const sorted = [...filtered];
    const tierData = sorted[0]?.tiers.find(t => t.tier === tier.label);

    sorted.sort((a, b) => {
      if (sortBy === 'price') {
        const priceA = a.tiers.find(t => t.tier === tier.label)?.price || 0;
        const priceB = b.tiers.find(t => t.tier === tier.label)?.price || 0;
        return priceA - priceB;
      } else if (sortBy === 'rating') {
        const ratingA = a.reviews.length > 0
          ? a.reviews.reduce((sum, r) => sum + r.rating, 0) / a.reviews.length
          : 0;
        const ratingB = b.reviews.length > 0
          ? b.reviews.reduce((sum, r) => sum + r.rating, 0) / b.reviews.length
          : 0;
        return ratingB - ratingA;
      }
      return a.name.localeCompare(b.name);
    });

    return sorted;
  }, [products, selectedCategories, searchTerm, sortBy, tier]);

  const styles = {
    container: {
      padding: '24px'
    },
    header: {
      marginBottom: '24px'
    },
    searchBar: {
      width: '100%',
      maxWidth: '400px',
      padding: '10px 12px',
      border: '1px solid #e5e7eb',
      borderRadius: '4px',
      fontSize: '14px',
      marginBottom: '16px'
    },
    filterSection: {
      marginBottom: '24px'
    },
    label: {
      display: 'block',
      fontSize: '13px',
      fontWeight: '600',
      marginBottom: '8px',
      color: '#333'
    },
    filterButtons: {
      display: 'flex',
      gap: '8px',
      flexWrap: 'wrap',
      marginBottom: '16px'
    },
    filterBtn: (isActive) => ({
      padding: '6px 12px',
      border: isActive ? '2px solid #333' : '1px solid #d1d5db',
      backgroundColor: isActive ? '#333' : '#fff',
      color: isActive ? '#fff' : '#333',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: '12px',
      fontWeight: '500'
    }),
    sortSelect: {
      padding: '8px 12px',
      border: '1px solid #e5e7eb',
      borderRadius: '4px',
      fontSize: '13px',
      cursor: 'pointer',
      backgroundColor: '#fff'
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
      gap: '16px'
    },
    empty: {
      textAlign: 'center',
      padding: '48px 24px',
      color: '#666'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchBar}
        />

        <div style={styles.filterSection}>
          <label style={styles.label}>Category</label>
          <div style={styles.filterButtons}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => toggleCategory(cat)}
                style={styles.filterBtn(selectedCategories.includes(cat))}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label style={styles.label}>Sort by</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={styles.sortSelect}
          >
            <option value="name">Product Name</option>
            <option value="price">Price (Low to High)</option>
            <option value="rating">Rating (High to Low)</option>
          </select>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div style={styles.empty}>No products found</div>
      ) : (
        <div style={styles.grid}>
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              tier={tier}
              onProductClick={onProductClick}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;
