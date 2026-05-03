import React from 'react';

const Keyboard = ({ language, isUpper, onKeyClick }) => {
  const HEBREW = "אבגדהוזחטיכלמנסעפצקרשת".split("");
  const ENGLISH = "abcdefghijklmnopqrstuvwxyz".split("");
  const NUMBERS = "1234567890".split("");

  const currentLetters = language === 'HE' ? HEBREW : ENGLISH;

  return (
    <div className="keyboard">
      <div className="keys-row">
        {currentLetters.map((char, index) => {
          const displayChar = (language === 'EN' && isUpper) ? char.toUpperCase() : char;
          return (
            <button key={index} onClick={() => onKeyClick(displayChar)}>{displayChar}</button>
          );
        })}
      </div>
      <div className="keys-row">
        {NUMBERS.map(n => <button key={n} onClick={() => onKeyClick(n)}>{n}</button>)}
      </div>
      <div className="keys-row">
        <button className="space-bar" onClick={() => onKeyClick(' ')}>Space</button>
      </div>
    </div>
  );
};

export default Keyboard;