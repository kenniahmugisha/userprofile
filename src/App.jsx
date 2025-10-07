import React, { useState } from 'react';
import UserProfile from './Components/UserProfile';

function App() {
  // State iri bubike data zange
  const [user, setUser] = useState({
    name: 'Kevin',
    age: 18,
    location: 'Rwanda',
    profilePicture: 'https://i.pravatar.cc/150?img=3',
  });

  return (
    <div
      style={{ display: 'flex', justifyContent: 'center', marginTop: '40px' }}
    >
      <UserProfile
        name={user.name}
        age={user.age}
        location={user.location}
        profilePicture={user.profilePicture}
      />
    </div>
  );
}

export default App;
