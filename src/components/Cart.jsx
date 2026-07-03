export default function Cart({ items, onRemove, onClear }) {
  const total = items.reduce((sum, it) => sum + it.type.price * it.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="cart empty">
        <h2>Carrito</h2>
        <p className="empty-msg">No hay boletos agregados</p>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="cart-header">
        <h2>Carrito ({items.length})</h2>
        <button className="btn-link" onClick={onClear}>
          Vaciar
        </button>
      </div>
      {items.map((it, i) => (
        <div key={i} className="cart-item">
          <div className="cart-item-info">
            <strong>{it.event.name}</strong>
            <span>{it.schedule.time} — {it.schedule.grade}</span>
            <span>
              {it.quantity} x {it.type.name} — ${it.type.price} c/u
            </span>
          </div>
          <div className="cart-item-total">
            <span>${it.type.price * it.quantity}</span>
            <button className="btn-remove" onClick={() => onRemove(i)}>
              ✕
            </button>
          </div>
        </div>
      ))}
      <div className="cart-total">
        <strong>Total:</strong>
        <span>${total.toLocaleString()}</span>
      </div>
    </div>
  );
}
