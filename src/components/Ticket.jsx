import { generateTicketPdf } from "../utils/pdfGenerator";
import QrCode from "./QrCode";

export default function Ticket({ ticket }) {
  return (
    <div className="ticket-container">
      <div className={`ticket-card ${ticket.type}`}>
        <div className="ticket-stripe" />
        <div className="ticket-body">
          <div className="ticket-main">
            <span className="ticket-icon">{ticket.eventIcon}</span>
            <div>
              <h3>{ticket.eventName}</h3>
              <p className="ticket-detail">
                {ticket.date} | {ticket.time}
              </p>
              <p className="ticket-detail">Grado: {ticket.grade}</p>
            </div>
          </div>
          <div className="ticket-divider" />
          <div className="ticket-info">
            <div className="ticket-info-block">
              <span className="ticket-label">Comprador</span>
              <span className="ticket-value">{ticket.buyer}</span>
            </div>
            <div className="ticket-info-block">
              <span className="ticket-label">Boletos</span>
              <span className="ticket-value">
                {ticket.quantity} x {ticket.typeName}
              </span>
            </div>
            <div className="ticket-info-block">
              <span className="ticket-label">Total</span>
              <span className="ticket-value ticket-price">
                ${ticket.total}
              </span>
            </div>
          </div>
          <div className="ticket-qr">
            <QrCode id={ticket.id} type={ticket.type} />
          </div>
          <div className="ticket-footer">
            <span className="ticket-id">ID: {ticket.id}</span>
            <span className="ticket-brand">TiketMafia</span>
          </div>
        </div>
      </div>
      <button className="btn-download" onClick={() => generateTicketPdf(ticket)}>
        Descargar PDF
      </button>
    </div>
  );
}
