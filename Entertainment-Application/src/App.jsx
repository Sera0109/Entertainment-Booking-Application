import { useState } from "react";
import "./App.css";
import Header from "./Components/Header";
import MovieList from "./Components/Movielist";
import BookingCart from "./Components/Bookingcart";

function App() {

  const movies = [
    { id: 1, title: "Avengers:Endgame", price: 300 },
    { id: 2, title: "Batman", price: 250 },
    { id: 3, title: "Jawan", price: 200 },
    { id: 4, title: "Dhurandar", price: 280 }
  ];

  const [bookings, setBookings] = useState([]);
  const [showCart, setShowCart] = useState(false);

  function addBooking(movie, quantity) {
    if (quantity > 0) {
      setBookings([...bookings, { movie, quantity, bookingId: Date.now() }]);
      setShowCart(true);
    }
  }

  const totalTickets = bookings.reduce((sum, booking) => sum + booking.quantity, 0);
  const totalAmount = bookings.reduce((sum, booking) => sum + (booking.movie.price * booking.quantity), 0);

  return (
    <div>
      <Header 
        totalTickets={totalTickets} 
        totalAmount={totalAmount}
        onCartClick={() => setShowCart(!showCart)}
        showCart={showCart}
      />

      <div className="container">
        <MovieList movies={movies} addBooking={addBooking} />
        {showCart && <BookingCart bookings={bookings} setBookings={setBookings} onClose={() => setShowCart(false)} />}
      </div>
    </div>
  );
}

export default App;