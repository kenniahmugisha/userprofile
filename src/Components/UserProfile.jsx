import React from 'react';

function UserProfile({ name, age, location, profilePicture }) {
  return (
    <div style={styles.card}>
      <img
        src={profilePicture}
        alt={name ? `${name}'s profile` : 'User profile'}
        style={styles.image}
      />
      <h2 style={styles.name}>{name}</h2>
      <p style={styles.text}><strong>Age:</strong> {age}</p>
      <p style={styles.text}><strong>Location:</strong> {location}</p>
    </div>
  );
}

const styles = {
  card: {
    border: '1px solid #e0e0e0',
    borderRadius: '12px',
    padding: '24px',
    width: '100%',
    maxWidth: '300px',
    textAlign: 'center',
    backgroundColor: '#ffffff',
    boxShadow: '0 6px 12px rgba(0, 0, 0, 0.05)',
    fontFamily: 'Arial, sans-serif',
    margin: '0 auto',
  },
  image: {
    width: '96px',
    height: '96px',
    borderRadius: '50%',
    objectFit: 'cover',
    marginBottom: '16px',
  },
  name: {
    margin: '0 0 8px',
    fontSize: '1.5rem',
    color: '#333',
  },
  text: {
    margin: '4px 0',
    fontSize: '0.95rem',
    color: '#555',
  },
};


export default UserProfile;
