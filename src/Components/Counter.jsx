import React, { useState } from 'react';

function Counter({ initialCount = 0, Step = 1 }) {
  const [count, setCount] = useState(Math.max(0, Number(initialCount)));
  const step = Math.abs(Number(Step)) || 1;

  const increment = () => setCount((c) => c + step);
  const decrement = () => setCount((c) => Math.max(0, c - step));

  return (
    <div className="counter" style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
      <h4 style={{ margin: 0 }}>Compteur</h4>
      <div style={{ fontSize: 20, fontWeight: 600 }}>{count}</div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={decrement} disabled={count === 0}>-{step}</button>
        <button onClick={increment}>+{step}</button>
      </div>
    </div>
  );
}

export default Counter;
