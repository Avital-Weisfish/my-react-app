import { useState, useEffect } from 'react';
import Keyboard from '../src/components/keyboard';
import Toolbar from './components/Toolbar';
import TextChar from './components/TextChar';
import TicTacToe from './components/TicTacToe';
import './App.css';

function App() {
  const [textItems, setTextItems] = useState([]);
  const [settings, setSettings] = useState({
    language: 'HE',
    color: '#000000',
    fontSize: '24px',
    isBold: false,
    isUpper: false
  });

  const [gameState, setGameState] = useState('editor'); // 'editor', 'playing', 'gameover'
  const [timeLeft, setTimeLeft] = useState(60);

  useEffect(() => {
    let timer;
    let autoReturn;

    if (gameState === 'playing' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } 
    else if (timeLeft === 0 && gameState === 'playing') {
      setGameState('gameover');
      // חזרה אוטומטית לעורך אחרי 3 שניות
      autoReturn = setTimeout(() => {
        setGameState('editor');
        setTimeLeft(60);
      }, 3000);
    }

    return () => {
      clearInterval(timer);
      clearTimeout(autoReturn);
    };
  }, [gameState, timeLeft]);

  const startGame = () => {
    setTimeLeft(60);
    setGameState('playing');
  };

  const addChar = (char) => {
    setTextItems([...textItems, {
      char,
      color: settings.color,
      fontSize: settings.fontSize,
      isBold: settings.isBold
    }]);
  };

  return (
    <div className="app-container">
      {gameState === 'editor' && (
        <div className="editor-section">
          <h1>עורך טקסט ומקלדת</h1>
          <button className="start-game-btn" onClick={startGame}>🎮 התחל משחק (60 שניות)</button>
          
          <div className="text-display-area">
            {textItems.length === 0 && <span className="placeholder">התחילו להקליד...</span>}
            {textItems.map((item, index) => <TextChar key={index} item={item} />)}
          </div>

          <Toolbar 
            settings={settings} 
            setSettings={setSettings} 
            onClear={() => setTextItems([])}
            onDelete={() => setTextItems(textItems.slice(0, -1))}
          />
          <Keyboard language={settings.language} isUpper={settings.isUpper} onKeyClick={addChar} />
        </div>
      )}

      {gameState === 'playing' && (
        <div className="game-section">
          <div className="timer-badge">זמן נותר: {timeLeft}</div>
          <TicTacToe />
          <button className="back-btn" onClick={() => setGameState('editor')}>ביטול וחזרה</button>
        </div>
      )}

      {gameState === 'gameover' && (
        <div className="game-over-container">
          <h1 className="game-over-title">GAME OVER</h1>
          <p>חוזר לעורך בעוד מספר רגעים...</p>
        </div>
      )}
    </div>
  );
}

export default App;