import React from 'react';

const ContactCard = ({ name, email, phone, address }) => {
  return (
    <div style={styles.card}>
      <h2 style={styles.name}>{name}</h2>
      <p style={styles.detail}><strong>Email:</strong> {email}</p>
      <p style={styles.detail}><strong>Phone:</strong> {phone}</p>
      <p style={styles.detail}><strong>Address:</strong> {address}</p>
    </div>
  );
};

const styles = {
  card: {
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '16px',
    margin: '10px',
    width: '300px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    backgroundColor: '#f9f9f9',
  },
  name: {
    color: '#333',
    marginTop: '0',
  },
  detail: {
    margin: '8px 0',
    color: '#555',
  }
};

export default ContactCard;