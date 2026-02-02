import React, { useState } from 'react';

function ListManager({ initialItems = [], placeholder = 'Ajouter un élément...' }) {
  const [items, setItems] = useState(Array.isArray(initialItems) ? initialItems : []);
  const [value, setValue] = useState('');

  const addItem = (e) => {
    e?.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    setItems((prev) => [...prev, trimmed]);
    setValue('');
  };

  const removeItem = (index) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="list-manager" style={{ maxWidth: 420 }}>
      <h3 style={{ marginTop: 0 }}>Liste</h3>

      <form onSubmit={addItem} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          style={{ flex: 1, padding: '6px' }}
        />
        <button type="submit" disabled={!value.trim()}>Ajouter</button>
      </form>

      <ul style={{ paddingLeft: 16, margin: 0 }}>
        {items.map((it, i) => (
          <li key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span>{it}</span>
            <button onClick={() => removeItem(i)}>Supprimer</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListManager;
