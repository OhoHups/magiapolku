import { useEffect, useState } from "react";
import { tarotCards } from "../data/tarotCards";
import CardDrawRitual from "../components/CardDrawRitual";
import CardCategoryMeanings from "../components/CardCategoryMeanings";
import { sitePath } from "../utils/sitePaths";

function DailyCardPage() {
  const [card, setCard] = useState<(typeof tarotCards)[number] | null>(null);
  const [pendingCard, setPendingCard] = useState<
    (typeof tarotCards)[number] | null
  >(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    if (!isDrawing || !pendingCard) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setCard(pendingCard);
      setPendingCard(null);
      setIsDrawing(false);
    }, 1800);

    return () => window.clearTimeout(timeoutId);
  }, [isDrawing, pendingCard]);

  function drawCard() {
    const randomIndex = Math.floor(Math.random() * tarotCards.length);
    const drawnCard = tarotCards[randomIndex];

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCard(drawnCard);
      return;
    }

    setPendingCard(drawnCard);
    setIsDrawing(true);
  }

  return (
    <section className={`daily-card-page${card ? " has-result" : ""}`}>
      {!card && (
        <>
          <p className="eyebrow">Pisara maagisuutta päivääsi</p>
          <button
            className="register-button"
            type="button"
            onClick={drawCard}
            disabled={isDrawing}
          >
            Nosta päivän kortti
          </button>
        </>
      )}

      {isDrawing && (
        <CardDrawRitual message="Nostetaan korttia..." />
      )}

      {card && (
        <article className="daily-card-result" aria-live="polite">
          <img src={sitePath(card.image)} alt={card.name} />
          <div>
            <h2>{card.name}</h2>
            <p>{card.meaning}</p>
            {card.longMeaning && (
              <>
                <p className="daily-card-long-meaning">{card.longMeaning}</p>
                <CardCategoryMeanings
                  loveMeaning={card.loveMeaning}
                  workMeaning={card.workMeaning}
                  moneyMeaning={card.moneyMeaning}
                />
              </>
            )}
          </div>
        </article>
      )}
    </section>
  );
}

export default DailyCardPage;
