import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Cart({ token }) {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [checkingOut, setCheckingOut] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate('/auth');
      return;
    }
    fetchCart();
  }, [token, navigate]);

  const fetchCart = async () => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
      const res = await axios.get(`${apiUrl}/cart`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCart(res.data);
    } catch (err) {
      setError('Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckout = async () => {
    setCheckingOut(true);
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
      await axios.post(
        `${apiUrl}/orders/checkout`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Checkout successful! Your order has been placed.');
      fetchCart(); // Refresh cart (should be empty now)
    } catch (err) {
      alert(err.response?.data?.error?.message || 'Checkout failed');
    } finally {
      setCheckingOut(false);
    }
  };

  if (loading) return <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>Loading cart...</div>;
  if (error) return <div className="container text-secondary">{error}</div>;

  const totalItems = cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;
  const totalPrice = cart?.items?.reduce((sum, item) => sum + (Number(item.product.price) * item.quantity), 0) || 0;

  return (
    <div className="container animate-fade-in" style={{ maxWidth: '800px' }}>
      <h2 style={{ marginBottom: '2rem' }}>Your Cart</h2>
      
      {!cart || !cart.items || cart.items.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
          <span style={{ fontSize: '3rem', marginBottom: '1rem', display: 'block' }}>🛒</span>
          <h3 style={{ marginBottom: '0.5rem' }}>Your cart is empty</h3>
          <p className="text-secondary" style={{ marginBottom: '2rem' }}>Looks like you haven't added anything yet.</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>Continue Shopping</button>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '2rem' }}>
          <div className="glass-panel" style={{ padding: '0' }}>
            {cart.items.map((item, index) => (
              <div 
                key={item.id} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  padding: '1.5rem',
                  borderBottom: index !== cart.items.length - 1 ? '1px solid var(--surface-border)' : 'none'
                }}
              >
                <div style={{ flexGrow: 1 }}>
                  <h3 style={{ fontSize: '1.125rem' }}>{item.product.name}</h3>
                  <p className="text-secondary">Qty: {item.quantity}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '1.25rem', fontWeight: '600' }}>
                    ${(Number(item.product.price) * item.quantity).toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p className="text-secondary">Subtotal ({totalItems} items)</p>
              <h2 className="text-gradient">${totalPrice.toFixed(2)}</h2>
            </div>
            <button 
              className="btn btn-primary" 
              style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}
              onClick={handleCheckout}
              disabled={checkingOut}
            >
              {checkingOut ? 'Processing...' : 'Checkout'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
