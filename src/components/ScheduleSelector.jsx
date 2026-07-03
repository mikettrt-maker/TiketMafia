export default function ScheduleSelector({ schedules, selected, onSelect }) {
  return (
    <div className="schedule-selector">
      <h2>Selecciona un horario</h2>
      <div className="schedules-list">
        {schedules.map((s) => (
          <div
            key={s.id}
            className={`schedule-item ${selected?.id === s.id ? "selected" : ""}`}
            onClick={() => onSelect(s)}
          >
            <span className="schedule-time">{s.time}</span>
            <span className="schedule-grade">{s.grade} grado</span>
          </div>
        ))}
      </div>
    </div>
  );
}
