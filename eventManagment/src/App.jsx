// import React, { useState } from 'react';
// import { Routes, Route } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import Dashboard from './components/Dashboard';
// import EventsPage from './pages/EventsPage';
// import ParticipantsPage from './pages/ParticipantsPage';

// function App() {
//   const [events, setEvents] = useState([
//     {
//       id: 1,
//       name: 'Tech Conference',
//       date: '2026-05-20',
//       venue: 'Delhi',
//       organizer: 'Rahul Sharma',
//       status: 'Upcoming'
//     },
//     {
//       id: 2,
//       name: 'Music Fest',
//       date: '2026-04-10',
//       venue: 'Mumbai',
//       organizer: 'Amit Verma',
//       status: 'Completed'
//     }
//   ]);
//   const [participants, setParticipants] = useState([
//     {
//       id: 1,
//       name: 'Ankit',
//       email: 'ankit@gmail.com',
//       eventName: 'Tech Conference'
//     }
//   ]);
//   const addEvent = (event) => {
//     setEvents([...events, event]);
//   };
//   const deleteEvent = (id) => {
//     setEvents(events.filter((event) => event.id !== id));
//   };
//   const markCompleted = (id) => {
//     setEvents(
//       events.map((event) =>
//         event.id === id
//           ? { ...event, status: 'Completed' }
//           : event
//       )
//     );
//   };
//   const addParticipant = (participant) => {
//     setParticipants([...participants, participant]);
//   };
//   const deleteParticipant = (id) => {
//     setParticipants(
//       participants.filter((participant) => participant.id !== id)
//     );
//   };
//    return (
//     <div>
//       <Navbar />

//       <Routes>
//         <Route
//           path="/"
//           element={
//             <Dashboard
//               events={events}
//               participants={participants}
//             />
//           }
//         />

//         <Route
//           path="/events"
//           element={
//             <EventsPage
//               events={events}
//               addEvent={addEvent}
//               deleteEvent={deleteEvent}
//               markCompleted={markCompleted}
//             />
//           }
//         />
//         <Route
//           path="/participants"
//           element={
//             <ParticipantsPage
//               participants={participants}
//               events={events}
//               addParticipant={addParticipant}
//               deleteParticipant={deleteParticipant}
//             />
//           }
//         />
//       </Routes>
//     </div>
//   );
// }

// export default App;
import { Routes, Route } from 'react-router-dom';
import { useState } from 'react';

import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import EventsPage from './pages/EventsPage';
import ParticipantsPage from './pages/ParticipantsPage';

function App() {
  const [events, setEvents] = useState([
    {
      id: 1,
      name: 'Tech Conference',
      date: '2026-05-20',
      venue: 'Delhi',
      organizer: 'Rahul Sharma',
      status: 'Upcoming'
    },
    {
      id: 2,
      name: 'Music Fest',
      date: '2026-04-10',
      venue: 'Mumbai',
      organizer: 'Amit Verma',
      status: 'Completed'
    }
  ]);

  const [participants, setParticipants] = useState([
    {
      id: 1,
      name: 'Ankit',
      email: 'ankit@gmail.com',
      eventName: 'Tech Conference'
    }
  ]);

  // Add Event
  const addEvent = (event) => {
    setEvents([...events, event]);
  };

  // Delete Event
  const deleteEvent = (id) => {
    setEvents(events.filter((event) => event.id !== id));
  };

  // Mark Completed
  const markCompleted = (id) => {
    setEvents(
      events.map((event) =>
        event.id === id
          ? { ...event, status: 'Completed' }
          : event
      )
    );
  };

  // Add Participant
  const addParticipant = (participant) => {
    setParticipants([...participants, participant]);
  };

  // Delete Participant
  const deleteParticipant = (id) => {
    setParticipants(
      participants.filter(
        (participant) => participant.id !== id
      )
    );
  };

  return (
    <div>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <Dashboard
              events={events}
              participants={participants}
            />
          }
        />

        <Route
          path="/events"
          element={
            <EventsPage
              events={events}
              addEvent={addEvent}
              deleteEvent={deleteEvent}
              markCompleted={markCompleted}
            />
          }
        />

        <Route
          path="/participants"
          element={
            <ParticipantsPage
              participants={participants}
              events={events}
              addParticipant={addParticipant}
              deleteParticipant={deleteParticipant}
            />
          }
        />
      </Routes>
    </div>
  );
}

export default App;