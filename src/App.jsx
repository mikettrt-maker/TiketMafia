import { useState, useMemo } from "react";
import SpaceBackground from "./components/SpaceBackground";
import BalanceBar from "./components/BalanceBar";
import EventSelector from "./components/EventSelector";
import ScheduleSelector from "./components/ScheduleSelector";
import TicketTypeCard from "./components/TicketTypeCard";
import Cart from "./components/Cart";
import CheckoutForm from "./components/CheckoutForm";
import Ticket from "./components/Ticket";
import { generateTicketPdf } from "./utils/pdfGenerator";
import "./App.css";

const INITIAL_BALANCE = 1000;
const VIP_MAX = 6;

function buildInitialAvailability() {
  const map = {};
  for (let i = 1; i <= 2; i++) {
    for (const g of ["r1", "r2", "r3", "s1", "s2", "s3"]) {
      map[`${i}-${g}`] = VIP_MAX;
    }
  }
  return map;
}

function generateId() {
  return "TKT-" + Date.now().toString(36).toUpperCase() + "-" + Math.random().toString(36).substring(2, 6).toUpperCase();
}

export default function App() {
  const [balance, setBalance] = useState(INITIAL_BALANCE);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const [selectedType, setSelectedType] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [cart, setCart] = useState([]);
  const [buyer, setBuyer] = useState("");
  const [error, setError] = useState("");
  const [purchasedTickets, setPurchasedTickets] = useState([]);
  const [availability, setAvailability] = useState(buildInitialAvailability);

  const cartTotal = cart.reduce((sum, it) => sum + it.type.price * it.quantity, 0);

  const vipRemaining = useMemo(() => {
    if (!selectedEvent || !selectedSchedule) return VIP_MAX;
    const key = `${selectedEvent.id}-${selectedSchedule.id}`;
    const used = cart
      .filter((it) => it.event.id === selectedEvent.id && it.schedule.id === selectedSchedule.id && it.type.id === "vip")
      .reduce((sum, it) => sum + it.quantity, 0);
    return availability[key] - used;
  }, [selectedEvent, selectedSchedule, cart, availability]);

  const maxQtyForSelection = useMemo(() => {
    if (selectedType?.id === "vip") return Math.min(10, vipRemaining);
    return 10;
  }, [selectedType, vipRemaining]);

  const handleAddToCart = () => {
    if (!selectedEvent || !selectedSchedule || !selectedType) {
      setError("Selecciona evento, horario y tipo de boleto");
      return;
    }
    if (selectedType.id === "vip" && quantity > vipRemaining) {
      setError(`Solo quedan ${vipRemaining} boleto${vipRemaining !== 1 ? "s" : ""} VIP disponible${vipRemaining !== 1 ? "s" : ""} para este horario`);
      return;
    }
    setError("");
    setCart((prev) => [
      ...prev,
      { event: selectedEvent, schedule: selectedSchedule, type: selectedType, quantity },
    ]);
  };

  const handleRemoveFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handlePay = () => {
    if (!buyer.trim()) {
      setError("Ingresa tu nombre");
      return;
    }
    if (cartTotal > balance) {
      setError("Saldo insuficiente");
      return;
    }
    if (cart.length === 0) {
      setError("El carrito está vacío");
      return;
    }

    for (const item of cart) {
      if (item.type.id === "vip") {
        const key = `${item.event.id}-${item.schedule.id}`;
        if (item.quantity > availability[key]) {
          setError(`No hay suficientes boletos VIP para ${item.event.name} - ${item.schedule.grade}`);
          return;
        }
      }
    }

    setError("");

    const newAvail = { ...availability };
    for (const item of cart) {
      if (item.type.id === "vip") {
        const key = `${item.event.id}-${item.schedule.id}`;
        newAvail[key] -= item.quantity;
      }
    }
    setAvailability(newAvail);
    setBalance((prev) => prev - cartTotal);

    const tickets = cart.map((item) => ({
      id: generateId(),
      eventName: item.event.name,
      eventIcon: item.event.icon,
      date: item.event.date,
      time: item.schedule.time,
      grade: item.schedule.grade,
      buyer: buyer.trim(),
      quantity: item.quantity,
      typeName: item.type.name,
      type: item.type.id,
      total: item.type.price * item.quantity,
    }));
    setPurchasedTickets(tickets);
    setCart([]);
  };

  const resetAll = () => {
    setSelectedEvent(null);
    setSelectedSchedule(null);
    setSelectedType(null);
    setQuantity(1);
    setCart([]);
    setBuyer("");
    setError("");
    setPurchasedTickets([]);
    setBalance(INITIAL_BALANCE);
    setAvailability(buildInitialAvailability());
  };

  return (
    <>
      <SpaceBackground />
      {purchasedTickets.length > 0 ? (
        <div className="app">
          <header className="app-header">
            <h1>TiketMafia</h1>
            <button className="btn-link" onClick={resetAll}>
              Nueva compra
            </button>
          </header>
          <main className="app-main">
            <div className="tickets-result">
              <h2>¡Compra exitosa!</h2>
              <p className="ticket-sub">
                {purchasedTickets.length} boleto{purchasedTickets.length > 1 ? "s" : ""} generado{purchasedTickets.length > 1 ? "s" : ""}
              </p>
              {purchasedTickets.map((t) => (
                <Ticket key={t.id} ticket={t} />
              ))}
              {purchasedTickets.length > 1 && (
                <button
                  className="btn-download-all"
                  onClick={() => purchasedTickets.forEach((t) => generateTicketPdf(t))}
                >
                  Descargar todos los PDFs
                </button>
              )}
            </div>
            <BalanceBar balance={balance} />
          </main>
        </div>
      ) : (
        <div className="app">
          <header className="app-header">
            <h1>TiketMafia</h1>
            <BalanceBar balance={balance} />
          </header>

          <main className="app-main">
            <EventSelector
              selected={selectedEvent}
              onSelect={(ev) => {
                setSelectedEvent(ev);
                setSelectedSchedule(null);
                setSelectedType(null);
                setError("");
              }}
            />

            {selectedEvent && (
              <ScheduleSelector
                schedules={selectedEvent.schedules}
                selected={selectedSchedule}
                onSelect={(s) => {
                  setSelectedSchedule(s);
                  setError("");
                }}
              />
            )}

            {selectedSchedule && (
              <TicketTypeCard
                selectedType={selectedType}
                quantity={quantity}
                vipRemaining={vipRemaining}
                maxQty={maxQtyForSelection}
                onTypeChange={(t) => {
                  setSelectedType(t);
                  setError("");
                }}
                onQuantityChange={(q) => {
                  setQuantity(q);
                }}
              />
            )}

            {selectedType && (
              <div className="add-to-cart-section">
                <button className="btn-add-cart" onClick={handleAddToCart}>
                  Agregar al carrito
                </button>
                {error && <p className="error-msg">{error}</p>}
              </div>
            )}

            {cart.length > 0 && (
              <Cart
                items={cart}
                onRemove={handleRemoveFromCart}
                onClear={handleClearCart}
              />
            )}

            {cart.length > 0 && (
              <CheckoutForm
                buyer={buyer}
                onBuyerChange={setBuyer}
                total={cartTotal}
                balance={balance}
                onPay={handlePay}
                error={error}
              />
            )}
          </main>
        </div>
      )}
    </>
  );
}
