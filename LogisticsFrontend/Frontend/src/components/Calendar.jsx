import React, { useState } from "react";

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfWeek(year, month) {
  return new Date(year, month, 1).getDay();
}

const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const Calendar = ({ onDateSelect }) => {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState(null);

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDayOfWeek = getFirstDayOfWeek(currentYear, currentMonth);

  const handlePrevMonth = () => {
    setCurrentMonth((prev) => {
      if (prev === 0) {
        setCurrentYear((y) => y - 1);
        return 11;
      }
      return prev - 1;
    });
  };

  const handleNextMonth = () => {
    setCurrentMonth((prev) => {
      if (prev === 11) {
        setCurrentYear((y) => y + 1);
        return 0;
      }
      return prev + 1;
    });
  };

  const handleDateClick = (day) => {
    const date = new Date(currentYear, currentMonth, day);
    setSelectedDate(date);
    if (onDateSelect) onDateSelect(date);
  };

  const calendarDays = [];
  for (let i = 0; i < firstDayOfWeek; i++) {
    calendarDays.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  return (
    <div style={{ maxWidth: 400, margin: "0 auto", background: "#fff", borderRadius: 8, boxShadow: "0 2px 8px #eee", padding: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <button onClick={handlePrevMonth}>&lt;</button>
        <span style={{ fontWeight: "bold" }}>
          {today.toLocaleString("default", { month: "long" })} {currentYear}
        </span>
        <button onClick={handleNextMonth}>&gt;</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", textAlign: "center", marginBottom: 4 }}>
        {daysOfWeek.map((d) => (
          <div key={d} style={{ fontWeight: "bold" }}>{d}</div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", textAlign: "center" }}>
        {calendarDays.map((day, idx) =>
          day ? (
            <button
              key={idx}
              style={{
                margin: 2,
                padding: "0.5em",
                borderRadius: "50%",
                background: selectedDate &&
                  selectedDate.getDate() === day &&
                  selectedDate.getMonth() === currentMonth &&
                  selectedDate.getFullYear() === currentYear
                  ? "#1976d2"
                  : "transparent",
                color: selectedDate &&
                  selectedDate.getDate() === day &&
                  selectedDate.getMonth() === currentMonth &&
                  selectedDate.getFullYear() === currentYear
                  ? "#fff"
                  : "#333",
                border: "none",
                cursor: "pointer"
              }}
              onClick={() => handleDateClick(day)}
            >
              {day}
            </button>
          ) : (
            <div key={idx}></div>
          )
        )}
      </div>
      {selectedDate && (
        <div style={{ marginTop: 12, textAlign: "center" }}>
          <strong>Selected:</strong> {selectedDate.toDateString()}
        </div>
      )}
    </div>
  );
};

export default Calendar;