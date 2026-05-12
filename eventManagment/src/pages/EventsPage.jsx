import React from 'react';
import EventForm from '../components/EventForm';
import EventList from '../components/EventList';

function EventsPage({
  events,
  addEvent,
  deleteEvent,
  markCompleted
}) {
  return (
    <div className="container">
      <h1>Events</h1>

      <EventForm addEvent={addEvent} />

      <EventList
        events={events}
        deleteEvent={deleteEvent}
        markCompleted={markCompleted}
      />
    </div>
  );
}
export default EventsPage;