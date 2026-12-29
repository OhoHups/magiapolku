import { useState } from "react";
import { lenormandCards } from "../data/lenormandCards";
import { sitePath } from "../utils/sitePaths";

function LenormandPage() {
  const [selectedCard, setSelectedCard] = useState<
    (typeof lenormandCards)[number] | null
  >(null);

  return (
    <>
      <section className="tarot-sections" aria-label="Lenormand-kortit">
        <article className="tarot-section major-arcana-section">
          <h2>Lenormand-kortit</h2>
          <section className="card-grid" aria-label="Kaikki Lenormand-kortit">
            {lenormandCards.map((card) => (
              <button
                className="tarot-card"
                key={card.name}
                type="button"
                onClick={() => setSelectedCard(card)}
              >
                <img src={sitePath(card.image)} alt={card.name} loading="lazy" />
                <span>{card.name}</span>
              </button>
            ))}
          </section>
        </article>
      </section>

      <details className="card-meaning-index">
        <summary>Lenormand-korttien merkitykset tekstinä</summary>
        <div className="card-meaning-list">
          {lenormandCards.map((card) => (
            <article className="card-meaning-entry" key={card.name}>
              <h3>{card.name}</h3>
              <p>{card.meaning}</p>
              {card.longMeaning && <p>{card.longMeaning}</p>}
            </article>
          ))}
        </div>
      </details>

      {selectedCard && (
        <div className="overlay" onClick={() => setSelectedCard(null)}>
          <article
            className="card-detail"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-button"
              type="button"
              onClick={() => setSelectedCard(null)}
              aria-label="Sulje kortin tiedot"
            >
              ×
            </button>
            <img src={sitePath(selectedCard.image)} alt={selectedCard.name} />
            <div>
              <p className="eyebrow">Kortin merkitys</p>
              <h2>{selectedCard.name}</h2>
              <p>{selectedCard.meaning}</p>
              {selectedCard.longMeaning && (
                <p className="card-long-meaning">
                  {selectedCard.longMeaning}
                </p>
              )}
            </div>
          </article>
        </div>
      )}
    </>
  );
}

export default LenormandPage;
