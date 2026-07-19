export const selectTickets = (state) => state.tickets.tickets;

export const selectTotalTicketCount = (state) =>
  state.tickets.tickets.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

export const selectSubtotal = (state) =>
  state.tickets.tickets.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

export const selectDiscountAmount = (state) => {
  const subtotal = state.tickets.tickets.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return subtotal * state.tickets.discount / 100;
};

export const selectFinalPrice = (state) => {
  const subtotal = state.tickets.tickets.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return subtotal - subtotal * state.tickets.discount / 100;
};