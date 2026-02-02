import React, { useState } from 'react';

function ColorBox({ initialColor = '#cccccc', colorOptions = [] }) {
  const [color, setColor] = useState(initialColor);

  const generateRandomHex = () =>
    '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');

  const changeColor = () => {
    if (Array.isArray(colorOptions) && colorOptions.length > 0) {
      const idx = Math.floor(Math.random() * colorOptions.length);
      setColor(colorOptions[idx]);
    } else {
      setColor(generateRandomHex());
    }
  };

  const boxStyle = {
    width: '150px',
    height: '150px',
    backgroundColor: color,
    borderRadius: '8px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
    transition: 'background-color 300ms ease',
    margin: '10px'
  };

  return (
    <div>
      <div style={boxStyle} />
      <button onClick={changeColor} style={{ marginTop: '8px' }}>Changer de couleur</button>
    </div>
  );
}

export default ColorBox;
