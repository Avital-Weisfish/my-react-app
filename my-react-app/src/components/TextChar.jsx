import React from 'react';

const TextChar = ({ item }) => {
  return (
    <span style={{
      color: item.color,
      fontSize: item.fontSize,
      fontWeight: item.isBold ? 'bold' : 'normal',
      display: 'inline-block',
      whiteSpace: 'pre' // שומר על הרווחים של מקש ה-Space
    }}>
      {item.char}
    </span>
  );
};

export default TextChar;