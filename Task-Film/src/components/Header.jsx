import { useSelector } from "react-redux";
import { selectTotalTicketCount } from "../features/tickets/selectors";

function Header() {
  const totalTickets = useSelector(selectTotalTicketCount);

  return (
    <header className="header">
      <h1>🎬 Cinema Ticket Booking</h1>

      <div className="cart-counter">
        🛒 {totalTickets} Tickets
      </div>
    </header>
  );
}

export default Header;