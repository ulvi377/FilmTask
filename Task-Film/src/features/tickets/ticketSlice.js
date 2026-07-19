import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  tickets: [],
  discount: 0,
};

const ticketSlice = createSlice({
  name: "tickets",
  initialState,

  reducers: {
    addTicket: (state, action) => {
      const movie = action.payload;

      const existing = state.tickets.find(
        (item) => item.id === movie.id
      );

      if (existing) {
        if (existing.quantity < 8) {
          existing.quantity++;
        } else {
          alert("Maximum 8 tickets allowed!");
        }
      } else {
        state.tickets.push({
          ...movie,
          quantity: 1,
        });
      }
    },

    increaseQuantity: (state, action) => {
      const movie = state.tickets.find(
        (item) => item.id === action.payload
      );

      if (!movie) return;

      if (movie.quantity < 8) {
        movie.quantity++;
      } else {
        alert("Maximum 8 tickets allowed!");
      }
    },

    decreaseQuantity: (state, action) => {
      const movie = state.tickets.find(
        (item) => item.id === action.payload
      );

      if (!movie) return;

      if (movie.quantity === 1) {
        state.tickets = state.tickets.filter(
          (item) => item.id !== action.payload
        );
      } else {
        movie.quantity--;
      }
    },

    removeTicket: (state, action) => {
      state.tickets = state.tickets.filter(
        (item) => item.id !== action.payload
      );
    },

    clearTickets: (state) => {
      state.tickets = [];
      state.discount = 0;
    },

    applyPromoCode: (state, action) => {
      if (action.payload.toUpperCase() === "CINEMA20") {
        state.discount = 20;
      } else {
        state.discount = 0;
        alert("Wrong promo code!");
      }
    },
  },
});

export const {
  addTicket,
  increaseQuantity,
  decreaseQuantity,
  removeTicket,
  clearTickets,
  applyPromoCode,
} = ticketSlice.actions;

export default ticketSlice.reducer;