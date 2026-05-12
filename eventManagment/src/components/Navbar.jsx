// import React from 'react';
// import { Link } from 'react-router-dom';

// function Navbar() {
//   return (
//     <nav className="navbar">
//       <h2>Event Manager</h2>

//       <div className="nav-links">
//         <Link to="/">Dashboard</Link>
//         <Link to="/events">Events</Link>
//         <Link to="/participants">Participants</Link>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Event Manager</h2>

      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        <Link to="/events">Events</Link>
        <Link to="/participants">Participants</Link>
      </div>
    </nav>
  );
}

export default Navbar;