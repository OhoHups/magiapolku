import { useState } from "react";
import { tarotCards } from "../data/tarotCards";
import CardCategoryMeanings from "../components/CardCategoryMeanings";
import { sitePath } from "../utils/sitePaths";

function DailyCardPage() {
  const [card, setCard] = useState<(typeof tarotCards)[number] | null>(null);

  function drawCard() {
    const randomIndex = Math.floor(Math.random() * tarotCards.length);
    setCard(tarotCards[randomIndex]);
  }

  return (
    <section className="daily-card-page">
      <p className="eyebrow">Pysähdy hetkeksi ja katso, mitä päivä tuo</p>
      <button className="register-button" type="button" onClick={drawCard}>
        {card ? "Nosta uusi kortti" : "Nosta päivän kortti"}
      </button>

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
