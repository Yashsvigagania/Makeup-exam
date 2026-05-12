import React from 'react';

function EventList({ events, deleteEvent, markCompleted }) {
  return (
    <div className="event-grid">
      {events.map((event) => (
        <div className="event-card" key={event.id}>
          <h3>{event.name}</h3>
          <p><strong>Date:</strong> {event.date}</p>
          <p><strong>Venue:</strong> {event.venue}</p>
          <p><strong>Organizer:</strong> {event.organizer}</p>
          <p><strong>Status:</strong> {event.status}</p>

          <div className="btn-group">
            <button onClick={() => markCompleted(event.id)}>
              Mark Completed
            </button>

            <button
              className="delete-btn"
              onClick={() => deleteEvent(event.id)}
            >
              Delete
              </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default EventList;