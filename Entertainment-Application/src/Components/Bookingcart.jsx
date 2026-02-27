function BookingCart({ bookings, setBookings, onClose }) {

  const totalAmount = bookings.reduce(
    (sum, booking) => sum + (booking.movie.price * booking.quantity),
    0
  );

  const totalTickets = bookings.reduce(
    (sum, booking) => sum + booking.quantity,
    0
  );

  const removeBooking = (bookingId) => {
    setBookings(bookings.filter(booking => booking.bookingId !== bookingId));
  };

  return (
    <div className="cart-modal">
      <div className="cart-overlay" onClick={onClose}></div>
      <aside className="cart" role="dialog" aria-label="Ticket cart">
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <h3 style={{margin:0}}>🛒 Your Ticket Cart</h3>
          <button className="cart-close" onClick={onClose} aria-label="Close cart">✕</button>
        </div>

        <div className="cart-header" style={{marginTop:12}}>
          <span>Total Tickets: <strong style={{color:'#00d4ff'}}>{totalTickets}</strong></span>
          <span>Total Amount: <strong style={{color:'#ff006e'}}>₹{totalAmount}</strong></span>
        </div>

        {bookings.length === 0 ? (
          <p className="empty-cart">No tickets booked yet!</p>
        ) : (
          <>
            <div className="cart-items-container">
              {bookings.map((booking) => (
                <div key={booking.bookingId} className="cart-item">
                  <div className="item-details">
                    <strong>{booking.movie.title}</strong>
                    <span className="item-quantity">x{booking.quantity}</span>
                  </div>
                  <div className="item-price">
                    <span>₹{booking.movie.price * booking.quantity}</span>
                    <button 
                      className="remove-btn"
                      onClick={() => removeBooking(booking.bookingId)}
                      title="Remove"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div style={{marginTop:12}}>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export default BookingCart;