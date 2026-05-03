import { useState } from 'react';

const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [round, setRound] = useState(1);
  const [scores, setScores] = useState({ X: 0, O: 0 });
  const [winner, setWinner] = useState(null);

  const calculateWinner = (squares) => {
    const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    for (let [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) return squares[a];
    }
    return null;
  };

  const handleClick = (i) => {
    if (winner || board[i]) return;
    const newBoard = [...board];
    newBoard[i] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);

    const res = calculateWinner(newBoard);
    if (res) {
      setWinner(res);
      setScores(s => ({ ...s, [res]: s[res] + 1 }));
    } else if (!newBoard.includes(null)) {
      setWinner('Draw');
    }
  };

  const nextRound = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setRound(r => r + 1);
  };

  return (
    <div className="tictactoe-container">
      <div className="game-info">
        <h3>סיבוב {round} מתוך 3 | X: {scores.X} - O: {scores.O}</h3>
      </div>
      <div className="board">
        {board.map((v, i) => (
          <button key={i} className={`square ${v}`} onClick={() => handleClick(i)}>{v}</button>
        ))}
      </div>
      {winner && round < 3 && <button className="next-round-btn" onClick={nextRound}>לסיבוב הבא</button>}
    </div>
  );
};

export default TicTacToe;