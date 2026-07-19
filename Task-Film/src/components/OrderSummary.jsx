import { useSelector, useDispatch } from "react-redux";
import {
  selectTotalTicketCount,
  selectSubtotal,
  selectDiscountAmount,
  selectFinalPrice,
} from "../features/tickets/selectors";

import { clearTickets } from "../features/tickets/ticketSlice";

function OrderSummary() {
  const dispatch = useDispatch();

  const totalTickets = useSelector(selectTotalTicketCount);
  const subtotal = useSelector(selectSubtotal);
  const discount = useSelector(selectDiscountAmount);
  const total = useSelector(selectFinalPrice);

  const handleOrder = () => {
    if (totalTickets === 0) {
      alert("Cart is empty!");
      return;
    }

    alert(
      `Order Completed!

Tickets: ${totalTickets}

Total Payment: $${total}`
    );

    dispatch(clearTickets());
  };

  return (
    <div className="summary">

      <h2>Order Summary</h2>

      <p>Total Tickets : {totalTickets}</p>

      <p>Subtotal : ${subtotal}</p>

      <p>Discount : ${discount}</p>

      <h3>Total : ${total}</h3>

      <button onClick={handleOrder}>
        Complete Order
      </button>

    </div>
  );
}

export default OrderSummary;