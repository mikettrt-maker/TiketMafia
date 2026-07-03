export default function BalanceBar({ balance }) {
  return (
    <div className="balance-bar">
      <span className="balance-label">Saldo disponible</span>
      <span className="balance-amount">${balance.toLocaleString()}</span>
    </div>
  );
}
