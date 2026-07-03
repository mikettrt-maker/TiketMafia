export default function CheckoutForm({ buyer, onBuyerChange, total, balance, onPay, error }) {
  const canPay = buyer.trim() && total > 0 && total <= balance;

  return (
    <div className="checkout-form">
      <h2>Datos del comprador</h2>
      <input
        type="text"
        placeholder="Nombre completo"
        value={buyer}
        onChange={(e) => onBuyerChange(e.target.value)}
        className="buyer-input"
      />
      <div className="checkout-summary">
        <span>Total a pagar:</span>
        <strong>${total.toLocaleString()}</strong>
      </div>
      {error && <p className="error-msg">{error}</p>}
      <button className="btn-pay" disabled={!canPay} onClick={onPay}>
        Pagar ${total.toLocaleString()}
      </button>
    </div>
  );
}
