function Header({ onCartClick, showCart }) {
  return (
    <div className="header">
      <div className="site-inner">
        <h1>🎬 Entertainment Booking Application</h1>
        <button 
          className={`cart-toggle-btn ${showCart ? 'active' : ''}`}
          onClick={onCartClick}
        >
          {showCart ? '✕ Close' : '🛒 Cart'}
        </button>
      </div>
    </div>
  );
}

export default Header;