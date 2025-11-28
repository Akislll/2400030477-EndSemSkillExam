import React, { useState } from 'react';

const Modal = ({ isVisible, eventDetails, closeModal }) => {
  if (!isVisible) return null;

  return (
    <div style={styles.modalOverlay}>
      <div style={styles.modalContent}>
        <h2>{eventDetails.title}</h2>
        <p><strong>Date:</strong> {eventDetails.date}</p>
        <p><strong>Location:</strong> {eventDetails.location}</p>
        <p>{eventDetails.description}</p>
        <button onClick={closeModal} style={styles.closeButton}>Close</button>
      </div>
    </div>
  );
};

const EventCard = ({ event, openModal }) => {
  return (
    <div style={styles.card} onClick={() => openModal(event)}>
      <h3>{event.title}</h3>
      <p>{event.date}</p>
    </div>
  );
};

const App = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [currentEvent, setCurrentEvent] = useState(null);

  const events = [
    {
      title: 'Community Meet-up',
      date: '2025-12-10',
      location: 'VIT University, Amaravati',
      description: 'A meet-up for students and faculty to discuss new academic and cultural initiatives.',
    },
    {
      title: 'Annual Sports Day',
      date: '2025-12-15',
      location: 'Andhra University Stadium',
      description: 'An event to promote physical fitness among students and staff through various sports activities.',
    },
    {
      title: 'Tech Conference 2025',
      date: '2025-12-20',
      location: 'Hyderabad Convention Center',
      description: 'A tech conference to discuss innovations and advancements in technology.',
    },
  ];

  const openModal = (event) => {
    setCurrentEvent(event);
    setIsModalVisible(true);
  };

  const closeModal = () => {
    setIsModalVisible(false);
  };

  return (
    <div>
      <h1>Upcoming Events</h1>
      <div style={styles.eventList}>
        {events.map((event, index) => (
          <EventCard key={index} event={event} openModal={openModal} />
        ))}
      </div>

      <Modal isVisible={isModalVisible} eventDetails={currentEvent} closeModal={closeModal} />
    </div>
  );
};

const styles = {
  eventList: {
    display: 'flex',
    gap: '15px',
    flexWrap: 'wrap',
  },
  card: {
    border: '1px solid #ddd',
    padding: '15px',
    borderRadius: '8px',
    cursor: 'pointer',
    width: '200px',
    textAlign: 'center',
    backgroundColor: '#f9f9f9',
  },
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modalContent: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    width: '400px',
    textAlign: 'center',
  },
  closeButton: {
    marginTop: '10px',
    padding: '8px 16px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};

export default App;
