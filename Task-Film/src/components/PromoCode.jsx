import { useState } from "react";
import { useDispatch } from "react-redux";
import { applyPromoCode } from "../features/tickets/ticketSlice";

function PromoCode() {
  const [code, setCode] = useState("");

  const dispatch = useDispatch();

  const handleApply = () => {
    dispatch(applyPromoCode(code));
    setCode("");
  };

  return (
    <div className="promo-box">
      <input
        type="text"
        placeholder="Promo Code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
      />

      <button onClick={handleApply}>
        Apply
      </button>
    </div>
  );
}

export default PromoCode;