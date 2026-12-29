import { useState } from "react";
import { lenormandCards } from "../data/lenormandCards";
import { sitePath } from "../utils/sitePaths";

type LenormandCard = (typeof lenormandCards)[number];

type GameRound = {
  options: LenormandCard[];
  correctCard: LenormandCard;
  selectedCard: LenormandCard | null;
};

function createGameRound(): GameRound {
  const shuffledCards = [...lenormandCards];

  for (let index = shuffledCards.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffledCards[index], shuffledCards[randomIndex]] = [
      shuffledCards[randomIndex],
      shuffledCards[index],
    ];
  }

  const options = shuffledCards.slice(0, 3);

  return {
    options,
    correctCard: options[Math.floor(Math.random() * options.length)],
    selectedCard: null,
  };
}

function LenormandPracticePage() {
  const [gameRound, setGameRound] = useState<GameRound>(createGameRound);
  const isCorrect =
    gameRound.selectedCard?.name === gameRound.correctCard.name;

  function answerGame(card: LenormandCard) {
    if (!gameRound.selectedCard) {
      setGameRound({ ...gameRound, selectedCard: card });
    }
  }

  return (
    <section className="game-section lenormand-practice">
      <p className="eyebrow">Opi Lenormand-korttien merkityksiä</p>
      <h2>Tunnista kortti</h2>
      <p className="game-instructions">
        Valitse kolmesta kortista se, joka vastaa tätä tulkintaa:
      </p>
      <p className="game-meaning">{gameRound.correctCard.meaning}</p>

      {!gameRound.selectedCard && (
        <div className="game-card-grid" aria-label="Valitse oikea Lenormand-kortti">
          {gameRound.options.map((card) => (
            <button
              className="tarot-card game-card"
              key={card.name}
              type="button"
              onClick={() => answerGame(card)}
            >
              <img src={sitePath(card.image)} alt={card.name} />
              <span>{card.name}</span>
            </button>
          ))}
        </div>
      )}

      {gameRound.selectedCard && (
        <div className="game-result" aria-live="polite">
          <p
            className={`game-feedback ${
              isCorrect ? "is-correct" : "is-incorrect"
            }`}
          >
            {isCorrect
              ? "Oikein! Arvoitus on nyt oivallus!"
              : "Oi voi, ohi meni. Kirjataan tämä osastoon jälkiviisaus."}
          </p>
          <div className="game-correct-card game-answer-card">
            <img
              src={sitePath(gameRound.correctCard.image)}
              alt={gameRound.correctCard.name}
            />
          </div>
          <button
            className="register-button game-next-button"
            type="button"
            onClick={() => setGameRound(createGameRound())}
          >
            Arvuuttele uudestaan
          </button>
        </div>
      )}
    </section>
  );
}

export default LenormandPracticePage;
