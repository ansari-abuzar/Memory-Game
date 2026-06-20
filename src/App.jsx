import GameHeader from "./Components/GameHeader";
import Card from "./Components/Card";
import { resumeAndPrerenderToNodeStream } from "react-dom/static";
import WinMessage from "./Components/WinMessage";
import { useGameLogic } from "./hook/useGameLogic";

const cardValues = [
  "🍇",
  "🍈",
  "🍉",
  "🍊",
  "🍌",
  "🍎",
  "🍋‍🟩",
  "🍐",
  "🍇",
  "🍈",
  "🍉",
  "🍊",
  "🍌",
  "🍎",
  "🍋‍🟩",
  "🍐",
];

function App() {
  const { cards, score, moves, isWin, initializeGame, handleCardClick } =
    useGameLogic(cardValues);
  return (
    <div className="app">
      <GameHeader score={score} moves={moves} onReset={initializeGame} />
      {isWin && <WinMessage moves={moves} />}
      <div className="cards-grid">
        {cards.map((card) => (
          <Card card={card} onClick={handleCardClick} />
        ))}
      </div>
    </div>
  );
}

export default App;
