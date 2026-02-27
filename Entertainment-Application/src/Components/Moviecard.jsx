import { useState } from "react";

function MovieCard({ movie, addBooking }) {
  const [quantity, setQuantity] = useState(1);

  const moviePosters = {
    'Avengers:Endgame': 'https://m.media-amazon.com/images/S/pv-target-images/9cf37749b82c4ec7b45d450146f90ef670a07bebfb21d1d0b6a6cc69ff25e153.jpg',
    'Batman': 'https://static1.colliderimages.com/wordpress/wp-content/uploads/sharedimages/2024/04/the-batman-poster.jpg',
    'Jawan': 'https://m.media-amazon.com/images/M/MV5BZjNjZGE0NTktYTNhZS00Y2E4LTk1NjgtYjIwMjg0YjA0MTljXkEyXkFqcGc@._V1_.jpg',
    'Dhurandar': 'https://images.news18.com/ibnlive/uploads/2025/12/Dhurandhar-2025-12-77c1fc333c8127b3c12d1182e9f80e97.jpg'
  };

  const handleBooking = () => {
    addBooking(movie, quantity);
    setQuantity(1);
  };

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img 
          src={moviePosters[movie.title] || 'https://via.placeholder.com/280x350'} 
          alt={movie.title}
        />
      </div>
      <div className="movie-info">
        <h3>{movie.title}</h3>
        
        <select 
          value={quantity} 
          onChange={(e) => setQuantity(parseInt(e.target.value))}
          className="qty-select"
        >
          <option value="1">1 Ticket</option>
          <option value="2">2 Tickets</option>
          <option value="3">3 Tickets</option>
          <option value="4">4 Tickets</option>
          <option value="5">5 Tickets</option>
          <option value="6">6 Tickets</option>
          <option value="7">7 Tickets</option>
          <option value="8">8 Tickets</option>
          <option value="9">9 Tickets</option>
          <option value="10">10 Tickets</option>
        </select>

        <div className="booking-details">
          <span className="total-price">₹{movie.price * quantity}</span>
        </div>

        <button onClick={handleBooking} className="book-btn">
          Add to Booking Cart
        </button>
      </div>
    </div>
  );
}

export default MovieCard;