import { useSelector } from "react-redux";
import { selectTickets } from "../features/tickets/selectors";

import TicketItem from "./TicketItem";
import PromoCode from "./PromoCode";
import OrderSummary from "./OrderSummary";

function TicketCart() {
  const tickets = useSelector(selectTickets);

  return (
    <div className="cart">

      <h2>Ticket Cart</h2>

      {tickets.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        tickets.map((ticket) => (
          <TicketItem
            key={ticket.id}
            ticket={ticket}
          />
        ))
      )}

      <PromoCode />

      <OrderSummary />

    </div>
  );
}

export default TicketCart;