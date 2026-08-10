import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Products({ token }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [addingToCart, setAddingToCart] = useState(null);

  const [isWakingUp, setIsWakingUp] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    let timer;
    if (loading) {
      // If still loading after 2.5 seconds, assume Render cold start
      timer = setTimeout(() => setIsWakingUp(true), 2500);
    } else {
      setIsWakingUp(false);
    }
    return () => clearTimeout(timer);
  }, [loading]);

  const fetchProducts = async () => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
      const res = await axios.get(`${apiUrl}/products`);
      setProducts(res.data);
    } catch (err) {
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId) => {
    if (!token) return alert('Please login first');
    setAddingToCart(productId);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
      await axios.post(
        `${apiUrl}/cart`,
        { productId, quantity: 1 },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      // Could show a toast notification here
      alert('Added to cart!');
    } catch (err) {
      alert(err.response?.data?.error?.message || 'Failed to add to cart');
    } finally {
      setAddingToCart(null);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ display: 'flex', justifyContent: 'center', marginTop: '4rem' }}>
        <div className="glass-panel animate-fade-in" style={{ padding: '3rem 2rem', textAlign: 'center', maxWidth: '400px', width: '100%' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⏳</div>
          <h3 style={{ marginBottom: '1rem' }}>Loading Products...</h3>
          {isWakingUp && (
            <div className="animate-fade-in" style={{ padding: '1rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: 'var(--border-radius)', border: '1px solid rgba(59, 130, 246, 0.3)' }}>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                <strong>Server is waking up!</strong> 🚀<br/>
                Since this is a free deployment, it might take ~30-50 seconds to start. Hang tight!
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }
  if (error) return <div className="container text-secondary">{error}</div>;

  return (
    <div className="container animate-fade-in">
      <div className="glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center', marginBottom: '3rem', background: 'linear-gradient(180deg, rgba(30, 41, 59, 0.7) 0%, rgba(15, 23, 42, 0.7) 100%)', borderRadius: 'var(--border-radius)', border: '1px solid var(--surface-border)' }}>
        <h1 className="text-gradient" style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Welcome to Nexus Store</h1>
        <p className="text-secondary" style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto' }}>Discover our premium collection of curated gear and accessories.</p>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Latest Gear</h2>
      </div>
      
      {products.length === 0 ? (
        <p className="text-secondary">No products available at the moment.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4" style={{ display: 'grid', gap: '2rem', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>
          {products.map(product => (
            <div key={product.id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', transition: 'transform 0.2s', ':hover': { transform: 'translateY(-5px)' } }}>
              <div style={{ height: '150px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '3rem', opacity: 0.5 }}>🛍️</span>
              </div>
              <h3 style={{ fontSize: '1.125rem' }}>{product.name}</h3>
              <p className="text-secondary" style={{ flexGrow: 1, fontSize: '0.875rem', marginBottom: '1rem' }}>
                {product.description || 'No description available'}
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                <span style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--accent-color)' }}>
                  ${Number(product.price).toFixed(2)}
                </span>
                <button 
                  className="btn btn-primary" 
                  style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                  onClick={() => addToCart(product.id)}
                  disabled={addingToCart === product.id}
                >
                  {addingToCart === product.id ? 'Adding...' : 'Add'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
