import React from 'react';
import ParticipantForm from '../components/ParticipantForm';
import ParticipantList from '../components/ParticipantList';

function ParticipantsPage({
  participants,
  events,
  addParticipant,
  deleteParticipant
}) {
  return (
    <div className="container">
      <h1>Participants</h1>

      <ParticipantForm
        addParticipant={addParticipant}
        events={events}
      />

      <ParticipantList
        participants={participants}
        deleteParticipant={deleteParticipant}
      />
    </div>
  );
  }

export default ParticipantsPage;