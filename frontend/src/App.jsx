import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Auth from './pages/Auth';
import Products from './pages/Products';
import Cart from './pages/Cart';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));

  const RequireAuth = ({ children }) => {
    return token ? children : <Navigate to="/auth" />;
  };

  return (
    <Router>
      <Navbar token={token} setToken={setToken} />
      <main>
        <Routes>
          <Route path="/auth" element={token ? <Navigate to="/" /> : <Auth setToken={setToken} />} />
          <Route path="/" element={<Products token={token} />} />
          <Route path="/cart" element={
            <RequireAuth>
              <Cart token={token} />
            </RequireAuth>
          } />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
