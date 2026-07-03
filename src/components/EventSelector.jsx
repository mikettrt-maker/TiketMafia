import { events } from "../data/events";

export default function EventSelector({ selected, onSelect }) {
  return (
    <div className="event-selector">
      <h2>Selecciona un proyecto</h2>
      <div className="events-grid">
        {events.map((ev) => (
          <div
            key={ev.id}
            className={`event-card ${selected?.id === ev.id ? "selected" : ""}`}
            onClick={() => onSelect(ev)}
          >
            <span className="event-icon">{ev.icon}</span>
            <span className="event-name">{ev.name}</span>
            <span className="event-date">{ev.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
