import { useEffect, useState } from "react";
import CardDrawRitual from "../components/CardDrawRitual";
import CardCategoryMeanings from "../components/CardCategoryMeanings";
import { tarotCards } from "../data/tarotCards";
import { sitePath } from "../utils/sitePaths";

const cardPositions = ["Menneisyys", "Nykyhetki", "Tulevaisuus"] as const;

function drawThreeCards() {
  const shuffledCards = [...tarotCards];

  for (let index = shuffledCards.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffledCards[index], shuffledCards[randomIndex]] = [
      shuffledCards[randomIndex],
      shuffledCards[index],
    ];
  }

  return shuffledCards.slice(0, 3);
}

function ThreeCardReadingPage() {
  const [cards, setCards] = useState<(typeof tarotCards)[number][] | null>(
    null,
  );
  const [pendingCards, setPendingCards] = useState<
    (typeof tarotCards)[number][] | null
  >(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    if (!isDrawing || !pendingCards) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setCards(pendingCards);
      setPendingCards(null);
      setIsDrawing(false);
    }, 1800);

    return () => window.clearTimeout(timeoutId);
  }, [isDrawing, pendingCards]);

  function drawReading() {
    const drawnCards = drawThreeCards();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCards(drawnCards);
      return;
    }

    setPendingCards(drawnCards);
    setIsDrawing(true);
  }

  return (
    <section
      className={`three-card-reading-page${cards ? " has-result" : ""}`}
    >
      {!cards && (
        <button
          className="register-button"
          type="button"
          onClick={drawReading}
          disabled={isDrawing}
        >
          Nosta kolme korttia
        </button>
      )}

      {isDrawing && <CardDrawRitual message="Nostetaan kortteja..." />}

      {cards && (
        <div className="three-card-reading-result" aria-live="polite">
          {cards.map((card, index) => (
            <article className="three-card-reading-entry" key={card.name}>
              <p className="three-card-reading-position">
                {cardPositions[index]}
              </p>
              <img src={sitePath(card.image)} alt={card.name} />
              <div>
                <h2>{card.name}</h2>
                <p>{card.meaning}</p>
                {card.longMeaning && <p>{card.longMeaning}</p>}
                <CardCategoryMeanings
                  loveMeaning={card.loveMeaning}
                  workMeaning={card.workMeaning}
                  moneyMeaning={card.moneyMeaning}
                />
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default ThreeCardReadingPage;
