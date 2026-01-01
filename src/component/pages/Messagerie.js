import React, { useState } from 'react';

const initialMessages = {
  enseignant: [
    { id: 1, sender: 'parent', text: 'Bonjour, comment va mon enfant ?' },
    { id: 2, sender: 'enseignant', text: 'Bonjour, tout va bien merci !' },
  ],
  admin: [
    { id: 1, sender: 'parent', text: 'J’ai une question sur les frais.' },
    { id: 2, sender: 'admin', text: 'Bonjour, je peux vous aider.' },
  ],
};

export default function MessagePage() {
  const [activeChat, setActiveChat] = useState('enseignant'); // enseignant/admin
  const [messages, setMessages] = useState(initialMessages);
  const [newMessage, setNewMessage] = useState('');

  const currentMessages = messages[activeChat];

  const handleSend = () => {
    if (newMessage.trim() === '') return;

    const updatedMessages = {
      ...messages,
      [activeChat]: [
        ...messages[activeChat],
        { id: Date.now(), sender: 'parent', text: newMessage },
      ],
    };
    setMessages(updatedMessages);
    setNewMessage('');
  };

  return (
    <div style={styles.container}>
      <h2>Messagerie Éducative</h2>

      <div style={styles.tabContainer}>
        <button
          style={activeChat === 'enseignant' ? styles.activeTab : styles.tab}
          onClick={() => setActiveChat('enseignant')}
        >
          Enseignant
        </button>
        <button
          style={activeChat === 'admin' ? styles.activeTab : styles.tab}
          onClick={() => setActiveChat('admin')}
        >
          Admin
        </button>
      </div>

      <div style={styles.chatBox}>
        {currentMessages.length === 0 && <p>Aucun message</p>}
        {currentMessages.map(({ id, sender, text }) => (
          <div
            key={id}
            style={{
              ...styles.message,
              alignSelf: sender === 'parent' ? 'flex-end' : 'flex-start',
              backgroundColor: sender === 'parent' ? '#1e88e5' : '#e0e0e0',
              color: sender === 'parent' ? 'white' : 'black',
            }}
          >
            <strong>{sender === 'parent' ? 'Vous' : sender.charAt(0).toUpperCase() + sender.slice(1)}:</strong> {text}
          </div>
        ))}
      </div>

      <div style={styles.inputContainer}>
        <input
          type="text"
          placeholder="Écrire un message..."
          value={newMessage}
          onChange={e => setNewMessage(e.target.value)}
          style={styles.input}
          onKeyDown={e => { if (e.key === 'Enter') handleSend(); }}
        />
        <button onClick={handleSend} style={styles.sendButton}>Envoyer</button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '600px',
    margin: '20px auto',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    fontFamily: 'Arial, sans-serif',
    display: 'flex',
    flexDirection: 'column',
    height: '80vh',
  },
  tabContainer: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '10px',
    gap: '10px',
  },
  tab: {
    flex: 1,
    padding: '10px',
    cursor: 'pointer',
    backgroundColor: '#f0f0f0',
    border: '1px solid #ccc',
    borderRadius: '5px',
    fontWeight: 'bold',
  },
  activeTab: {
    flex: 1,
    padding: '10px',
    cursor: 'pointer',
    backgroundColor: '#1e88e5',
    color: 'white',
    border: '1px solid #1565c0',
    borderRadius: '5px',
    fontWeight: 'bold',
  },
  chatBox: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '5px',
    overflowY: 'auto',
    marginBottom: '10px',
    backgroundColor: '#fafafa',
  },
  message: {
    padding: '8px 12px',
    borderRadius: '15px',
    maxWidth: '70%',
  },
  inputContainer: {
    display: 'flex',
    gap: '8px',
  },
  input: {
    flex: 1,
    padding: '10px',
    fontSize: '16px',
    borderRadius: '5px',
    border: '1px solid #ccc',
  },
  sendButton: {
    padding: '10px 16px',
    backgroundColor: '#1e88e5',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
};
