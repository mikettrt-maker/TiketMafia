import { ticketTypes } from "../data/events";

export default function TicketTypeCard({ selectedType, quantity, vipRemaining, maxQty, onTypeChange, onQuantityChange }) {
  return (
    <div className="ticket-type-section">
      <h2>Tipo de boleto</h2>
      <div className="ticket-types">
        {ticketTypes.map((t) => (
          <label
            key={t.id}
            className={`type-option ${selectedType?.id === t.id ? "selected" : ""}`}
            style={{ borderColor: selectedType?.id === t.id ? t.color : "rgba(255,255,255,0.08)" }}
          >
            <input
              type="radio"
              name="ticketType"
              checked={selectedType?.id === t.id}
              onChange={() => onTypeChange(t)}
            />
            <span className="type-name">{t.name}</span>
            <span className="type-price">${t.price}</span>
            {t.id === "vip" && (
              <span className="vip-remaining">
                {vipRemaining} / 6 disponibles
              </span>
            )}
          </label>
        ))}
      </div>
      <div className="quantity-control">
        <label>Cantidad:</label>
        <input
          type="number"
          min="1"
          max={maxQty}
          value={quantity}
          onChange={(e) => onQuantityChange(Math.max(1, Math.min(maxQty, parseInt(e.target.value) || 1)))}
        />
      </div>
    </div>
  );
}
