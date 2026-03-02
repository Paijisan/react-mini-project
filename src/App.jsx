import { useState } from "react";

export default function App() {
  // TODO: state for player 1 score (starts at 0)
  const [score1, setScore1] = useState(0);
  // TODO: state for player 2 score (starts at 0)
  const [score2,setScore2] = useState(0);

  // TODO: function resetScores() - sets both scores back to 0
  function resetScores(){
    setScore1(0)
    setScore2(0)
  }
  return (
    <div>
      <h1>Mini Scoreboard</h1>

      {/* TODO: show who is winning (conditional) */}
      {score1 > score2 && <p>Player 1 is winning!</p>}
      {score2 > score1 && <p>Player 2 is winning!</p>}

      {/* Player 1 */}
      <div>
        <h2>Player 1</h2>
        {/* TODO: show score1 */}
        <p>{score1}</p>
        {/* TODO: Add Point button */}
        <button onClick={() => setScore1(score1 + 1)}>Add Point</button>

      </div>

      {/* Player 2 */}
      <div>
        <h2>Player 2</h2>
        {/* TODO: show score2 */}
        <p>{score2}</p>
        {/* TODO: Add Point button */}
        <button onClick={() => setScore2 (score2 + 1)}>Add Point</button>
      </div>

      {/* TODO: Reset button */}
      <button onClick={resetScores}>Reset</button>
    </div>
  );
}