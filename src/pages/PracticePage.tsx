import { useState } from "react";
import { tarotCards } from "../data/tarotCards";
import { sitePath } from "../utils/sitePaths";

type TarotCard = (typeof tarotCards)[number];

type GameRound = {
  options: TarotCard[];
  correctCard: TarotCard;
  selectedCard: TarotCard | null;
  isReversed: boolean;
};

function createGameRound(isReversed = false): GameRound {
  const shuffledCards = [...tarotCards];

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
    isReversed,
  };
}

function PracticePage() {
  const [gameRound, setGameRound] = useState<GameRound>(() =>
    createGameRound(),
  );

  function answerGame(card: TarotCard) {
    if (!gameRound.selectedCard) {
      setGameRound({ ...gameRound, selectedCard: card });
    }
  }

  const isCorrect =
    gameRound.selectedCard?.name === gameRound.correctCard.name;

  return (
    <section className="game-section tarot-practice">
      <p className="eyebrow">Opi tarot-korttien merkityksiä</p>
      <h2>Tunnista kortti</h2>
      <p className="game-instructions">
        Valitse kolmesta kortista se, joka vastaa tätä tulkintaa:
      </p>
      <p className="game-meaning">
        {gameRound.isReversed
          ? gameRound.correctCard.reversedMeaning
          : gameRound.correctCard.meaning}
      </p>

      {!gameRound.selectedCard && (
        <div className="game-card-grid" aria-label="Valitse oikea tarot-kortti">
          {gameRound.options.map((card) => (
            <button
              className="tarot-card game-card"
              key={card.name}
              type="button"
              onClick={() => answerGame(card)}
            >
              <img
                className={gameRound.isReversed ? "is-reversed" : ""}
                src={sitePath(card.image)}
                alt={`${card.name}${gameRound.isReversed ? ", käänteinen" : ""}`}
              />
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
              className={gameRound.isReversed ? "is-reversed" : ""}
              src={sitePath(gameRound.correctCard.image)}
              alt={`${gameRound.correctCard.name}${gameRound.isReversed ? ", käänteinen" : ""}`}
            />
          </div>
          <div className="game-round-actions">
            <button
              className="register-button game-next-button"
              type="button"
              onClick={() => setGameRound(createGameRound())}
            >
              Arvuuttele uudestaan
            </button>
            <button
              className="register-button game-next-button"
              type="button"
              onClick={() => setGameRound(createGameRound(true))}
            >
              Arvuuttele käänteinen kortti
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default PracticePage;
