import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';

function NotesManager({ initialNotes = [] }) {
  const [notes, setNotes] = useState(initialNotes);
  const [value, setValue] = useState('');
  const [error, setError] = useState('');

  const addNote = () => {
    const num = Number(value);
    if (isNaN(num) || num < 0 || num > 20) {
      setError('La note doit être un nombre entre 0 et 20.');
      return;
    }
    setNotes(prev => [...prev, num]);
    setValue('');
    setError('');
  };

  const removeNote = (index) => {
    setNotes(prev => prev.filter((_, i) => i !== index));
  };

  const average = notes.length === 0 ? 0 : notes.reduce((a, b) => a + b, 0) / notes.length;

  return (
    <div style={{ border: '1px solid #ddd', padding: '12px', borderRadius: 8, maxWidth: 420 }}>
      <h3>Gestion des notes</h3>

      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
        <input
          type="number"
          min="0"
          max="20"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Ajouter une note (0-20)"
          style={{ flex: 1, padding: '6px' }}
        />
        <Button variant="primary" onClick={addNote}>Ajouter</Button>
      </div>

      {error && <div style={{ color: 'red', marginBottom: 8 }}>{error}</div>}

      <ul style={{ paddingLeft: 16 }}>
        {notes.map((n, i) => (
          <li key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span>{n}</span>
           <Button variant="warning" onClick={() => removeNote(i)}>Supprimer</Button>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: 8 }}>
        <strong>Moyenne: </strong>
        {notes.length ? average.toFixed(2) : '—'}
      </div>
    </div>
  );
}

export default NotesManager;
