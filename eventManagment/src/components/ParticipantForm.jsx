import React, { useState } from 'react';

function ParticipantForm({ addParticipant, events }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [eventName, setEventName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const newParticipant = {
      id: Date.now(),
      name,
      email,
      eventName
    };

    addParticipant(newParticipant);

    setName('');
    setEmail('');
    setEventName('');
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Participant Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <select
        value={eventName}
        onChange={(e) => setEventName(e.target.value)}
        required
      >
      <option value="">Select Event</option>

        {events.map((event) => (
          <option key={event.id} value={event.name}>
            {event.name}
          </option>
        ))}
      </select>

      <button type="submit">Add Participant</button>
    </form>
  );
}

export default ParticipantForm;
