import React, { useState } from 'react';

function EventForm({ addEvent }) {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [venue, setVenue] = useState('');
  const [organizer, setOrganizer] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const newEvent = {
      id: Date.now(),
      name,
      date,
      venue,
      organizer,
      status: 'Upcoming'
    };

    addEvent(newEvent);

    setName('');
    setDate('');
    setVenue('');
    setOrganizer('');
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Event Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Venue"
        value={venue}
        onChange={(e) => setVenue(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Organizer Name"
        value={organizer}
        onChange={(e) => setOrganizer(e.target.value)}
        required
      />

      <button type="submit">Add Event</button>
    </form>
  );
}

export default EventForm;